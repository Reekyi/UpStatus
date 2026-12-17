#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
execFileSync(process.execPath,[path.join(ROOT,"scripts/build.mjs")],{stdio:"inherit"});
const release=JSON.parse(fs.readFileSync(path.join(ROOT,"release.json"),"utf8"));
const baseVersion=String(release.version).trim();
const preRelease=String(release.preRelease||"").trim();
const testVersion="3.6.2-beta.7";
const stableVersion=preRelease?"3.5.0":baseVersion;
const liveProject="mvjqunhjxkbfcrxkjtgf";
const stagingProject="akbgmmpnnpwcwgcfrltw";
const betaFunction="upstatus-362-beta7";
assert(baseVersion==="3.6.1"&&preRelease===""&&stableVersion==="3.6.1","Stable release manifest must be 3.6.1 without a prerelease suffix");
assert(release.scriptUrl==="https://"+liveProject+".supabase.co/functions/v1/upstatus/upstatus.user.js","Stable manifest must point to the official production installer");

const betaRelease=JSON.parse(fs.readFileSync(path.join(ROOT,"release-beta.json"),"utf8"));
assert(betaRelease.scriptUrl==="https://"+stagingProject+".supabase.co/functions/v1/"+betaFunction+"/upstatus.user.js","Beta 3.6.2-beta.7 must use a dedicated Staging function, never a Production function");

const productionWorkflow=fs.readFileSync(path.join(ROOT,".github/workflows/deploy-production.yml"),"utf8");
assert(productionWorkflow.includes("r.version !== '3.6.1'")&&!productionWorkflow.includes("r.version !== '3.5.3'"),"Production workflow guard must allow only the approved stable 3.6.1 release");

const serverTemplate=fs.readFileSync(path.join(ROOT,"src/server/index.template.ts"),"utf8");
const prodFn=fs.readFileSync(path.join(ROOT,"dist/upstatus.function.ts"),"utf8");
const testFn=fs.readFileSync(path.join(ROOT,"dist/upstatus-362-beta7.function.ts"),"utf8");
const prodUser=fs.readFileSync(path.join(ROOT,"dist/upstatus.user.js"),"utf8");
const testUser=fs.readFileSync(path.join(ROOT,"dist/upstatus-362-beta7.user.js"),"utf8");
assert(testUser.includes("var CLOUD_SERVER='https://"+stagingProject+".supabase.co/functions/v1/"+betaFunction+"';"),"Beta 3.6.2-beta.7 API must use Staging only");
assert(testUser.includes("https://"+stagingProject+".supabase.co/functions/v1/"+betaFunction+"/upstatus.user.js"),"Beta 3.6.2-beta.7 updater URL must remain on its dedicated Staging function");
assert(testUser.includes("@namespace    upseller-test")&&testUser.includes("upstatus_362_beta7_"),"Beta 3.6.2-beta.7 must use an isolated userscript namespace and local-storage prefix");
assert(!testUser.includes("functions/v1/upstatus/upstatus.user.js"),"Beta 3.6.2-beta.7 must never route API or updates through the official stable function");
function assert(ok,msg){if(!ok)throw new Error("VALIDATION FAILED: "+msg);}
function headerValue(text,name){const m=text.match(new RegExp("^// @"+name+"\\s+(.+)$","m"));return m?m[1].trim():"";}
function decodeHex(code){const m=code.match(/const USERSCRIPT_HEX = "([0-9a-f]+)";/i);assert(m,"USERSCRIPT_HEX missing");return Buffer.from(m[1],"hex").toString("utf8");}
function checkSyntax(text,label){new vm.Script(text,{filename:label});}
assert(headerValue(prodUser,"version")===stableVersion,"production userscript must match the approved 3.6.1 stable release");
const updaterStart=prodUser.indexOf("function versionParts(v){");
const updaterEnd=prodUser.indexOf("var updatePromptShown",updaterStart);
assert(updaterStart>=0&&updaterEnd>updaterStart,"Updater version comparison helper must exist in the stable artifact");
const updaterHelpers=prodUser.slice(updaterStart,updaterEnd);
const stableVersionCompare=new Function(updaterHelpers+";return compareVersions;")();
assert(stableVersionCompare(stableVersion,"3.4.7")>0,"UpStatus 3.6.1 must be offered to installations starting at 3.4.7");
assert(stableVersionCompare(stableVersion,"3.4.8")>0&&stableVersionCompare(stableVersion,"3.5.2")>0&&stableVersionCompare(stableVersion,"3.5.3")>0,"UpStatus 3.6.1 must remain newer than supported 3.4.7+ baselines and the previous stable 3.5.3");
assert(stableVersionCompare(stableVersion,"3.6.0")>0&&stableVersionCompare(stableVersion,"3.5.9")>0&&stableVersionCompare(stableVersion,"3.5.8")>0,"The updater must offer 3.6.1 to existing 3.6.0, 3.5.9 and 3.5.8 installations");
assert(headerValue(testUser,"version")===testVersion,"test userscript version mismatch");
assert(prodUser.includes("var CLOUD_SERVER='https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus'"),"stable API requests must target the official upstatus function, not the screen-share function");
assert(headerValue(prodUser,"namespace")==="upseller","production namespace mismatch");
assert(headerValue(testUser,"namespace")==="upseller-test","test namespace mismatch");
assert(headerValue(prodUser,"updateURL").includes("/upstatus/upstatus.user.js"),"production updateURL mismatch");
assert(headerValue(testUser,"updateURL").includes("/upstatus-362-beta7/upstatus.user.js"),"Beta 3.6.2-beta.7 updateURL must point at its dedicated beta function");
assert(headerValue(prodUser,"run-at")==="document-end"&&headerValue(testUser,"run-at")==="document-end","userscript must wait until the page DOM is ready");
for(const artifact of [prodUser,testUser]){
  assert(artifact.includes("function requestUpdateText(url){"),"updater must use the Tampermonkey request helper");
  assert(artifact.includes("GM_xmlhttpRequest({"),"updater must use GM_xmlhttpRequest to avoid page fetch/CORS failures");
  assert(artifact.includes("timeout:20000"),"updater requests must have a bounded timeout");
  assert(artifact.includes("function openUpdate(url)"),"updater must open the URL verified from the release manifest");
  assert(artifact.includes("mvjqunhjxkbfcrxkjtgf")&&artifact.includes("akbgmmpnnpwcwgcfrltw")&&artifact.includes("upstatus-354-beta3")&&artifact.includes("upstatus-354-beta6")&&artifact.includes("upstatus-354-beta7")&&artifact.includes("upstatus-353-beta2")&&artifact.includes("upstatus-355-beta1")&&artifact.includes("upstatus-355-beta2")&&artifact.includes("upstatus-356-beta1")&&artifact.includes("upstatus-359-beta1")&&artifact.includes("upstatus-361-beta1")&&artifact.includes("upstatus-362-beta1")&&artifact.includes("upstatus-362-beta2")&&artifact.includes("upstatus-362-beta3")&&artifact.includes("upstatus-362-beta5")&&artifact.includes("upstatus-362-beta6")&&artifact.includes("upstatus-362-beta7"),"updater must retain beta.1 and recognize the isolated 3.6.2-beta.5 Staging route");
  assert(artifact.includes("showUpdatePrompt(served,url)"),"update prompt must preserve the verified script URL");
  assert(artifact.includes("function(){openUpdate(url)}"),"manual update button must use the verified script URL");
  assert(!artifact.includes("fetch('https://raw.githubusercontent.com/Reekyi/UpStatus/master/release.json"),"updater must not use page-context fetch for its manifest");
}

