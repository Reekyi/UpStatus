#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const release=JSON.parse(fs.readFileSync(path.join(ROOT,"release.json"),"utf8"));
const baseVersion=String(release.version||"").trim();
const preRelease=String(release.preRelease||"").trim();
if(!/^\d+\.\d+\.\d+$/.test(baseVersion))throw new Error("release.json: version must use X.Y.Z");
const PROD_VERSION=baseVersion;
const testRelease=JSON.parse(fs.readFileSync(path.join(ROOT,"release-beta.json"),"utf8"));
const TEST_VERSION=String(testRelease.version||"").trim()+"-"+String(testRelease.preRelease||"").trim();
if(TEST_VERSION!=="3.6.2-beta.7")throw new Error("release-beta.json must identify candidate 3.6.2-beta.7");

let userTemplate=fs.readFileSync(path.join(ROOT,"src/userscript/upstatus.user.template.js"),"utf8");
const arcadeModule=fs.readFileSync(path.join(ROOT,"src/userscript/upstatus.arcade.js"),"utf8");
const serverTemplate=fs.readFileSync(path.join(ROOT,"src/server/index.template.ts"),"utf8");

userTemplate = userTemplate.replace(
  "  function sendChat(){",
  arcadeModule + "\n  function sendChat(){"
);
userTemplate = userTemplate.replace(
  "      renderChat();broadcastChatPresence(true);refresh();scrollChatToBottom(true);",
  "      upArcadeInit();renderChat();broadcastChatPresence(true);refresh();scrollChatToBottom(true);"
);
userTemplate = userTemplate.replace(
  "    var chatOpeningLoader=document.createElement('div');",
  "    upArcadeInit();\n    var chatOpeningLoader=document.createElement('div');"
);
userTemplate = userTemplate.replace(
  "    if(!input||!text)return;",
  "    if(!input||!text)return;\n    if(text.toLowerCase()==='/arcade'){input.value='';upArcadeOpen();return;}"
);
userTemplate = userTemplate.replace(
  "        .subscribe(function(status){\n          if(status==='SUBSCRIBED'){realtimeActive=true;",
  "        .subscribe(function(status){\n          if(status==='SUBSCRIBED'){realtimeActive=true;upArcadeBindRealtime();upArcadeRecover();"
);


const PROD_PROJECT="mvjqunhjxkbfcrxkjtgf";
const STAGING_PROJECT="akbgmmpnnpwcwgcfrltw";
const PROD_FUNCTION_REGION="sa-east-1";
const TEST_FUNCTION_REGION="sa-east-1";
// Betas are tested only in Staging. Production stable remains untouched.
const TEST_PROJECT=STAGING_PROJECT;
const PROD_REALTIME_URL="https://mvjqunhjxkbfcrxkjtgf.supabase.co";
const PROD_REALTIME_KEY="sb_publishable_4_dLUWGGqyPP0prupYq8Jw_DTLJ2FlQ";
const TEST_REALTIME_URL="https://"+STAGING_PROJECT+".supabase.co";
const TEST_REALTIME_KEY="sb_publishable_YZKmAyA19mkOfByJ5Y-Cmg_VbNnNkbA";
const PROD_FUNCTION="upstatus";
const TEST_FUNCTION="upstatus-362-beta7";
const PROD_TOPIC="upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0";
const TEST_TOPIC="upstatus-screen-share-staging-live-v1";
const PROD_RINGTONE_CHANNEL="upstatus-screen-share-3-1-1-beta9-2-ringtone-stop-v1";
const TEST_RINGTONE_CHANNEL="upstatus-screen-share-staging-3-6-2-beta7-ringtone-stop-v1";
const PROD_RINGTONE_STORAGE="upstatus_screen_share_beta8_ringtone_stop_bus";
const TEST_RINGTONE_STORAGE="upstatus_staging_362_beta7_ringtone_stop_bus";
const PROD_UPDATE_MANIFEST_URL="https://raw.githubusercontent.com/Reekyi/UpStatus/master/release.json";
const TEST_UPDATE_MANIFEST_URL="https://raw.githubusercontent.com/Reekyi/UpStatus/beta/3.6.2-beta.7-arcade-polish-games/release-beta.json";