assert(!testUser.includes("/functions/v1/upstatus/upstatus.user.js"),"test userscript contains production updateURL");
assert(prodUser.includes("var key='upstatus_screen_share_beta8_';"),"production storage prefix mismatch");
assert(prodUser.includes("var UP_REALTIME_TOPIC='upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0';"),"Production Realtime must subscribe to the exact topic used by the existing messages trigger");
assert(!prodUser.includes("upstatus-screen-share-live-3-1-1-beta10"),"Production must not retain the stale screen-share topic for team chat");
assert(testUser.includes("var key='upstatus_362_beta7_';"),"Beta 3.6.2-beta.7 local storage prefix mismatch");
assert(testUser.includes("var UP_REALTIME_TOPIC='upstatus-screen-share-staging-live-v1';"),"3.6.2-beta.7 Realtime must subscribe to the Staging messages trigger topic");
assert(testUser.includes("var UP_REALTIME_TOPIC='upstatus-screen-share-staging-live-v1';"),"3.6.2-beta.7 Realtime must subscribe to the Staging messages trigger topic");
assert(testUser.includes("var UP_REALTIME_URL='https://"+stagingProject+".supabase.co';"),"3.6.2-beta.7 Realtime must target Staging");
assert(testUser.includes("var UP_REALTIME_URL='https://"+stagingProject+".supabase.co';"),"3.6.2-beta.7 Realtime must target Staging");
assert(!prodUser.includes("dlfvkawaiqduhlazsszm.supabase.co")&&!testUser.includes("dlfvkawaiqduhlazsszm.supabase.co"),"Obsolete Supabase host must not remain in generated clients");
assert(testUser.includes("var UP_REALTIME_KEY='sb_publishable_YZKmAyA19mkOfByJ5Y-Cmg_VbNnNkbA';"),"3.6.2-beta.7 Realtime must use the Staging publishable key");
assert(testUser.includes("var UP_REALTIME_KEY='sb_publishable_YZKmAyA19mkOfByJ5Y-Cmg_VbNnNkbA';"),"3.6.2-beta.7 Realtime must use the Staging publishable key");

assert(testUser.includes("var UP_RINGTONE_CHANNEL='upstatus-screen-share-staging-3-6-2-beta7-ringtone-stop-v1';"),"3.6.2-beta.7 ringtone coordination must be isolated to Staging");
assert(testUser.includes("var UP_RINGTONE_CHANNEL='upstatus-screen-share-staging-3-6-2-beta7-ringtone-stop-v1';"),"3.6.2-beta.7 ringtone coordination must be isolated to Staging");
assert(testUser.includes("var upRingtoneStorageKey='upstatus_staging_362_beta7_ringtone_stop_bus';"),"3.6.2-beta.7 ringtone storage must be isolated to Staging");
assert(testUser.includes("var upRingtoneStorageKey='upstatus_staging_362_beta7_ringtone_stop_bus';"),"3.6.2-beta.7 ringtone storage must be isolated to Staging");
assert(prodFn.includes('const VERSION = "'+stableVersion+'";'),"production backend must serve official 3.6.1");
const repositoryStart=serverTemplate.indexOf("async function repositoryRoute(");
const repositoryEnd=serverTemplate.indexOf("\nfunction repositoryFallbackLinkTitle",repositoryStart);
assert(repositoryStart>=0&&repositoryEnd>repositoryStart,"repository route must be available for privacy regression checks");
const repositorySource=serverTemplate.slice(repositoryStart,repositoryEnd);
assert(repositorySource.includes('query=query.eq("visibility","private").eq("created_by",name);'),"personal view must always be restricted to the authenticated creator, including for repository admins");
assert(repositorySource.includes('query=query.or("visibility.eq.public,created_by.eq."+name);'),"all/links views must show public entries and only the current user's private entries");
assert(repositorySource.includes('select("id,kind,created_by,visibility")'),"repository write authorization must inspect item visibility");
assert(repositorySource.includes('isRepositoryAdmin&&existing.visibility==="public"'),"Ricardo may manage other users' public entries without seeing or managing their personal entries");
assert(prodFn.includes("const PRESENCE_TTL_MS = 35_000;"),"presence must expire promptly after three missed heartbeat intervals");
assert(prodFn.includes("Usuário inativo: computador desligado ou Sale Smartly fechado.")&&prodFn.includes("client_seen_at"),"server must reject remote queue changes for inactive members");
assert(!prodFn.includes('await db.from("users").update(presenceUpdate).eq("name",name);\\n    const {data,error}=await db.from("users").select("name,status,reason,updated_at,sync,client_version,client_seen_at")'),"ordinary status polling must not renew presence");
assert(prodUser.includes("UPSTATUS_PRESENCE_PROBE")&&prodUser.includes("UPSTATUS_PRESENCE_STATE"),"heartbeat must be gated by an identity-verified Sale Smartly session");
assert(prodUser.includes("lastSaleStateAt")&&prodUser.includes("Date.now()-upStatusPresenceGuard.lastSaleStateAt>8000"),"heartbeat must stop if the page bridge stops acknowledging Sale Smartly session probes");
assert(prodUser.includes("filter:grayscale(1) brightness(.42) saturate(.45)"),"offline avatars must be visually dimmed");
assert(testFn.includes('const VERSION = "'+testVersion+'";'),"test backend version mismatch");

const arcadeSource=fs.readFileSync(path.join(ROOT,"src/userscript/upstatus.arcade.js"),"utf8");
assert(arcadeSource.includes("function upArcadeOpen()")&&arcadeSource.includes("function upArcadeRenderRoom()")&&arcadeSource.includes("tictactoe:{label:'Jogo da Velha'"),"Arcade client launcher and Tic-Tac-Toe renderer must exist");
assert(testUser.includes("text.toLowerCase()==='/arcade'")&&testUser.includes("data-arcade-secret")&&testUser.includes("upstatus-arcade-lobby"),"Arcade secret entry and realtime lobby must be included in the beta userscript");
assert(testFn.includes("upstatus_arcade_rooms")&&testFn.includes("ARCADE_ALLOWED_PLAYERS")&&testFn.includes("upstatus-arcade-room:"),"Arcade backend routes and isolated room storage must be included in the beta function");

assert(arcadeSource.includes("function upArcadeDrawPointerDown")&&arcadeSource.includes("function upArcadeRenderRoom()"),"Arcade drawing canvas and room renderer must exist");
assert(arcadeSource.includes("hangman:{label:'Forca'")&&arcadeSource.includes("stop:{label:'Stop'")&&arcadeSource.includes("draw:{label:'Desenho'")&&arcadeSource.includes("cards:{label:'Cartas'"),"Arcade lobby must list all five selected games");
assert(arcadeSource.includes("position:absolute!important;left:0!important;right:0!important;bottom:calc(100% + 9px)")&&arcadeSource.includes("flex:0 0 auto!important;width:auto!important;max-width:48%!important"),"Arcade panel must sit above the composer and its indicator must stay compact");
assert(testFn.includes("hangman_guess")&&testFn.includes("stop_finish")&&testFn.includes("draw_stroke")&&testFn.includes("card_play"),"Backend must validate every multiplayer game action");
assert(testFn.includes("min_players")&&testFn.includes("max_players"),"Backend must enforce per-game room sizes");


assert(prodFn.includes('const marker="/upstatus";'),"production path marker mismatch");
assert(testFn.includes('const marker="/upstatus-362-beta7";'),"3.6.2-beta.7 backend path marker mismatch");
assert(testUser.includes("updateFaviconNotification(unreadNow)")&&!testUser.includes("updateFaviconNotification(0);"),"3.6.1 must pass the shared unread count to the real favicon renderer");
assert(testUser.includes("99+")&&testUser.includes("var faviconState={link:null,originalHref:'',originalData:'',blinkTimer:null,on:false,count:0,pulse:false};"),"3.6.1 favicon must preserve the source icon and clamp large counters");
assert(testUser.includes('width="64" height="64"')&&testUser.includes("label.length>=3?48:label.length===2?54:58")&&testUser.includes("textLength")&&testUser.includes("stroke-width=\"1.8\""),"favicon counter must be large, high-contrast, and legible at tab size");
assert(testUser.includes("has-unread-notification")&&testUser.includes("upStatus361UnreadGlow")&&testUser.includes("radial-gradient(circle"),"3.6.1 floating button must use a subtle animated red halo behind its original icon");
assert(testUser.includes("document.hidden||document.visibilityState==='hidden'")&&testUser.includes("markVisibleChatRead();"),"3.6.1 must not mark messages as read while the browser tab is hidden");
assert(testUser.includes("playMentionAlert()"),"Existing @mention sound behavior must remain present");
assert(prodUser.includes("forceFunctionRegion='+encodeURIComponent(functionRegion)")&&prodUser.includes("var functionRegion='sa-east-1'"),"Production must use the database-co-located function region");
assert(testUser.includes("forceFunctionRegion='+encodeURIComponent(functionRegion)")&&testUser.includes("var functionRegion='sa-east-1'"),"Staging must use the database-co-located function region");
assert(prodUser.includes("var functionRegion='sa-east-1'")&&testUser.includes("var functionRegion='sa-east-1'"),"Production and Staging Edge Functions must both execute in sa-east-1");
assert(!prodUser.includes("forceFunctionRegion=us-west-2"),"Production must not route database-heavy chat requests to Oregon");
assert(decodeHex(prodFn)===prodUser,"production embedded userscript does not match build output");
assert(decodeHex(testFn)===testUser,"test embedded userscript does not match build output");
checkSyntax(prodUser,"dist/upstatus.user.js");
checkSyntax(testUser,"dist/upstatus-362-beta7.user.js");
const bubbleStart=testUser.indexOf("voiceControlBubble.innerHTML=");
const bubbleEnd=testUser.indexOf("voiceControlAvatar=",bubbleStart);
const bubbleMarkup=bubbleStart>=0&&bubbleEnd>bubbleStart?testUser.slice(bubbleStart,bubbleEnd):"";
assert(bubbleMarkup.indexOf("up-voice-control-settings")>=0&&bubbleMarkup.indexOf("up-voice-control-settings")<bubbleMarkup.indexOf("up-voice-control-leave"),"Minimized call gear must precede the hang-up control in the source markup");
assert(testUser.includes("upstatus-voice-control-order-fix-beta2")&&testUser.includes("insertBefore(gear,leave)")&&testUser.includes("flex-direction:row!important")&&testUser.includes("direction:ltr!important"),"Minimized call control order must be normalized in the dedicated control bubble without touching the expanded panel");
assert(testUser.includes("function upStatus362VoiceActionsOrder()")&&testUser.includes("querySelectorAll('.up-voice-actions')")&&testUser.includes("actions.insertBefore(gear,leave)"),"The visible voice-call card must place the existing audio-settings gear immediately before the existing hang-up button");
assert(testUser.includes("iconSvg('sliders-horizontal')")&&testUser.includes("'sliders-horizontal':")&&testUser.includes("title=\"Ferramentas\"")&&!testUser.includes("iconSvg('tools')")&&!testUser.includes("Diagnóstico de Áudio")&&!testUser.includes("up-test-overlay")&&!testUser.includes("function openTestPanel()"),"The main UpStatus tools menu must use the sliders icon and remove audio diagnostics entirely");


for(const artifact of [prodUser,testUser]){
 assert(artifact.includes("function voiceDeviceSettingsEnsurePanel()"),"Audio settings panel must exist in both builds");
 assert(artifact.includes("document.addEventListener('click',function(e){var panel=voiceDeviceSettings.panel"),"Audio settings panel must close on outside click");
 assert(artifact.includes('class="up-voice-device-settings hidden"'),"Expanded audio settings control must start hidden before joining");
 assert(artifact.includes("d.classList.toggle('hidden',!voiceRoom.active)"),"Expanded audio settings control must only show during an active call");
 assert(artifact.includes("#upstatus-root .up-voice-actions button.up-voice-device-settings.hidden{display:none!important}"),"Expanded settings control must stay hidden after leaving from the minimized player");
 assert(artifact.includes(".up-voice-control-bubble .up-voice-control-settings{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;flex:0 0 38px!important;box-sizing:border-box!important;padding:0!important}"),"Minimized settings button must match 38px peer controls");
 assert(artifact.includes('class="up-voice-device-settings hidden"')&&artifact.includes('class="up-voice-control-settings"')&&artifact.includes("iconSvg('gear')")&&!artifact.includes("iconSvg('settings')"),"Both voice controls must use the same gear icon as the main settings button");
 assert(artifact.includes("up-voice-control-settings .up-icon{width:17px!important;height:17px!important}")&&artifact.includes("up-voice-device-settings .up-icon{width:17px!important;height:17px!important}"),"Expanded and minimized settings gears must render at 17px");

 assert(artifact.includes("function voiceDeviceSettingsStartMonitor()"),"Local microphone test must exist in both builds");
 assert(artifact.includes("m.gain.connect(m.context.destination)"),"Mic test must play to local audio output");
 assert(artifact.includes("sender.replaceTrack(track)"),"Active mic replacement must use existing WebRTC senders");
 assert(artifact.includes("voiceDeviceSettingsSetOutput(p.audio)"),"New remote audio must use selected output");
 assert(artifact.includes("voiceDeviceSettingsAcquireMic(voiceDeviceSettings.selectedInput,true)"),"Saved mic must be used when joining the team call");
 assert(artifact.includes("#upstatus-root.up-theme-light .up-voice-device-panel"),"Audio panel must support light theme");
 assert(!artifact.includes("getUserMedia({video:"),"Voice settings must not request webcam input");
}
const bridgeMarker="s.textContent=`";
const bridgeStart=testUser.indexOf(bridgeMarker);
assert(bridgeStart>=0,"Sale Smartly page bridge must be present");
const bridgeBodyStart=bridgeStart+bridgeMarker.length;
const bridgeEnd=testUser.indexOf("`;",bridgeBodyStart);
assert(bridgeEnd>bridgeBodyStart,"Sale Smartly page bridge must close");
const pageBridge=new Function("return `"+testUser.slice(bridgeBodyStart,bridgeEnd)+"`;")();
checkSyntax(pageBridge,"inline Sale Smartly page bridge");
assert(testUser.includes("statusMessageTimer=setTimeout(function(){")&&testUser.includes("},3000);"),"Inline messages must auto-dismiss after three seconds");
assert(testUser.includes(".up-message.up-message-visible")&&testUser.includes(".up-message.up-message-leaving"),"Inline messages must use visible and exit animation states");
assert(testUser.includes("chatErrorToastTimer=setTimeout(function(){")&&testUser.includes("},3000);"),"Chat error notices must auto-dismiss after three seconds");
assert(testUser.includes("toast.style.opacity='0'")&&testUser.includes("toast.style.transform='translateY(-5px)'"),"Chat error notices must fade and slide away");
assert(testUser.includes("setTimeout(function(){removeToast(m.id)},3000)"),"Chat notification toasts must use the same three-second lifetime");

const messageStart=testUser.indexOf("var statusMessageTimer=null,statusMessageRemoveTimer=null;");
const messageEnd=testUser.indexOf("var chatErrorToastTimer=null,chatErrorToastRemoveTimer=null;",messageStart);
assert(messageStart>=0&&messageEnd>messageStart,"Auto-dismiss message helper must be extractable for unit testing");
const messageUnitSource=testUser.slice(messageStart,messageEnd);
assert(!messageUnitSource.includes("up-notice"),"Persistent Sale Smartly connection indicator must not be auto-dismissed with transient messages");
const fakeTimers=[];
let fakeTimerId=0;
function fakeSetTimeout(fn,delay){const item={id:++fakeTimerId,fn,delay};fakeTimers.push(item);return item.id;}
function fakeClearTimeout(id){const index=fakeTimers.findIndex(x=>x.id===id);if(index>=0)fakeTimers.splice(index,1);}
const messageClasses=new Set();
const messageNode={textContent:"",style:{},classList:{add(name){messageClasses.add(name);},remove(name){messageClasses.delete(name);},contains(name){return messageClasses.has(name);}}};
const messageCard={querySelector(selector){return selector===".up-message"?messageNode:null;}};
const messageFn=new Function("card","setTimeout","clearTimeout",messageUnitSource+";return message;")(messageCard,fakeSetTimeout,fakeClearTimeout);
messageFn("Status atualizado no Sale Smartly, sem recarregar a página.",false);
assert(messageNode.textContent==="Status atualizado no Sale Smartly, sem recarregar a página."&&messageClasses.has("up-message-visible"),"Inline success notice must appear immediately");
const messageTimer=fakeTimers.find(x=>x.delay===3000);
assert(!!messageTimer,"Inline notice timer must be exactly three seconds");
messageTimer.fn();
assert(messageClasses.has("up-message-leaving")&&!messageClasses.has("up-message-visible"),"Inline notice must enter its exit animation after three seconds");
const removeTimer=fakeTimers.find(x=>x.delay===220);
assert(!!removeTimer,"Inline notice should use a short exit animation");
removeTimer.fn();
assert(messageNode.textContent===""&&!messageClasses.has("up-message-leaving"),"Inline notice must clear after the exit animation");