function render(template,replacements){
  let out=template;
  for(const [key,value] of Object.entries(replacements))out=out.split(key).join(value);
  if(/__UPSTATUS_[A-Z0-9_]+__/.test(out))throw new Error("Unresolved build placeholder detected.");
  return out;
}
function hexEncode(text){return Buffer.from(text,"utf8").toString("hex");}
function renderUser({version,test}){
  const fn=test?TEST_FUNCTION:PROD_FUNCTION;
  const name=test?"UpStatus TEST - Sale Smartly":"UpStatus - Sale Smartly";
  const namespace=test?"upseller-test":"upseller";
  const prefix=test?"upstatus_362_beta7_":"upstatus_screen_share_beta8_";
  const topic=test?TEST_TOPIC:PROD_TOPIC;
  const ringtoneChannel=test?TEST_RINGTONE_CHANNEL:PROD_RINGTONE_CHANNEL;
  const ringtoneStorage=test?TEST_RINGTONE_STORAGE:PROD_RINGTONE_STORAGE;
  const project=test?TEST_PROJECT:PROD_PROJECT;
  const functionRegion=test?TEST_FUNCTION_REGION:PROD_FUNCTION_REGION;
  const cloud="https://"+project+".supabase.co/functions/v1/"+(test?fn:PROD_FUNCTION);
  const realtimeUrl=test?TEST_REALTIME_URL:PROD_REALTIME_URL;
  const realtimeKey=test?TEST_REALTIME_KEY:PROD_REALTIME_KEY;
  // Beta API, Storage and Realtime use only the Staging project; Production stable `upstatus` remains untouched.
  const updateUrl=test?"https://"+project+".supabase.co/functions/v1/"+fn+"/upstatus.user.js":"https://"+project+".supabase.co/functions/v1/"+PROD_FUNCTION+"/upstatus.user.js";
  return render(userTemplate,{
    "__UPSTATUS_NAME__":name,
    "__UPSTATUS_NAMESPACE__":namespace,
    "__UPSTATUS_VERSION__":version,
    "__UPSTATUS_UPDATE_URL__":updateUrl,
    "__UPSTATUS_DOWNLOAD_URL__":updateUrl,
    "__UPSTATUS_UPDATE_MANIFEST_URL__":test?TEST_UPDATE_MANIFEST_URL:PROD_UPDATE_MANIFEST_URL,
    "__UPSTATUS_STORAGE_PREFIX__":prefix,
    "__UPSTATUS_CLOUD_SERVER__":cloud,
    "__UPSTATUS_FUNCTION_REGION__":functionRegion,
    "__UPSTATUS_REALTIME_URL__":realtimeUrl,
    "__UPSTATUS_REALTIME_KEY__":realtimeKey,
    "__UPSTATUS_REALTIME_TOPIC__":topic,
    "__UPSTATUS_RINGTONE_CHANNEL__":ringtoneChannel,
    "__UPSTATUS_RINGTONE_STORAGE_KEY__":ringtoneStorage
  });
}
function renderFunction({version,test}){
  const fn=test?TEST_FUNCTION:PROD_FUNCTION;
  const userscript=renderUser({version,test});
  let source=render(serverTemplate,{
    "__UPSTATUS_VERSION__":version,
    "__UPSTATUS_USERSCRIPT_HEX__":hexEncode(userscript),
    "__UPSTATUS_PATH_MARKER__":"/"+fn
  });
  if(test){
    // Staging has the canonical Ricardo account at users.id=1 and does not yet have
    // the Production-only can_manage_all_repositories column. Keep the beta compatible
    // with the real Staging schema without adding a migration.
    const edits=[
      ["const RICARDO_REPOSITORY_ADMIN_USER_ID = 2;","const RICARDO_REPOSITORY_ADMIN_USER_ID = 1;"],
      ['select("id,name,password_hash,role,status,reason,updated_at,sync,can_manage_all_repositories")','select("id,name,password_hash,role,status,reason,updated_at,sync")'],
      ["Number(a.id)===RICARDO_REPOSITORY_ADMIN_USER_ID&&a.can_manage_all_repositories===true","Number(a.id)===RICARDO_REPOSITORY_ADMIN_USER_ID&&String(a.name)==='Ricardo'"]
    ];
    for(const [before,after] of edits){
      if(source.split(before).length!==2)throw new Error("Staging compatibility patch did not match exactly once: "+before);
      source=source.replace(before,after);
    }
  }
  return source;
}
function writeFunction(fn,source){
  const dir=path.join(ROOT,"supabase/functions",fn);
  fs.rmSync(dir,{recursive:true,force:true});
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,"index.ts"),source,"utf8");
}
const prodUser=renderUser({version:PROD_VERSION,test:false});
const testUser=renderUser({version:TEST_VERSION,test:true});
writeFunction(PROD_FUNCTION,renderFunction({version:PROD_VERSION,test:false}));
writeFunction(TEST_FUNCTION,renderFunction({version:TEST_VERSION,test:true}));
const dist=path.join(ROOT,"dist");
fs.rmSync(dist,{recursive:true,force:true});
fs.mkdirSync(dist,{recursive:true});
fs.writeFileSync(path.join(dist,"upstatus.user.js"),prodUser,"utf8");
fs.writeFileSync(path.join(dist,TEST_FUNCTION+".user.js"),testUser,"utf8");
fs.writeFileSync(path.join(dist,"upstatus.function.ts"),renderFunction({version:PROD_VERSION,test:false}),"utf8");
fs.writeFileSync(path.join(dist,TEST_FUNCTION+".function.ts"),renderFunction({version:TEST_VERSION,test:true}),"utf8");
fs.writeFileSync(path.join(dist,"build-manifest.json"),JSON.stringify({
  baseVersion:PROD_VERSION,testVersion:TEST_VERSION,channel:preRelease?"pre-release":"stable",
  productionFunction:PROD_FUNCTION,testFunction:TEST_FUNCTION
},null,2)+"\n","utf8");
console.log("Built UpStatus "+PROD_VERSION+" / TEST "+TEST_VERSION);