const visualStart=pageBridge.indexOf("function upStatusNormalizeIdentity(");
const visualEnd=pageBridge.indexOf("\n      document.addEventListener('UPSTATUS_APPLY_VISUAL'",visualStart);
assert(visualStart>=0&&visualEnd>visualStart,"Native Sale Smartly status integration helpers must be present");
const visualHelper=pageBridge.slice(visualStart,visualEnd);
const mockRicardoState={nickname:"Ricardo Implementação",onlineStatus:"1",canSelectOnlineStatuses:["0","1","2"]};
const mockRicardoStore={
  $state:mockRicardoState,
  lastSwitch:null,
  setOnlineStatus(code){this.$state.onlineStatus=String(code);},
  async switchOnlineStatus(payload){
    this.lastSwitch=payload;
    this.setOnlineStatus(payload.online_status);
    return {code:0};
  }
};
const mockOrders={ $state:{order:{status:"open"}} };
const mockPinia={_s:new Map([["user",mockRicardoStore],["orders",mockOrders]])};
const mockApp={__vue_app__:{config:{globalProperties:{$pinia:mockPinia}}}};
const mockDocument={querySelector(selector){return selector==="#app"?mockApp:null;},addEventListener(){}};
const nativeStatus=new Function("document",visualHelper+";return {applySaleSmartlyStatusVisual,switchSaleSmartlyStatusNative};")(mockDocument);
const ownResult=await nativeStatus.switchSaleSmartlyStatusNative("2","Ricardo");
assert(ownResult.updated&&ownResult.updatedFields===1,"Native status action must confirm the local user's reactive status");
assert(mockRicardoStore.lastSwitch.online_status==="2"&&mockRicardoStore.lastSwitch.event_type==="0","UpStatus must call the official Sale Smartly Pinia switchOnlineStatus action");
assert(mockRicardoState.onlineStatus==="2","Ricardo's native onlineStatus state must reflect the selected status");
const wrongMember=nativeStatus.applySaleSmartlyStatusVisual("0","Lohan");
assert(!wrongMember.updated&&mockRicardoState.onlineStatus==="2","A remote colleague event must never overwrite the current user's own status");
const mockLohanState={nickname:"Lohan",onlineStatus:"1",canSelectOnlineStatuses:["0","1","2"]};
const mockLohanStore={
  $state:mockLohanState,
  lastSwitch:null,
  setOnlineStatus(code){this.$state.onlineStatus=String(code);},
  async switchOnlineStatus(payload){
    this.lastSwitch=payload;
    this.setOnlineStatus(payload.online_status);
    return {code:0};
  }
};
mockPinia._s.set("user",mockLohanStore);
const remoteTargetResult=await nativeStatus.switchSaleSmartlyStatusNative("0","Lohan");
assert(remoteTargetResult.updated&&mockLohanState.onlineStatus==="0","Remote command must update the target member's own Sale Smartly Pinia store");
assert(mockRicardoState.onlineStatus==="2","Updating Lohan must not mutate Ricardo's store");
assert(mockOrders.$state.order.status==="open","Sale Smartly order statuses must remain untouched");
const blockedState={nickname:"Guilherme",onlineStatus:"1",canSelectOnlineStatuses:["1","2"]};
const blockedStore={ $state:blockedState, async switchOnlineStatus(){throw new Error("must not execute a disabled status");} };
mockPinia._s.set("user",blockedStore);
let blockedStatus=false;
try{await nativeStatus.switchSaleSmartlyStatusNative("0","Guilherme");}catch(e){blockedStatus=true;}
assert(blockedStatus&&blockedState.onlineStatus==="1","Native allowed-status restrictions must be respected");
assert(testUser.includes(".on('broadcast',{event:'user_status'},function(payload)"),"Realtime user_status broadcasts must update each connected native Sales Smartly page");
assert(testUser.includes("sendRealtimeEvent('user_status',{name:member,status:status})"),"Own status changes must broadcast a native visual update");
assert(testUser.includes("sendRealtimeEvent('user_status',{name:member,status:c.status})"),"Remote status commands must broadcast a native visual update");
assert(mockPinia._s.get("orders").$state.order.status==="open","Non-user statuses must not be modified");
assert(testUser.includes("switchSaleSmartlyStatusNative(detail.status,detail.member||'')"),"Status changes must use Sale Smartly native Pinia action");
assert(testUser.includes("state&&state.nickname")&&testUser.includes("state.onlineStatus"),"Native update must validate the active account and update only its confirmed onlineStatus field");
assert(testUser.includes("visualUpdated:!!visual.updated"),"Native Pinia synchronization result must be returned to UpStatus");
assert(!testUser.includes("if(location.hostname==='app.salesmartly.com')setTimeout(function(){location.reload()},250)"),"Status updates must not reload the Sale Smartly page");
assert((testUser.match(/location\.reload\(\)/g)||[]).length===1,"Only the explicit userscript update flow may reload the page");

assert(!prodFn.match(/lucca|ycaro/i),"production backend contains removed guest identities");
assert(!testFn.match(/lucca|ycaro/i),"TEST backend contains removed guest identities");
assert(!prodUser.match(/lucca|ycaro|icaro|luca/i),"production userscript contains removed guest UI");
assert(!testUser.replace("https://raw.githubusercontent.com/Reekyi/UpStatus/beta/3.6.2-beta.7-arcade-polish-games/release-beta.json","").match(/lucca|ycaro|icaro|luca/i),"3.6.2-beta.7 userscript contains removed guest UI outside its beta manifest branch URL");
assert(testFn.includes('if(!["Ricardo","Lohan","Guilherme"].includes(name))return null;'),"TEST account lookup must allow only the three current members");
assert(testFn.includes("needsSetup:!!a&&!a.password_hash"),"Removed accounts must not be offered password setup");
assert(prodFn.includes("async function contextName(req:Request)")&&prodFn.includes("const ctx=await contextName(req);"),"production backend must resolve authenticated session context");
assert(testFn.includes("async function contextName(req:Request)")&&testFn.includes("const ctx=await contextName(req);"),"TEST backend must resolve authenticated session context");
assert(testFn.includes("if(!name||![\"Ricardo\",\"Lohan\",\"Guilherme\"].includes(name))return null;"),"TEST session context must reject non-allowlisted accounts");
assert(testFn.includes('.in("name",["Ricardo","Lohan","Guilherme"])'),"TEST status and health payloads must expose only the active team");
assert(testFn.includes('filter((m:any)=>["Ricardo","Lohan","Guilherme","Sistema"].includes(String(m.user_name)))'),"TEST chat history must exclude removed identities");
assert(testUser.includes("var CLOUD_SERVER='https://"+stagingProject+".supabase.co/functions/v1/"+betaFunction+"';"),"3.6.2-beta.7 API must use the isolated Staging function");
assert(testUser.includes("raw.githubusercontent.com/Reekyi/UpStatus/beta/3.6.2-beta.7-arcade-polish-games/release-beta.json"),"3.6.2-beta.7 updater must read its own branch manifest");
assert(testUser.includes('var remotePreRelease=String(manifest.preRelease||\'\').trim();'),"updater must compare full prerelease versions");

for(const artifact of [prodUser,testUser]){
  assert(artifact.includes("function closePopupAnimated(el,finish)"),"Popup exit animation helper missing");
  assert(artifact.includes("@keyframes upPopupExit"),"Popup exit keyframes missing");
  assert(artifact.includes("prefers-reduced-motion: reduce"),"Reduced-motion handling missing");
  assert(artifact.includes("decodeAudioData(buf)")&&artifact.includes("drawFromAudio(channel)"),"Audio-derived waveform missing");
  assert(!artifact.includes('class="up-chat-audio-volume"'),"Audio mute button should be removed");
  assert(artifact.includes("s.style.fontWeight='normal'"),"Waveform bar weight should remain normal");
}
assert(prodFn.includes("unreadCount:unreadCount||0"),"Fast chat endpoint must include unread count");

assert(prodUser.includes("function upStatusSaleDeselectActiveChat()"),"native conversation deselection action missing from production artifact");
assert(testUser.includes("function upStatusSaleDeselectActiveChat()"),"native conversation deselection action missing from test artifact");
assert(prodUser.includes("UPSTATUS_SALE_DESELECT_CHAT"),"Sale Smartly deselection bridge missing from production artifact");
assert(testUser.includes("UPSTATUS_SALE_DESELECT_CHAT"),"Sale Smartly deselection bridge missing from test artifact");
assert(prodUser.includes("upStatusSaleChatClose.deselected=true"),"X must hide after successful deselection in production artifact");
assert(testUser.includes("upStatusSaleChatClose.deselected=true"),"X must hide after successful deselection in test artifact");
assert(prodUser.includes("if(e.key!=='Escape'||e.defaultPrevented)return"),"Escape handling missing from production artifact");
assert(testUser.includes("if(e.key!=='Escape'||e.defaultPrevented)return"),"Escape handling missing from test artifact");
assert(!prodUser.includes("CHAT_REMOVE_SESSION"),"production artifact must not remove Sale Smartly sessions");
assert(!testUser.includes("CHAT_REMOVE_SESSION"),"test artifact must not remove Sale Smartly sessions");
assert(prodUser.includes("function upStatusSaleFindEndButton(header)"),"native end-session control detection missing from production artifact");
assert(prodUser.includes("M19 12H5M12 19l-7-7 7-7"),"production button must use the back-arrow icon");
assert(prodUser.includes("button.style.background='#2563eb'"),"production back-arrow button must use the blue theme color");
assert(prodUser.includes("button.style.margin='0 8px 0 0'"),"production back-arrow button must have spacing before native end-session control");
assert(prodUser.includes("endButton.parentElement.insertBefore(button,endButton)"),"production back-arrow must sit immediately before native end-session control");
execFileSync(process.execPath,[path.join(ROOT,"scripts/chat-regression.test.mjs")],{stdio:"inherit"});
execFileSync(process.execPath,[path.join(ROOT,"scripts/chat-upload-url.test.mjs")],{stdio:"inherit"});

assert(testUser.includes("var UP_ALLOWED_MEMBERS=['Ricardo','Lohan','Guilherme'];"),"Client allowlist must contain only the three current team members");
assert(testUser.includes("function upFilterMembers(items)"),"Client must filter user lists at the boundary");
assert(testUser.includes("var names=upFilterMembers(window.__upstatusMembers)"),"Mention menu must filter stale API member names");
assert(testUser.includes("users=upFilterMembers(d&&d.members||[])"),"System health must filter stale API member names");
assert(testUser.includes("!upIsAllowedMember(p.from)"),"Call signals from removed identities must be ignored");
assert(testUser.includes("upStatusBeta2EmptyArtworkLayout")&&testUser.includes("upstatus-351-empty-art-wrap")&&testUser.includes("position:relative!important")&&testUser.includes("pointer-events:none!important"),"Waiting artwork must stay constrained in normal flow and not intercept clicks");
assert(testUser.includes(".up-login-update{display:flex!important;flex-wrap:nowrap!important"),"Login update footer must remain on one line");
assert(testUser.includes("up-chat-record-cancel-icon")&&testUser.includes("width:34px!important;height:34px!important"),"Audio cancel control must use a larger centered SVG button");
assert(testUser.includes("#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute:not(.hidden)")&&testUser.includes("#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers:not(.hidden)")&&testUser.includes("#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle:not(.hidden)"),"Light-mode room styling must not override the hidden state of mic, speaker or screen-share buttons");
assert(testUser.includes(".up-voice-actions .hidden{display:none!important}"),"Hidden voice-room buttons must remain display:none in light and dark themes");
assert(testUser.includes("#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute:not(.hidden)")&&testUser.includes("#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers:not(.hidden)")&&testUser.includes("#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen:not(.hidden)"),"Light-mode mini-control styling must preserve each button hidden state");
assert(testUser.includes(".up-voice-actions .up-voice-leave")&&testUser.includes(".up-voice-control-bubble .up-voice-control-leave"),"Leave control must be explicitly styled on both surfaces");


assert(testUser.includes("function upStatusBindStatusWatcher(name)")&&testUser.includes("store.$subscribe("),"Sale Smartly Pinia watcher must be installed");
assert(testUser.includes("UPSTATUS_SALE_STATUS_SNAPSHOT")&&testUser.includes("UPSTATUS_SALE_STATUS_CHANGED"),"Initial Sale Smartly status and direct changes must be mirrored separately");
assert(testUser.includes("upStatusMarkExpected(code)"),"Programmatic writes must be suppressed in the native watcher");
const statusPosts=[...testUser.matchAll(/api\('POST','\/api\/status',\{([^}]*)\}\)/g)];
assert(statusPosts.length>=4&&statusPosts.every(m=>m[1].includes("confirmedBySaleSmartly:true")),"Every status write must require Sale Smartly confirmation");
assert(testFn.includes('if(p.confirmedBySaleSmartly!==true)'),"Server must reject status writes without Sale Smartly confirmation");
assert(testFn.includes('if(path==="/api/agenda")')&&testFn.includes('if(path==="/api/agenda/reconcile"')&&testFn.includes('if(path==="/api/agenda/reconcile/fail"'),"Agenda endpoints must exist");
assert(testFn.includes("canEditTeam:true")&&testFn.includes('canEditAllLunch:name==="Ricardo"'),"All members may edit training/Aulão; only Ricardo can edit another member lunch");
assert(testFn.includes('target!==name&&name!=="Ricardo"'),"Server must restrict lunch edits to own member unless the caller is Ricardo");
assert(!testFn.includes('name!=="Ricardo")return response({error:"Somente Ricardo pode definir os treinamentos."')&&!testFn.includes('name!=="Ricardo")return response({error:"Somente Ricardo pode definir o responsável pelo aulão."'),"Training and Aulão assignment must be editable by every team member");
assert(testFn.includes('timeZone:"America/Sao_Paulo"')&&testFn.includes('minute>=17*60+55'),"Schedule must use Sao Paulo time and the 17:55 end-of-day rule");
assert(testFn.includes('minute>=12*60&&minute<13*60')&&testFn.includes('minute>=13*60&&minute<14*60'),"Lunch schedule must support noon and 13:00 options");
assert(testFn.includes('minute>=15*60&&minute<17*60'),"Weekly workshop must pause 15:00-17:00");
assert(testUser.includes("data-agenda-lunch")&&testUser.includes("data-agenda-training")&&testUser.includes("data-agenda-aulao"),"Agenda UI must render lunch, daily training and weekly workshop controls");
assert(testUser.includes("var own=n===member,editable=own||canEditAllLunch")&&testUser.includes("member:target,time:select.value"),"Members can edit their own lunch and Ricardo can edit all lunch rows");
assert(testUser.includes("(canEdit?'':'disabled')")&&testUser.includes("var a=agendaData,canEdit=!!a.canEditTeam,canEditAllLunch=!!a.canEditAllLunch;"),"Training and Aulão controls must be enabled for every authenticated team member");
assert(testUser.includes("var boundaries=[10*60,11*60,12*60,13*60,14*60,15*60,16*60,17*60,17*60+55]"),"Local scheduler must reconcile at schedule boundaries including 17:55");
assert(testUser.includes("function openAgenda()")&&testUser.includes("up-settings-agenda"),"Agenda must open from the settings menu");
assert(testUser.includes("up-agenda-week-chip")&&testUser.includes("up-agenda-section-aulao")&&testUser.includes("A escolha permanece salva até o fim desta semana."),"Agenda must make the weekly Aulão persistence visible to team members");
assert(testUser.includes("up-agenda-title-mark")&&testUser.includes("up-agenda-section-head")&&testUser.includes("up-agenda-section-tag"),"Agenda must use the polished title, section icon and cadence-badge layout");
assert(testUser.includes("up-agenda-section-aulao")&&testUser.includes("up-agenda-weekly-note"),"Aulão must have a distinct weekly visual section");
assert(testUser.includes("up-settings-history")&&!testUser.includes('class="up-history-btn hidden"'),"History must move into settings instead of the main header");
assert(testUser.includes("agendaReconcileQueued")&&testUser.includes("setTimeout(function(){agendaReconcile();},0)"),"Concurrent agenda reconciliations must be serialized");
assert(testFn.includes('if(path==="/api/agenda/failures"&&req.method==="GET")')&&testFn.includes("async function agendaFailuresRoute"),"Server must expose persisted agenda failures to authenticated team clients");
assert(testFn.includes("lastFailure")&&testFn.includes("lastAttemptAt")&&testFn.includes("attempts")&&testFn.includes("agendaReconcileFailRoute"),"Agenda failure state must persist event, timestamp, attempts and concise error in existing runtime JSONB state");
assert(testFn.includes("agendaTransitionEcho")&&testFn.includes('String(current.pendingStatus||"")===status'),"Native Sale Smartly observer echoes must not be treated as manual overrides during agenda automation");
assert(testFn.includes('actualStatus==="offline"')&&testFn.includes('recordFailure("online"'),"Offline clients must be marked as failed instead of receiving a false status-success record");
assert(testUser.includes("agendaRetryDelayMs=60000")&&testUser.includes("var nextDelay=agendaRetryDelayMs>0?agendaRetryDelayMs:agendaNextBoundaryDelay()"),"Failed agenda transitions must retry after a bounded 60-second delay");
assert(testUser.includes("up-member-agenda-failure")&&testUser.includes("Falha na automação da agenda")&&testUser.includes("agendaFailure.at"),"Team member row must show a timestamped failure marker beside the installed version");
assert(testUser.includes("async function loadAgendaFailures(force)")&&testUser.includes("api('GET','/api/agenda/failures')"),"Failure markers must be restored from persisted server state after reconnect");
assert(testUser.includes(".on('broadcast',{event:'agenda_failure'}"),"Failure changes must reach active team clients through existing Realtime");
assert(testUser.includes("upstatus-354-visual-fixes")&&testUser.includes(".up-voice-control-bubble:not(.show){display:none!important")&&testUser.includes("var joined=!!(voiceRoom&&voiceRoom.active&&room&&!room.classList.contains('is-empty'))"),"Mini voice controls must remain hidden unless the local call is actually joined");
assert(testUser.includes("function getSaleSmartlyCurrentUserStore")&&testUser.includes("A conta ativa do Sale Smartly não corresponde ao membro UpStatus selecionado.")&&testUser.includes("canSelectOnlineStatuses"),"Automation must validate the active Sale Smartly identity and queue availability");
assert(testUser.includes("function upStatusPresenceWorkerSource()")&&testUser.includes("setInterval(tick,10000)")&&testUser.includes("/api/status?heartbeat=1"),"Background presence guard worker missing");
assert(testUser.includes("function upStatusResumeBackgroundRuntime()")&&testUser.includes("pollRemoteStatus()")&&testUser.includes("document.addEventListener('resume'"),"Resume recovery must poll queued commands");
assert(testFn.includes('searchParams.get("heartbeat")==="1"')&&testFn.includes("PRESENCE_TTL_MS")&&testFn.includes("return response({ok:true,seenAt:now});"),"Compact authenticated heartbeat endpoint missing");
assert(testFn.includes("PRESENCE_TTL_MS = 35_000"),"Background presence expiry must allow three missed heartbeat intervals");
assert(testFn.includes("connected:!!seen&&nowMs-seen<PRESENCE_TTL_MS"),"Team connected-state checks must use the shared 35-second presence threshold");
assert(testFn.includes("const versionAwarePresence:Record<string,unknown>={client_seen_at:now};")&&testFn.includes('if(!VERSION.includes("-"))versionAwarePresence.client_version=VERSION;'),"Prerelease status confirmations must update presence without overwriting stable client_version telemetry");
assert((testUser.match(/Date\.now\(\)-t>=180000/g)||[]).length===2&&!testUser.includes("Date.now()-t>=25000"),"Remote status result polling must allow the full 180-second acknowledgement window even during network errors");
assert(testUser.includes("setInterval(refresh,10000)")&&testUser.includes("setInterval(tick,10000)"),"UI refresh and Worker heartbeat must preserve the existing aggregate status request ceiling");

assert(testUser.includes("if(String(store.$state.onlineStatus)===code)")&&testUser.includes("var deadline=Date.now()+6000")&&testUser.includes("O Sale Smartly não confirmou a mudança da fila para o status solicitado.")&&!testUser.includes("var visual=applySaleSmartlyStatusVisual(code,memberName)"),"Agenda status writes must wait for native Sale Smartly confirmation rather than force a local visual patch");


function extractFunction(source,startSignature,endSignature,replacements=[]){
  const start=source.indexOf(startSignature);
  const end=endSignature?source.indexOf(endSignature,start):-1;
  assert(start>=0&&(!endSignature||end>start),"Could not extract "+startSignature+" for agenda regression tests");
  let code=source.slice(start,end>=0?end:source.length);
  for(const [from,to] of replacements)code=code.replace(from,to);
  return code;
}
const weekStartCode=extractFunction(testFn,"function agendaWeekStart(","function agendaCurrentEvent(",[
  ["function agendaWeekStart(dateKey:string)","function agendaWeekStart(dateKey)"]
]);
const agendaEventCode=extractFunction(testFn,"function agendaCurrentEvent(","async function agendaView(",[
  ["function agendaCurrentEvent(name:string,config:any,now=new Date())","function agendaCurrentEvent(name,config,now=new Date())"]
]);
const agendaCurrentEventTest=new Function(
  "AGENDA_DAYS","AGENDA_TRAINING_SLOTS","saoPauloParts",
  weekStartCode+"\n"+agendaEventCode+"\nreturn agendaCurrentEvent;"
)(["Mon","Tue","Wed","Thu","Fri"],["10","11","15","16"],function(date){return date.parts;});
function agendaAt(date,weekday,hour,minute){
  return {parts:{date:date,weekday:weekday,hour:hour,minute:minute}};
}
const testDate="2026-11-30";
const agendaConfig={
  days:{[testDate]:{lunch:{Ricardo:"12",Guilherme:"13"},training:{"10":"Ricardo","11":"Guilherme","15":"Guilherme","16":"Lohan"}}},
  weeks:{[testDate]:"Guilherme"}
};
const lunchNoon=agendaCurrentEventTest("Ricardo",agendaConfig,agendaAt(testDate,"Mon",12,30));
assert(lunchNoon&&lunchNoon.kind==="pause"&&lunchNoon.status==="busy"&&lunchNoon.reason==="Almoçando","Ricardo's 12h lunch must pause only within 12h-13h");
const lunchOne=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",13,30));
assert(lunchOne&&lunchOne.reason==="Almoçando"&&lunchOne.status==="busy","Guilherme's 13h lunch must pause within 13h-14h");
const trainingTen=agendaCurrentEventTest("Ricardo",agendaConfig,agendaAt(testDate,"Mon",10,30));
assert(trainingTen&&trainingTen.reason==="Em treinamento"&&trainingTen.status==="busy","10h training assignment must pause its selected owner");
const trainingEleven=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",11,30));
assert(trainingEleven&&trainingEleven.reason==="Em treinamento","11h training assignment must pause its selected owner");
const aulaoThree=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",15,30));
const aulaoFour=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",16,30));
assert(aulaoThree&&aulaoFour&&aulaoThree.reason==="Em aula aberta"&&aulaoFour.reason==="Em aula aberta"&&aulaoThree.status==="busy","Weekly Aulão must keep its owner busy with reason Em aula aberta continuously from 15h to 17h");
const fixedTrainingAtThree=agendaCurrentEventTest("Lohan",agendaConfig,agendaAt(testDate,"Mon",16,30));
assert(fixedTrainingAtThree&&fixedTrainingAtThree.reason==="Em treinamento","A fixed training must retain the Em treinamento reason when it is not the Aulão owner");
const aulaoEnd=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",17,0));
assert(aulaoEnd===null,"Weekly Aulão event must end at 17h so the native queue can be restored");
const noAutoStart=agendaCurrentEventTest("Ricardo",agendaConfig,agendaAt(testDate,"Mon",9,30));
assert(noAutoStart===null,"Agenda must not automatically activate a member at the start of the day");
const beforeEnd=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",17,54));
assert(beforeEnd===null,"Weekday end-of-day must not activate before 17:55");
const endOfDay=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",17,55));
assert(endOfDay&&endOfDay.status==="away"&&endOfDay.reason==="Fim do expediente","Weekday end-of-day must set Away at 17:55");
const afterEnd=agendaCurrentEventTest("Guilherme",agendaConfig,agendaAt(testDate,"Mon",18,0));
assert(afterEnd&&afterEnd.status==="away"&&afterEnd.reason==="Fim do expediente","Weekday end-of-day must remain Away at 18:00");
const weekend=agendaCurrentEventTest("Ricardo",agendaConfig,agendaAt("2026-12-05","Sat",13,30));
assert(weekend===null,"Weekends must not trigger weekday agenda rules");
const agendaWeekStartTest=new Function(weekStartCode+"\nreturn agendaWeekStart;")();
assert(agendaWeekStartTest("2026-11-28")==="2026-11-23"&&agendaWeekStartTest("2026-11-27")==="2026-11-23","The selected Aulão owner must remain on the same week key throughout Friday and Saturday");
assert(agendaWeekStartTest("2026-11-29")==="2026-11-23","The weekly Aulão selection must remain associated with the same week through Sunday");
assert(agendaWeekStartTest("2026-11-30")==="2026-11-30"&&agendaWeekStartTest("2026-11-30")!=="2026-11-23","A new Aulão assignment window must begin with the next Monday");



const duplicateSavedItemsMigration=path.join(ROOT,"supabase/migrations/20261130190000_create_upstatus_saved_items.sql");
assert(!fs.existsSync(duplicateSavedItemsMigration),"Stable promotion must not add a duplicate table-creation migration: both live projects already have environment-specific saved-items migrations");
assert(testFn.includes('from("upstatus_saved_items")')&&testFn.includes('select("id,kind,title,content,url,visibility,created_by,source,created_at,updated_at")'),"Saved-items routes must use the already-provisioned table with the expected fields; RLS is verified against both live databases before release");
assert(testFn.includes("async function repositoryRoute")&&testFn.includes("async function repositoryAutoLinkRoute"),"Beta 3 backend must expose authenticated repository list/create/edit/delete and automatic-link routes");
assert(testFn.includes("const RICARDO_REPOSITORY_ADMIN_USER_ID = 1;")&&testFn.includes("function canManageAllRepositoriesAccount")&&testFn.includes("Number(a.id)===RICARDO_REPOSITORY_ADMIN_USER_ID&&String(a.name)==='Ricardo'")&&testFn.includes('select("id,name,password_hash,role,status,reason,updated_at,sync")')&&!testFn.includes("can_manage_all_repositories"),"Staging repository administration must use the canonical Staging account identity without querying the Production-only permission column");
assert(testFn.includes("canManageAllRepositories(name)")&&testFn.includes('const canManageItem=ownsItem||(isRepositoryAdmin&&existing.visibility==="public");')&&testFn.includes("if(!canManageItem)return response("),"Ricardo may manage other owners' public entries, but private items remain creator-only");
assert(testFn.includes('eq("created_by",existing.created_by)')&&testFn.includes("managedByAdmin"),"Administrative edit/delete must stay constrained to the resolved existing record owner");
assert(testFn.includes("canManageAllRepositories:canManageAllRepositoriesAccount(a)")&&testUser.includes("canManageAllRepositories=r.canManageAllRepositories===true")&&testUser.includes("item.createdBy===member||canManageAllRepositories"),"Only the authenticated login and /api/me response may expose the repository-admin UI capability");
assert(testFn.includes('query.or("visibility.eq.public,created_by.eq."+name)')&&testFn.includes('query=query.eq("visibility","private").eq("created_by",name)'),"Repository list access must include public items and only the authenticated creator's private records, including for Ricardo");
assert(testFn.includes("if(!canManageItem)return response(")&&testFn.includes('visibility,created_by:name,source:"auto"'),"Private items remain creator-only; auto-link visibility remains set by the trusted client path");
assert(testFn.includes("normalizeRepositoryUrl")&&testFn.includes('!["http:","https:"]'),"Repository must accept only safe HTTP/HTTPS links and reject embedded credentials");
assert(testUser.includes("upstatus-sale-library-trigger")&&testUser.includes("Biblioteca de mensagens e links")&&testUser.includes('[["all","Todos"],["personal","Pessoal"],["links","Links"]]'),"Sale Smartly customer chat must have Todos, Pessoal and Links repository tabs");
assert(testFn.includes("async function profileUploadUrlRoute")&&testFn.includes("db.storage.from(bucket).createSignedUploadUrl(path)")&&testFn.includes('if(path==="/api/profile/avatar-upload-url"&&req.method==="POST")'),"Profile upload route must create a signed URL for profile-images");
assert(testFn.includes("createSignedUploadUrl(path)")&&testFn.includes("Endereço da foto inválido.")&&testFn.includes("/storage/v1/object/public/profile-images/"),"Profile upload route must use signed URLs and validate same-project profile-images URLs");
assert(testUser.includes("uploadFileDirect(file")&&testUser.includes("/api/profile/avatar-upload-url")&&testUser.includes("avatarUrl:upload.publicUrl"),"Profile UI must upload with a signed ticket and persist its returned URL");
assert(testUser.includes("function upStatusSaleLibrarySyncTriggerStyle(reference)")&&testUser.includes("upStatusSaleLibrarySyncTriggerStyle(reference||upStatusSaleChatClose.button)"),"Native Sale Smartly repository trigger must copy geometry from the adjacent back-arrow control");
assert(testUser.includes("function upStatusSaleLibraryCacheKey()")&&testUser.includes("GM_getValue(upStatusSaleLibraryCacheKey()")&&testUser.includes("GM_setValue(upStatusSaleLibraryCacheKey()"),"Repository must restore and persist a per-user local snapshot");
assert(testUser.includes("function upStatusSaleLibraryWarmCache(force)")&&testUser.includes("upStatusSaleLibraryWarmCache(false)"),"Repository must prewarm in the background after authentication");
assert(testUser.includes("upStatusSaleLibrary.view===\"personal\"")&&testUser.includes("upStatusSaleLibrary.view===\"links\""),"Repository tabs must filter cached shared items locally");
assert(!testUser.includes("loadProfiles(true).then(function(){upStatusSaleLibraryLoad(true);})"),"Repository must not block opening on a profile lookup");
assert(testUser.includes("var visibleVersion=m.name===member?CURRENT_VERSION:m.version;"),"Beta tester must see their own prerelease version without changing stable teammates versions");
assert(testFn.includes('if(clientVersion&&!clientVersion.includes("-"))presenceUpdate.client_version=clientVersion;'),"Prerelease status requests must not overwrite stable client_version telemetry in the Staging users table");
assert(testUser.includes("Fora da beta")&&testUser.includes("Ainda não entrou nesta beta"),"Members not logged into Staging must be clearly distinguished from missing status data");
assert(testUser.includes('class="up-chat-repository"')&&testUser.includes('title="Repositório de textos e links (Shift+X)"'),"UpStatus team chat must expose a separate text-repository button beside the media library");
assert(testUser.includes("repositoryBtn=chat.querySelector('.up-chat-repository')")&&testUser.includes("upStatusSaleLibraryOpen();"),"Team-chat repository button must open the existing shared text/link repository UI");
assert(testUser.includes("function upStatusSaleLibraryInstallShortcut()")&&testUser.includes("document.documentElement.dataset.upstatusRepositoryShortcut")&&testUser.includes("toLowerCase()!=='x'")&&testUser.includes("e.shiftKey")&&testUser.includes("upStatusSaleLibraryClose();")&&testUser.includes("upStatusSaleLibraryOpen();"),"Shift+X must toggle the repository open and closed");
assert(testUser.includes("var overlayOpen=!!(overlay&&overlay.isConnected&&overlay.style.display!=='none')")&&testUser.includes("if(overlayOpen)upStatusSaleLibraryClose();else upStatusSaleLibraryOpen();"),"A second Shift+X must close the visible repository, including when focus is inside it");
assert(testUser.includes("document.hasFocus()")&&testUser.includes("!target.closest('#upstatus-chat .up-chat-input')")&&testUser.includes('document.removeEventListener("keydown",upStatusSaleLibraryEscape,true)'),"Shortcut must respect browser focus, allow the team-chat input and clean up the Escape listener");
assert(testUser.includes("upStatusSaleShowEmptyImageRemovalDialog")&&testUser.includes("upstatus-sale-empty-image-remove-dialog"),"Right-clicking the waiting-screen artwork must open the custom removal dialog");
assert(testUser.includes("type='checkbox'")&&testUser.includes("Também apagar meu texto personalizado"),"Waiting-screen removal dialog must offer an optional checkbox to reset the custom caption");
assert(testUser.includes("upStatusSaleResetEmptyCaption")&&testUser.includes("localStorage.removeItem('upstatus.emptyStateMessage.v1')")&&testUser.includes("Tome um chá! Faça uma pausa."),"Confirming the optional caption reset must clear the saved invisible/custom text and restore the default waiting message");
assert(testUser.includes("upStatusSaleApplyEmptyImage();"),"Removing waiting-screen artwork must reapply the native illustration layout");


assert(testUser.includes("upStatusSaleLibraryWatchTheme")&&testUser.includes("upStatusSaleLibrarySyncTheme")&&testUser.includes('data-theme="dark"')&&testUser.includes('#upstatus-sale-library[data-theme="dark"]'),"Repository modal must explicitly adapt its full interface to the current dark/light UpStatus theme");
assert(testUser.includes("#upstatus-root.up-theme-light .up-chat-repository")&&testUser.includes("#upstatus-root.up-theme-light .up-chat-repository:hover"),"The team-chat repository trigger must use the light palette and matching hover state in light mode");
assert(testUser.includes("#upstatus-sale-library .usl-search{")&&testUser.includes("background:#fff;color:#1b293b;color-scheme:light"),"Repository search input must explicitly use a readable light palette outside dark mode");
assert(testUser.includes("usl-link-preview")&&testUser.includes("usl-link-favicon")&&testUser.includes("chatLinkCompactDisplay(itemUrl)"),"Repository links must render a compact favicon preview instead of exposing the full raw URL as their visible label");
assert(testUser.includes("#upstatus-sale-library .usl-link-preview{display:flex;align-items:center;gap:9px;min-width:0;margin:0")&&testUser.includes("max-width:100%"),"Link preview must align with the text body without a second 35px indent");
assert(testUser.includes("function chatLinkFallbackTitle")&&testUser.includes("function requestPublicChatLinkTitle")&&testUser.includes("data-preview-url"),"Team chat link cards must display best-effort site titles while keeping the original URL as the destination");
assert(testUser.includes("return 'Google'")&&testUser.includes("return 'Planilha DingTalk'"),"Known Google and DingTalk links must receive useful fallback labels when their page title is unavailable");
assert(testUser.includes("function requestPublicChatLinkTitle")&&testUser.includes("anonymous:true")&&testUser.includes("preview.search=''")&&testUser.includes("preview.hash=''"),"Best-effort page-title lookup must happen client-side without forwarding URL query tokens or fragments");
assert(testFn.includes("function repositoryCleanAutoLinkTitle")&&testFn.includes("repositoryCleanAutoLinkTitle(entry&&entry.title,parsed.url)")&&!testFn.includes("Deno.resolveDns")&&!testFn.includes("fetch(preview.href"),"The Edge Function must sanitize submitted titles without making server-side requests to user-supplied URLs");
assert(testUser.includes("host.endsWith('.local')")&&testUser.includes("host.endsWith('.internal')")&&testUser.includes("host.includes(':')"),"Browser title previews must skip local/private-style hostnames and address literals");
assert(testFn.includes("repositoryFallbackLinkTitle")&&testFn.includes("repositoryCleanAutoLinkTitle")&&testFn.includes('visibility,created_by:name,source:"auto"')&&testFn.includes('const visibility="public"'),"Automatic links must save sanitized links from authenticated internal chat messages as shared team links");
assert(testFn.includes("async function repositoryPromoteAutoLink")&&testFn.includes('visibility==="public"&&existing.visibility!=="public"')&&testFn.includes("repositoryPromoteAutoLink(existing,name,title,visibility)"),"Previously auto-saved personal links must be promoted only when the same URL is shared in the internal team chat");
assert(testFn.includes('const visibility="public"')&&testFn.includes("sentLinks.has(parsed.key)")&&testFn.includes("eq(\"id\",messageId).eq(\"user_name\",name)"),"Automatic link endpoint must verify message ownership and only accept URLs found in the persisted internal chat message");
assert(testUser.includes("upStatusSaveTeamChatLinks(text,created.id)")&&testUser.includes("messageId:String(messageId)")&&!testUser.includes("upStatusSaveAutoLinks(links,\"private\""),"Only persisted UpStatus internal-chat messages may trigger automatic link saving");

assert(testUser.includes("upStatusSaleLibraryEditor")&&testUser.includes("upStatusSaleLibraryCopy")&&testUser.includes("upStatusSaleLibraryInstallButton"),"Repository UI must support creating/editing entries, copying content and inserting its toolbar trigger");
assert(!testUser.includes("upStatusSaleLibraryWatchSentLinks")&&!testUser.includes("upStatusSaleLibraryInstallAutoSave")&&!testUser.includes("upStatusSaveAutoLinks(links,\"private\""),"Native Sale Smartly customer-chat autosave listeners must be removed");
assert(testUser.includes("function upStatusSaveTeamChatLinks(text,messageId)")&&testUser.includes("upStatusSaveTeamChatLinks(text,created.id)")&&testFn.includes("eq(\"id\",messageId).eq(\"user_name\",name).maybeSingle()"),"Only the authenticated sender persisted internal-chat message may authorize auto-saving links");
assert(testUser.includes("function upStatusSaveTeamChatLinks(text,messageId)")&&testFn.includes("sentLinks.has(parsed.key)")&&testFn.includes("Array.isArray(p.links)?p.links.slice(0,5)"),"Internal-chat link saving remains batched and backend-verifies each URL against the stored message");
assert(testUser.includes("upstatus-beta2-agenda-viewport-layout")&&testUser.includes("position:fixed!important")&&testUser.includes("min-height:0!important"),"Beta Accepted 3.5.3 agenda layout must fit the viewport without minimum-height overflow");
assert(testUser.includes("flex-direction:row!important"),"Beta Accepted agenda title header must stay horizontal");
assert(testFn.includes("async function statusRoute")&&testFn.includes('select("name,status,reason,updated_at,sync,client_version,client_seen_at")')&&testFn.includes("async function profileMap")&&testFn.includes('select("user_name,avatar_url")'),"Beta backend must retain status and profile-avatar routes");
assert(testUser.includes("api('GET','/api/status')")&&testUser.includes("api('GET','/api/profiles')")&&testUser.includes("function hydrateAvatar(img,name)"),"Beta client must continue loading team status and profile avatars");
console.log("Validation OK: PROD "+stableVersion+" / TEST "+testVersion+" (3.6.1 stable; beta isolated in Staging)");
