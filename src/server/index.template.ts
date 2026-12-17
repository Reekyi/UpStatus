import { Buffer } from "node:buffer";
import { createClient } from "npm:@supabase/supabase-js@2";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const PROJECT_URL = Deno.env.get("SUPABASE_URL")!;
const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
const ADMIN_KEY = secretKeys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const db = createClient(PROJECT_URL, ADMIN_KEY, { auth: { persistSession: false } });
const sessionCache = new Map<string,{name:string,expiresAt:number,checkedAt:number}>();
let membersCache:{at:number,data:Array<{name:string}>}|null=null;

const VERSION = "__UPSTATUS_VERSION__";
const PRESENCE_TTL_MS = 35_000;
const USERSCRIPT_HEX = "__UPSTATUS_USERSCRIPT_HEX__";
function userscriptText(){ const bytes=new Uint8Array(USERSCRIPT_HEX.length/2); for(let i=0;i<bytes.length;i++) bytes[i]=parseInt(USERSCRIPT_HEX.slice(i*2,i*2+2),16); return new TextDecoder().decode(bytes); }
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-upstatus-token, x-upstatus-version, authorization, apikey",
  "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
  "Cache-Control": "no-store"
};

function response(body:unknown,status=200,extra:Record<string,string>={}) {
  return new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8",...CORS,...extra}});
}
async function readBody(req:Request) {
  const raw=await req.text();
  if(!raw)return {};
  try{return JSON.parse(raw)}catch{throw new Error("Pedido inválido.")}
}
function token(req:Request){return req.headers.get("x-upstatus-token")||""}
function tokenHash(t:string){return createHash("sha256").update(t).digest("hex")}
function passwordHash(password:string,salt=randomBytes(16).toString("hex")){
  return salt+":"+Buffer.from(scryptSync(password,salt,64)).toString("hex");
}
function checkPassword(password:string,saved:string){
  try{
    const parts=String(saved||"").split(":");
    if(parts.length!==2)return false;
    const actual=scryptSync(password,parts[0],64);
    const old=Buffer.from(parts[1],"hex");
    return actual.length===old.length && timingSafeEqual(actual,old);
  }catch{return false}
}
async function userFromToken(req:Request){
  const t=token(req);
  if(!t)return null;
  const now=Date.now();
  const cached=sessionCache.get(t);
  if(cached){
    if(cached.expiresAt<=now){sessionCache.delete(t);return null;}
    if(now-cached.checkedAt<30000)return cached.name;
  }
  const {data}=await db.from("upstatus_sessions").select("user_name,expires_at").eq("token_hash",tokenHash(t)).maybeSingle();
  if(!data)return null;
  if(Date.parse(data.expires_at)<=Date.now()){
    await db.from("upstatus_sessions").delete().eq("token_hash",tokenHash(t));
    return null;
  }
  const name=String(data.user_name);
  sessionCache.set(t,{name,expiresAt:Date.parse(data.expires_at),checkedAt:now});
  return name;
}
async function contextName(req:Request) {
  const name=await userFromToken(req);
  if(!name||!["Ricardo","Lohan","Guilherme"].includes(name))return null;
  return {name,guest:false,joinedAt:0};
}
const RICARDO_REPOSITORY_ADMIN_USER_ID = 2;
async function account(name:string){
  if(!["Ricardo","Lohan","Guilherme"].includes(name))return null;
  const {data,error}=await db.from("users").select("id,name,password_hash,role,status,reason,updated_at,sync,can_manage_all_repositories").eq("name",name).maybeSingle();
  if(error)throw error;
  return data;
}
function canManageAllRepositoriesAccount(a:any){
  return !!a&&Number(a.id)===RICARDO_REPOSITORY_ADMIN_USER_ID&&a.can_manage_all_repositories===true;
}
async function canManageAllRepositories(name:string|null){
  if(!name)return false;
  const a=await account(name);
  return canManageAllRepositoriesAccount(a);
}
async function admin(name:string|null){
  if(!name)return false;
  const a=await account(name);
  return a?.role==="implementation_admin";
}
async function createSession(name:string,knownAccount?:any){
  const raw=randomBytes(32).toString("hex");
  await db.from("upstatus_sessions").delete().lt("expires_at",new Date().toISOString());
  const {error}=await db.from("upstatus_sessions").insert({
    token_hash:tokenHash(raw),
    user_name:name,
    expires_at:new Date(Date.now()+30*86400000).toISOString()
  });
  if(error)throw error;
  const a=knownAccount||await account(name);
  sessionCache.set(raw,{name,expiresAt:Date.now()+30*86400000,checkedAt:Date.now()});
  return response({name,role:a?.role||"implementation_user",canViewHistory:a?.role==="implementation_admin",canManageAllRepositories:canManageAllRepositoriesAccount(a),token:raw});
}
async function login(req:Request,setup:boolean){
  const p:any=await readBody(req);
  const name=String(p.name||"");
  const password=String(p.password||"");
  if(!name||password.length<6)return response({error:"Use um usuário válido e uma senha de pelo menos 6 caracteres."},400);
  const a=await account(name);
  if(!a)return response({error:"Use um usuário válido e uma senha de pelo menos 6 caracteres."},400);
  if(setup){
    if(a.password_hash)return response({error:"Esta conta já foi configurada."},409);
    const role=a.role||(["Ricardo","Lohan","Guilherme"].includes(name)?"implementation_admin":"implementation_user");
    const {error}=await db.from("users").update({password_hash:passwordHash(password),role}).eq("name",name);
    if(error)throw error;
    return createSession(name,{...a,password_hash:undefined,role});
  }
  if(!a.password_hash||!checkPassword(password,String(a.password_hash)))return response({error:"Nome ou senha incorretos."},401);
  return createSession(name,a);
}
async function members(){
  const now=Date.now();
  if(membersCache&&now-membersCache.at<10000)return membersCache.data;
  const {data,error}=await db.from("users").select("name").order("name");
  if(error)throw error;
  const allowed=new Set(["Ricardo","Lohan","Guilherme"]);
  const out=(data||[]).filter((x:any)=>allowed.has(String(x.name))).map((x:any)=>({name:String(x.name)}));
  membersCache={at:now,data:out};
  return out;
}
async function healthRoute(req:Request,name:string){
  if(req.method!=="GET")return response({error:"Método não permitido."},405);
  if(!["Ricardo","Lohan","Guilherme"].includes(name))return response({error:"Seu perfil não possui acesso à saúde do sistema."},403);
  const started=Date.now();
  const dbStarted=Date.now();
  const usersQ=await db.from("users").select("name,status,reason,client_version,client_seen_at").in("name",["Ricardo","Lohan","Guilherme"]).order("name");
  const dbOk=!usersQ.error;
  const dbMs=Date.now()-dbStarted;

  const chatStarted=Date.now();
  const chatQ=await db.from("messages").select("id").limit(1);
  const chatOk=!chatQ.error;
  const chatMs=Date.now()-chatStarted;

  const stateStarted=Date.now();
  const stateQ=await db.from("upstatus_state").select("state_key").in("state_key",["remote-status"]);
  const stateOk=!stateQ.error;
  const stateMs=Date.now()-stateStarted;

  const nowMs=Date.now();
  const members=(usersQ.data||[]).map((x:any)=>({
    name:String(x.name),
    status:x.status||"offline",
    version:x.client_version||"",
    seenAt:x.client_seen_at||null,
    connected:!!x.client_seen_at&&(nowMs-Date.parse(x.client_seen_at)<PRESENCE_TTL_MS)
  }));

  return response({
    ok:dbOk&&chatOk&&stateOk,
    service:"UpStatus",
    version:VERSION,
    checkedAt:new Date().toISOString(),
    elapsedMs:Date.now()-started,
    db:{ok:dbOk,ms:dbMs,error:usersQ.error?.message||""},
    chat:{ok:chatOk,ms:chatMs,error:chatQ.error?.message||""},
    state:{ok:stateOk,ms:stateMs,error:stateQ.error?.message||""},
    members
  });
}
async function statusRoute(req:Request,name:string){
  if(req.method==="GET"){
    const now=new Date().toISOString();
    const clientVersion=(req.headers.get("x-upstatus-version")||"").trim();
    const presenceUpdate:Record<string,unknown>={client_seen_at:now};
    if(clientVersion&&!clientVersion.includes("-"))presenceUpdate.client_version=clientVersion;
    if(new URL(req.url).searchParams.get("heartbeat")==="1"){
      const {error:heartbeatError}=await db.from("users").update(presenceUpdate).eq("name",name);
      if(heartbeatError)throw heartbeatError;
      return response({ok:true,seenAt:now});
    }
    const {data,error}=await db.from("users").select("name,status,reason,updated_at,sync,client_version,client_seen_at").in("name",["Ricardo","Lohan","Guilherme"]).order("name");
    if(error)throw error;
    const members:Record<string,unknown>={};
    const nowMs=Date.now();
    for(const x of data||[]){
      const seen=x.client_seen_at?Date.parse(x.client_seen_at):0;
      members[x.name]={name:x.name,status:x.status||"offline",reason:x.reason||"",updatedAt:x.updated_at||null,sync:x.sync||"not_configured",version:x.client_version||"",seenAt:x.client_seen_at||null,connected:!!seen&&nowMs-seen<PRESENCE_TTL_MS};
    }
    return response({members});
  }
  const p:any=await readBody(req);
  if(p.confirmedBySaleSmartly!==true)return response({error:"Status não alterado: o Sale Smartly ainda não confirmou a mudança."},409);
  const status=String(p.status||""),source=String(p.source||"manual");
  const reason=status==="online"?"":String(p.reason||"").trim();
  if(!["online","busy","away"].includes(status))return response({error:"Status inválido."},400);
  if(!["manual","salesmartly","agenda"].includes(source))return response({error:"Origem de alteração inválida."},400);
  if(status!=="online"&&!reason)return response({error:"Informe um motivo."},400);
  const old=await account(name);
  if(!old)return response({error:"Usuário não encontrado."},404);
  const changed=(old.status||"offline")!==status||(old.reason||"")!==reason;
  const now=new Date().toISOString();
  if(changed){
    const {error}=await db.from("users").update({status,reason,updated_at:now}).eq("name",name);
    if(error)throw error;
    const requestedActor=String(p.actor||name);
    const requestedTarget=String(p.target||name);
    const actor=requestedActor===name||((await admin(name))&&requestedTarget===name)?requestedActor:name;
    await db.from("status_history").insert({user_name:name,actor,target:name,status,reason,created_at:now});
  }
  const versionAwarePresence:Record<string,unknown>={client_seen_at:now};
  if(!VERSION.includes("-"))versionAwarePresence.client_version=VERSION;
  await db.from("users").update(versionAwarePresence).eq("name",name);
  const runtime:any=await stateValue(AGENDA_RUNTIME_KEY,{});
  const beforeRuntime=JSON.stringify(runtime);
  const current=runtime[name];
  if(source==="agenda"){
    if(current&&current.pending){
      if(current.pendingAction==="restore")delete runtime[name];
      else{
        current.pending=false;current.pendingAction="";current.pendingAt=0;
        current.appliedStatus=status;current.appliedReason=reason;current.appliedAt=now;
        delete current.lastFailure;
        runtime[name]=current;
      }
    }else if(current&&current.lastFailure){
      delete current.lastFailure;runtime[name]=current;
    }
  }else{
    const config:any=await stateValue(AGENDA_CONFIG_KEY,{days:{},weeks:{}});
    const event=agendaCurrentEvent(name,config);
    const activeKey=current?.activeKey||event?.key||"";
    if(activeKey){
      const agendaTransitionEcho=!!(current&&current.activeKey===activeKey&&(
        (current.pending&&String(current.pendingStatus||"")===status)||
        (String(current.appliedStatus||"")===status&&String(current.appliedReason||"")===reason)
      ));
      if(agendaTransitionEcho){
        if(current.lastFailure)delete current.lastFailure;
        runtime[name]=current;
      }else{
        runtime[name]=Object.assign({},current||{date:event?.date||saoPauloParts().date,activeKey},{
          activeKey,overrideKey:activeKey,pending:false,pendingAction:"",pendingAt:0,manualAt:now
        });
        delete runtime[name].lastFailure;
      }
    }
  }
  if(JSON.stringify(runtime)!==beforeRuntime)await setState(AGENDA_RUNTIME_KEY,runtime);
  return response({name,status,reason,updatedAt:now,sync:old.sync||"not_configured",version:VERSION,source});
}


function normalizeRepositoryUrl(raw:string){
  try{
    const parsed=new URL(String(raw||"").trim());
    if(!["http:","https:"].includes(parsed.protocol)||parsed.username||parsed.password)return null;
    parsed.hash="";
    const value=parsed.toString();
    return {url:value,key:value};
  }catch{return null}
}
function repositoryItem(row:any){
  return {
    id:String(row.id),kind:String(row.kind),title:String(row.title||""),
    content:String(row.content||""),url:String(row.url||""),
    visibility:String(row.visibility),createdBy:String(row.created_by),
    source:String(row.source||"manual"),createdAt:row.created_at,updatedAt:row.updated_at
  };
}
async function repositoryRoute(req:Request,name:string,id=""){
  const columns="id,kind,title,content,url,visibility,created_by,source,created_at,updated_at";
  const isRepositoryAdmin=await canManageAllRepositories(name);
  if(req.method==="GET"){
    const url=new URL(req.url),view=url.searchParams.get("view")||"all";
    const offset=Math.max(0,Math.min(10000,Number(url.searchParams.get("offset")||0)||0));
    const limit=Math.max(1,Math.min(100,Number(url.searchParams.get("limit")||50)||50));
    let query=db.from("upstatus_saved_items").select(columns);
    if(view==="personal"){
      query=query.eq("visibility","private").eq("created_by",name);
    }else{
      query=query.or("visibility.eq.public,created_by.eq."+name);
    }
    if(view==="links")query=query.eq("kind","link");
    const {data,error}=await query.order("updated_at",{ascending:false}).range(offset,offset+limit-1);
    if(error)throw error;
    return response({items:(data||[]).map(repositoryItem),offset,limit,hasMore:(data||[]).length===limit,canManageAllRepositories:isRepositoryAdmin});
  }
  if(req.method==="POST"){
    const p:any=await readBody(req),kind=p.kind==="link"?"link":"text";
    const title=String(p.title||"").trim(),visibility=p.visibility==="private"?"private":"public";
    if(!title)return response({error:"Informe um título para o item."},400);
    let content=String(p.content==null?"":p.content),urlValue:string|null=null,urlKey:string|null=null;
    if(kind==="link"){
      const parsed=normalizeRepositoryUrl(p.url||content);
      if(!parsed)return response({error:"Informe um link HTTP ou HTTPS válido, sem credenciais embutidas."},400);
      urlValue=parsed.url;urlKey=parsed.key;content=parsed.url;
    }else if(!content.trim())return response({error:"O conteúdo da mensagem não pode ficar vazio."},400);
    const {data,error}=await db.from("upstatus_saved_items").insert({
      kind,title,content,url:urlValue,url_key:urlKey,visibility,created_by:name,source:"manual",updated_at:new Date().toISOString()
    }).select(columns).single();
    if(error)throw error;
    return response({ok:true,item:repositoryItem(data)});
  }
  if(!id)return response({error:"Item não informado."},400);
  const {data:existing,error:readError}=await db.from("upstatus_saved_items").select("id,kind,created_by,visibility").eq("id",id).maybeSingle();
  if(readError)throw readError;
  if(!existing)return response({error:"Item não encontrado."},404);
  const ownsItem=existing.created_by===name;
  const canManageItem=ownsItem||(isRepositoryAdmin&&existing.visibility==="public");
  if(!canManageItem)return response({error:"Itens pessoais só podem ser gerenciados por quem os criou. O administrador pode gerenciar itens públicos."},403);
  if(req.method==="PATCH"){
    const p:any=await readBody(req),title=String(p.title||"").trim(),visibility=p.visibility==="private"?"private":p.visibility==="public"?"public":"";
    if(!title)return response({error:"Informe um título para o item."},400);
    if(!visibility)return response({error:"Visibilidade inválida."},400);
    let content=String(p.content==null?"":p.content),urlValue:string|null=null,urlKey:string|null=null;
    if(existing.kind==="link"){
      const parsed=normalizeRepositoryUrl(p.url||content);
      if(!parsed)return response({error:"Informe um link HTTP ou HTTPS válido, sem credenciais embutidas."},400);
      urlValue=parsed.url;urlKey=parsed.key;content=parsed.url;
    }else if(!content.trim())return response({error:"O conteúdo da mensagem não pode ficar vazio."},400);
    const update:any={title,content,visibility,updated_at:new Date().toISOString()};
    if(existing.kind==="link"){update.url=urlValue;update.url_key=urlKey;}
    const {data,error}=await db.from("upstatus_saved_items").update(update).eq("id",id).eq("created_by",existing.created_by).select(columns).maybeSingle();
    if(error)throw error;
    if(!data)return response({error:"Não foi possível atualizar o item."},409);
    return response({ok:true,item:repositoryItem(data),managedByAdmin:!ownsItem&&isRepositoryAdmin});
  }
  if(req.method==="DELETE"){
    const {data,error}=await db.from("upstatus_saved_items").delete().eq("id",id).eq("created_by",existing.created_by).select("id").maybeSingle();
    if(error)throw error;
    if(!data)return response({error:"Não foi possível excluir o item."},409);
    return response({ok:true,id,managedByAdmin:!ownsItem&&isRepositoryAdmin});
  }
  return response({error:"Método não permitido."},405);
}
function repositoryFallbackLinkTitle(rawUrl:string):string{
  try{
    const parsed=new URL(rawUrl),host=parsed.hostname.toLowerCase().replace(/^www\./,""),path=parsed.pathname.toLowerCase();
    if(host==="docs.google.com"){
      if(path.includes("/spreadsheets/d/"))return "Planilha Google";
      if(path.includes("/document/d/"))return "Documento Google";
      if(path.includes("/presentation/d/"))return "Apresentação Google";
      return "Google Drive";
    }
    if(host==="google.com"||host.endsWith(".google.com"))return "Google";
    if(host==="alidocs.dingtalk.com"||host.endsWith(".alidocs.dingtalk.com"))return "Planilha DingTalk";
    if(host==="dingtalk.com"||host.endsWith(".dingtalk.com"))return "DingTalk";
    const labels=host.split(".").filter(Boolean);
    let brand=labels.length>1?labels[labels.length-2]:(labels[0]||host);
    if(/^(co|com|net|org|gov|edu)$/i.test(brand)&&labels.length>2)brand=labels[labels.length-3];
    const ext=(path.match(/\.([a-z0-9]{2,5})$/i)||[])[1]?.toLowerCase();
    if(ext&&["xls","xlsx","csv","ods"].includes(ext))return "Planilha · "+brand.charAt(0).toUpperCase()+brand.slice(1);
    if(ext==="pdf")return "PDF · "+brand.charAt(0).toUpperCase()+brand.slice(1);
    return brand.charAt(0).toUpperCase()+brand.slice(1);
  }catch{return "Link compartilhado";}
}
function repositoryCleanAutoLinkTitle(rawTitle:string,rawUrl:string):string{
  const fallback=repositoryFallbackLinkTitle(rawUrl);
  const title=String(rawTitle||"").replace(/[\u0000-\u001f\u007f]/g," ").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
  if(!title||title.length>160||/^(sign in|log in|login|google accounts|google drive|google sheets|google docs|google slides|dingtalk|loading|access denied|link enviado)(?:\b|\s|$)/i.test(title))return fallback;
  return title.slice(0,120);
}
async function repositoryPromoteAutoLink(existing:any,name:string,title:string,visibility:string){
  const currentTitle=String(existing.title||"");
  const update:any={};
  if(visibility==="public"&&existing.visibility!=="public")update.visibility="public";
  if(title&&title!==currentTitle&&(!currentTitle||/^link enviado\s*[·-]/i.test(currentTitle)))update.title=title;
  if(!Object.keys(update).length)return existing;
  update.updated_at=new Date().toISOString();
  const {data,error}=await db.from("upstatus_saved_items").update(update)
    .eq("id",existing.id).eq("created_by",name)
    .select("id,kind,title,content,url,visibility,created_by,source,created_at,updated_at").maybeSingle();
  if(error)throw error;
  return data||Object.assign({},existing,update);
}
async function repositoryAutoLinkRoute(req:Request,name:string){
  if(req.method!=="POST")return response({error:"Método não permitido."},405);
  const p:any=await readBody(req);
  const messageId=String(p.messageId||"").trim();
  if(!messageId)return response({error:"A origem da mensagem não foi informada."},400);
  const {data:sentMessage,error:messageError}=await db.from("messages")
    .select("id,user_name,message,type").eq("id",messageId).eq("user_name",name).maybeSingle();
  if(messageError)throw messageError;
  if(!sentMessage||sentMessage.type!=="text")return response({error:"Somente mensagens enviadas no chat interno podem alimentar o repositório."},403);
  const sentLinks=new Set<string>();
  for(const match of String(sentMessage.message||"").matchAll(/https?:\/\/[^\s<>"']+/gi)){
    const parsed=normalizeRepositoryUrl(match[0].replace(/[),.;!?\]}]+$/g,""));
    if(parsed)sentLinks.add(parsed.key);
  }
  const incoming:Array<any>=Array.isArray(p.links)?p.links.slice(0,5):[{url:p.url,title:p.title}];
  const visibility="public";
  if(!incoming.length)return response({error:"Nenhum link válido foi enviado."},400);
  const saved:any[]=[];let invalidCount=0;
  for(const entry of incoming){
    const parsed=normalizeRepositoryUrl(entry&&entry.url);
    if(!parsed||!sentLinks.has(parsed.key)){invalidCount++;continue;}
    const title=repositoryCleanAutoLinkTitle(entry&&entry.title,parsed.url);
    const {data:existing,error:lookupError}=await db.from("upstatus_saved_items")
      .select("id,kind,title,content,url,visibility,created_by,source,created_at,updated_at")
      .eq("created_by",name).eq("kind","link").eq("source","auto").eq("url_key",parsed.key).maybeSingle();
    if(lookupError)throw lookupError;
    if(existing){
      const published=await repositoryPromoteAutoLink(existing,name,title,visibility);
      saved.push(repositoryItem(published));continue;
    }
    const {data,error}=await db.from("upstatus_saved_items").insert({
      kind:"link",title,content:parsed.url,url:parsed.url,url_key:parsed.key,
      visibility,created_by:name,source:"auto",updated_at:new Date().toISOString()
    }).select("id,kind,title,content,url,visibility,created_by,source,created_at,updated_at").single();
    if(error){
      if(error.code==="23505"){
        const {data:duplicate,error:duplicateError}=await db.from("upstatus_saved_items")
          .select("id,kind,title,content,url,visibility,created_by,source,created_at,updated_at")
          .eq("created_by",name).eq("kind","link").eq("source","auto").eq("url_key",parsed.key).maybeSingle();
        if(duplicateError)throw duplicateError;
        if(duplicate){
          const published=await repositoryPromoteAutoLink(duplicate,name,title,visibility);
          saved.push(repositoryItem(published));continue;
        }
      }
      throw error;
    }
    saved.push(repositoryItem(data));
  }
  if(!saved.length)return response({error:"Nenhum dos links enviados é válido.",invalidCount},400);
  return response({ok:true,saved,invalidCount});
}

async function historyRoute(req:Request,name:string){
  if(!(await admin(name)))return response({error:"Seu perfil não possui acesso ao histórico."},403);
  const limit=Math.min(Math.max(Number(new URL(req.url).searchParams.get("limit")||100),1),500);
  const {data,error}=await db.from("status_history").select("user_name,actor,target,status,reason,created_at").in("user_name",["Ricardo","Lohan","Guilherme"]).in("actor",["Ricardo","Lohan","Guilherme"]).order("created_at",{ascending:false}).limit(limit);
  if(error)throw error;
  return response({history:(data||[]).map((x:any)=>({user:x.user_name,actor:x.actor,target:x.target,status:x.status,reason:x.reason||"",createdAt:x.created_at}))});
}
async function mentions(text:string){
  const names=(await members()).map(x=>x.name);
  const found:string[]=[];
  for(const m of String(text).matchAll(/@([\p{L}\p{N}_-]+)/gu)){
    const raw=m[1].toLowerCase();
    if(raw==="todos"){for(const n of names)if(!found.includes(n))found.push(n);continue}
    const hit=names.find(n=>n.toLowerCase()===raw);
    if(hit&&!found.includes(hit))found.push(hit);
  }
  return found;
}
async function chatRows(name:string,since?:string,sessionStartedAt?:number){
  const cutoff=new Date(Date.now()-48*60*60*1000).toISOString();
  let query=db.from("messages").select("id,user_name,message,type,system_type,created_at,edited_at,image_url,file_name,mentions,reply_to,reactions").gte("created_at",cutoff);
  if(sessionStartedAt&&Number.isFinite(sessionStartedAt)&&sessionStartedAt>0)query=query.gte("created_at",new Date(Math.max(sessionStartedAt,Date.parse(cutoff))).toISOString());
  if(since)query=query.gt("created_at",since);
  const {data,error}=await query.order("created_at",{ascending:true}).limit(since?200:1000);
  if(error)throw error;
  return (data||[]).filter((m:any)=>["Ricardo","Lohan","Guilherme","Sistema"].includes(String(m.user_name))).map((m:any)=>({
    id:String(m.id),user:m.user_name,message:m.message||"",type:m.type||"text",systemType:m.system_type||"",
    createdAt:m.created_at,imageUrl:m.image_url||"",fileName:m.file_name||"",mentions:Array.isArray(m.mentions)?m.mentions:[],
    replyTo:m.reply_to||null,reactions:m.reactions||{},readBy:[]
  }));
}
async function stateValue(key:string, fallback:any) {
  const {data,error}=await db.from("upstatus_state").select("value").eq("state_key",key).maybeSingle();
  if(error)throw error;
  return data?.value ?? fallback;
}
async function setState(key:string,value:any) {
  const {error}=await db.from("upstatus_state").upsert({state_key:key,value,updated_at:new Date().toISOString()},{onConflict:"state_key"});
  if(error)throw error;
}

const AGENDA_MEMBERS=["Ricardo","Guilherme","Lohan"];
const AGENDA_DAYS=["Mon","Tue","Wed","Thu","Fri"];
const AGENDA_TRAINING_SLOTS=["10","11","15","16"];
const AGENDA_CONFIG_KEY="team-agenda-v1";
const AGENDA_RUNTIME_KEY="team-agenda-runtime-v1";
function saoPauloParts(date=new Date()){
  const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(date);
  const get=(type:string)=>parts.find((x:any)=>x.type===type)?.value||"";
  return {date:get("year")+"-"+get("month")+"-"+get("day"),weekday:get("weekday"),hour:Number(get("hour")),minute:Number(get("minute"))};
}
function agendaWeekStart(dateKey:string){
  const d=new Date(dateKey+"T12:00:00Z"),day=d.getUTCDay(),offset=(day+6)%7;
  d.setUTCDate(d.getUTCDate()-offset);
  return d.toISOString().slice(0,10);
}
function agendaCurrentEvent(name:string,config:any,now=new Date()){
  const p=saoPauloParts(now),minute=Number(p.hour)*60+Number(p.minute);
  if(!AGENDA_DAYS.includes(p.weekday))return null;
  if(minute>=17*60+55)return {key:p.date+":end",date:p.date,kind:"end",status:"away",reason:"Fim do expediente"};
  const daily=(config&&config.days&&config.days[p.date])||{};
  const lunchTime=String(((daily.lunch||{})[name])||"");
  if((lunchTime==="12"&&minute>=12*60&&minute<13*60)||(lunchTime==="13"&&minute>=13*60&&minute<14*60))
    return {key:p.date+":lunch",date:p.date,kind:"pause",status:"busy",reason:"Almoçando"};
  const training=daily.training||{},week=agendaWeekStart(p.date);
  const aulaoOwner=String((config&&config.weeks&&config.weeks[week])||"");
  const aulao=aulaoOwner===name&&minute>=15*60&&minute<17*60;
  const fixed=AGENDA_TRAINING_SLOTS.some((slot)=>{
    const start=Number(slot)*60;
    return String(training[slot]||"")===name&&minute>=start&&minute<start+60;
  });
  if(aulao||fixed)return {key:p.date+":training",date:p.date,kind:"pause",status:"busy",reason:aulao?"Em aula aberta":"Em treinamento"};
  return null;
}
async function agendaView(name:string){
  const config:any=await stateValue(AGENDA_CONFIG_KEY,{days:{},weeks:{}});
  const p=saoPauloParts(),weekStart=agendaWeekStart(p.date),daily=(config.days&&config.days[p.date])||{};
  const lunch=daily.lunch||{},savedTraining=daily.training||{},training:any={};
  for(const slot of AGENDA_TRAINING_SLOTS)training[slot]=String(savedTraining[slot]||"");
  const normalizedLunch:any={};
  for(const who of AGENDA_MEMBERS)normalizedLunch[who]=["12","13"].includes(String(lunch[who]||""))?String(lunch[who]):"";
  return {
    date:p.date,weekStart,lunch:normalizedLunch,training,
    aulaoOwner:AGENDA_MEMBERS.includes(String((config.weeks||{})[weekStart]||""))?String(config.weeks[weekStart]):"",
    canEditTeam:true,
    canEditAllLunch:name==="Ricardo"
  };
}
async function agendaRoute(req:Request,name:string){
  if(req.method==="GET")return response(await agendaView(name));
  if(req.method!=="POST")return response({error:"Método não permitido."},405);
  const p:any=await readBody(req),type=String(p.type||"");
  const config:any=await stateValue(AGENDA_CONFIG_KEY,{days:{},weeks:{}});
  config.days=config.days||{};config.weeks=config.weeks||{};
  const parts=saoPauloParts(),weekStart=agendaWeekStart(parts.date);
  const cutoffDate=new Date(parts.date+"T12:00:00Z");cutoffDate.setUTCDate(cutoffDate.getUTCDate()-30);
  const minDate=cutoffDate.toISOString().slice(0,10);
  Object.keys(config.days).forEach((date)=>{if(date<minDate)delete config.days[date];});
  const cutoffWeek=agendaWeekStart(minDate);
  Object.keys(config.weeks).forEach((week)=>{if(week<cutoffWeek)delete config.weeks[week];});
  if(type==="lunch"){
    const target=String(p.member||name);
    const value=String(p.time||"");
    if(!AGENDA_MEMBERS.includes(target))return response({error:"Membro inválido para o almoço."},400);
    if(target!==name&&name!=="Ricardo")return response({error:"Cada pessoa pode alterar somente o próprio almoço. Ricardo pode editar todos."},403);
    if(value!==""&&value!=="12"&&value!=="13")return response({error:"Horário de almoço inválido."},400);
    const day=config.days[parts.date]||{};
    day.lunch=day.lunch||{};day.lunch[target]=value;config.days[parts.date]=day;
  }else if(type==="training"){
    const slot=String(p.slot||""),owner=String(p.owner||"");
    if(!AGENDA_TRAINING_SLOTS.includes(slot))return response({error:"Horário de treinamento inválido."},400);
    if(owner!==""&&!AGENDA_MEMBERS.includes(owner))return response({error:"Responsável inválido."},400);
    const day=config.days[parts.date]||{};
    day.training=day.training||{};day.training[slot]=owner;config.days[parts.date]=day;
  }else if(type==="aulao"){
    const owner=String(p.owner||"");
    if(owner!==""&&!AGENDA_MEMBERS.includes(owner))return response({error:"Responsável inválido."},400);
    config.weeks[weekStart]=owner;
  }else return response({error:"Tipo de configuração inválido."},400);
  await setState(AGENDA_CONFIG_KEY,config);
  return response({ok:true,agenda:await agendaView(name)});
}
async function agendaReconcileRoute(req:Request,name:string){
  const p:any=await readBody(req),actualStatus=String(p.status||""),actualReason=String(p.reason||"");
  if(!["online","busy","away","offline"].includes(actualStatus))return response({error:"Status atual inválido."},400);
  const config:any=await stateValue(AGENDA_CONFIG_KEY,{days:{},weeks:{}});
  const runtime:any=await stateValue(AGENDA_RUNTIME_KEY,{});
  const now=Date.now(),parts=saoPauloParts(),event=agendaCurrentEvent(name,config);
  let state:any=runtime[name]||null;
  const initialState=state?JSON.stringify(state):"";
  const noAction=async()=>{
    const nextState=state?JSON.stringify(state):"";
    if(nextState!==initialState||(!state&&!!runtime[name])){
      if(state)runtime[name]=state;else delete runtime[name];
      await setState(AGENDA_RUNTIME_KEY,runtime);
    }
    return response({action:null,failure:state?.lastFailure||null});
  };
  const recordFailure=async(status:string,reason:string,eventKey:string,kind:string,error:string)=>{
    if(!state){
      state={date:parts.date,activeKey:eventKey,kind:kind==="end"?"end":"pause",restoreStatus:"online",restoreReason:"",appliedStatus:"",appliedReason:"",overrideKey:"",pending:false};
    }
    const previous=state.lastFailure;
    state.date=parts.date;
    state.activeKey=eventKey;
    if(kind==="end")state.kind="end";
    else if(kind!=="restore")state.kind="pause";
    state.pending=false;state.pendingAction="";state.pendingAt=0;
    state.lastFailure={
      eventKey,kind,status,reason,
      at:previous&&previous.eventKey===eventKey?previous.at:new Date(now).toISOString(),
      lastAttemptAt:new Date(now).toISOString(),
      attempts:previous&&previous.eventKey===eventKey?Number(previous.attempts||1)+1:1,
      error:String(error||"Não foi possível confirmar a alteração no Sale Smartly.").replace(/\s+/g," ").slice(0,220)
    };
    runtime[name]=state;
    await setState(AGENDA_RUNTIME_KEY,runtime);
    return response({action:null,failure:state.lastFailure});
  };
  const issue=async(status:string,reason:string,eventKey:string,kind:string)=>{
    if(!state)state={date:parts.date,activeKey:eventKey,kind:kind,restoreStatus:kind==="restore"?"online":actualStatus,restoreReason:"",appliedStatus:"",appliedReason:"",overrideKey:"",pending:false};
    state.date=parts.date;state.activeKey=eventKey;
    if(kind!=="restore")state.kind=kind;
    state.pending=true;
    state.pendingAction=status==="online"?"restore":kind;
    state.pendingStatus=status;state.pendingReason=reason;state.pendingAt=now;
    runtime[name]=state;await setState(AGENDA_RUNTIME_KEY,runtime);
    return response({action:{status,reason,eventKey},failure:state.lastFailure||null});
  };

  if(state&&state.date!==parts.date&&state.kind!=="pause"){
    delete runtime[name];state=null;await setState(AGENDA_RUNTIME_KEY,runtime);
  }

  if(event&&event.kind==="end"){
    if(state&&state.overrideKey===event.key)return noAction();
    if(state&&state.pending&&now-Number(state.pendingAt||0)<20000)return response({action:null,failure:state.lastFailure||null});
    if(actualStatus==="offline")return recordFailure("away",event.reason,event.key,"end","A sessão do Sale Smartly não está disponível. A mudança para Ausente não foi confirmada.");
    if(actualStatus==="away"&&actualReason===event.reason){
      state={date:parts.date,activeKey:event.key,kind:"end",restoreStatus:"",restoreReason:"",appliedStatus:"away",appliedReason:event.reason,overrideKey:"",pending:false};
      delete state.lastFailure;
      return noAction();
    }
    if(!state||state.kind!=="end")state={date:parts.date,activeKey:event.key,kind:"end",restoreStatus:"",restoreReason:"",appliedStatus:"away",appliedReason:event.reason,overrideKey:"",pending:false};
    return issue("away",event.reason,event.key,"end");
  }

  if(event&&event.kind==="pause"){
    if(state&&state.kind==="end"){delete runtime[name];state=null;}
    if(state&&state.overrideKey===event.key){
      if(actualStatus==="busy"&&actualReason===event.reason){
        state.overrideKey="";state.appliedStatus="busy";state.appliedReason=event.reason;delete state.lastFailure;
        return noAction();
      }
      if(actualStatus==="offline")return recordFailure("busy",event.reason,event.key,"pause","A sessão do Sale Smartly não está disponível ou o status da fila ainda não foi carregado.");
      return noAction();
    }
    if(state&&state.pending&&now-Number(state.pendingAt||0)<20000)return response({action:null,failure:state.lastFailure||null});
    if(actualStatus==="offline")return recordFailure("busy",event.reason,event.key,"pause","A sessão do Sale Smartly não está disponível ou o status da fila ainda não foi carregado.");
    if(!state||state.kind!=="pause"){
      if(actualStatus==="away"||(actualStatus==="busy"&&actualReason!==event.reason)){
        state={date:parts.date,activeKey:event.key,kind:"pause",restoreStatus:"online",restoreReason:"",appliedStatus:"",appliedReason:"",overrideKey:event.key,pending:false};
        delete state.lastFailure;
        return noAction();
      }
      state={date:parts.date,activeKey:event.key,kind:"pause",restoreStatus:"online",restoreReason:"",appliedStatus:"busy",appliedReason:event.reason,overrideKey:"",pending:false};
    }else{
      state.activeKey=event.key;
    }
    if(actualStatus==="busy"&&actualReason===event.reason){
      state.pending=false;state.pendingAction="";state.pendingAt=0;state.appliedStatus="busy";state.appliedReason=event.reason;
      delete state.lastFailure;
      return noAction();
    }
    if(actualStatus!=="online"&&actualStatus!==String(state.appliedStatus||"busy")){
      state.overrideKey=event.key;state.pending=false;state.pendingAction="";state.pendingAt=0;
      delete state.lastFailure;
      return noAction();
    }
    return issue("busy",event.reason,event.key,"pause");
  }

  if(!state)return response({action:null,failure:null});
  if(state.kind==="end"){
    delete runtime[name];await setState(AGENDA_RUNTIME_KEY,runtime);return response({action:null,failure:null});
  }
  if(state.overrideKey===state.activeKey){
    if(actualStatus===String(state.appliedStatus||"")&&actualReason===String(state.appliedReason||"")){
      state.overrideKey="";
    }else{
      delete runtime[name];await setState(AGENDA_RUNTIME_KEY,runtime);return response({action:null,failure:null});
    }
  }
  if(state.pending&&now-Number(state.pendingAt||0)<20000)return response({action:null,failure:state.lastFailure||null});
  if(actualStatus==="offline")return recordFailure("online","",state.activeKey,"restore","A sessão do Sale Smartly não está disponível. Não foi possível restaurar a fila para Online.");
  if(actualStatus===String(state.appliedStatus||"busy")&&actualReason===String(state.appliedReason||"")){
    return issue(String(state.restoreStatus||"online"),String(state.restoreReason||""),state.activeKey,"restore");
  }
  delete runtime[name];await setState(AGENDA_RUNTIME_KEY,runtime);
  return response({action:null,failure:null});
}
async function agendaReconcileFailRoute(req:Request,name:string){
  const p:any=await readBody(req),runtime:any=await stateValue(AGENDA_RUNTIME_KEY,{});
  const state=runtime[name],eventKey=String(p.eventKey||"");
  if(state&&state.activeKey===eventKey){
    const previous=state.lastFailure;
    state.pending=false;state.pendingAction="";state.pendingAt=0;
    state.lastFailure={
      eventKey,kind:String(p.kind||state.kind||"agenda"),
      status:String(p.status||state.pendingStatus||""),
      reason:String(p.reason||state.pendingReason||""),
      at:previous&&previous.eventKey===eventKey?previous.at:new Date().toISOString(),
      lastAttemptAt:new Date().toISOString(),
      attempts:previous&&previous.eventKey===eventKey?Number(previous.attempts||1)+1:1,
      error:String(p.error||"Não foi possível confirmar a alteração no Sale Smartly.").replace(/\s+/g," ").slice(0,220)
    };
    runtime[name]=state;
    await setState(AGENDA_RUNTIME_KEY,runtime);
  }
  return response({ok:true,failure:state?.lastFailure||null});
}
async function agendaFailuresRoute(req:Request,name:string){
  if(req.method!=="GET")return response({error:"Método não permitido."},405);
  const runtime:any=await stateValue(AGENDA_RUNTIME_KEY,{});
  const failures:Record<string,unknown>={};
  for(const who of AGENDA_MEMBERS){
    const failure=runtime&&runtime[who]&&runtime[who].lastFailure;
    if(failure){
      failures[who]={
        eventKey:String(failure.eventKey||""),
        kind:String(failure.kind||"agenda"),
        status:String(failure.status||""),
        reason:String(failure.reason||""),
        at:String(failure.at||""),
        lastAttemptAt:String(failure.lastAttemptAt||failure.at||""),
        attempts:Number(failure.attempts||1),
        error:String(failure.error||"Falha na automação da agenda.")
      };
    }
  }
  return response({failures});
}

async function profileMap() {
  const {data,error}=await db.from("upstatus_profiles").select("user_name,avatar_url").in("user_name",["Ricardo","Lohan","Guilherme"]);
  if(error)throw error;
  const out:Record<string,string>={};
  for(const x of data||[])if(x.avatar_url&&["Ricardo","Lohan","Guilherme"].includes(String(x.user_name)))out[x.user_name]=x.avatar_url;
  return out;
}
function decodeDataUrl(raw:string) {
  const value=String(raw||"");
  const comma=value.indexOf(",");
  if(!value.toLowerCase().startsWith("data:")||comma<0)throw new Error("Arquivo inválido.");
  const head=value.slice(5,comma);
  const semi=head.indexOf(";");
  const mime=(semi>=0?head.slice(0,semi):head).toLowerCase().trim();
  const meta=head.slice(Math.max(0,semi));
  if(!/;base64/i.test(meta))throw new Error("Arquivo inválido.");
  const bin=atob(value.slice(comma+1).replace(/\s/g,""));
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return {mime,bytes};
}
function sniffMime(bytes:Uint8Array,declared:string) {
  if(bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return "image/jpeg";
  if(bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47&&bytes[4]===0x0d&&bytes[5]===0x0a&&bytes[6]===0x1a&&bytes[7]===0x0a)return "image/png";
  if(bytes.length>=6&&bytes[0]===0x47&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x38)return "image/gif";
  if(bytes.length>=12&&bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x46&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50)return "image/webp";
  if(bytes.length>=4&&bytes[0]===0x1a&&bytes[1]===0x45&&bytes[2]===0xdf&&bytes[3]===0xa3)return declared.startsWith("audio/")?"audio/webm":"video/webm";
  if(bytes.length>=4&&bytes[0]===0x4f&&bytes[1]===0x67&&bytes[2]===0x67&&bytes[3]===0x53)return "audio/ogg";
  if(bytes.length>=3&&bytes[0]===0x49&&bytes[1]===0x44&&bytes[2]===0x33)return "audio/mpeg";
  if(bytes.length>=12&&bytes[4]===0x66&&bytes[5]===0x74&&bytes[6]===0x79&&bytes[7]===0x70)return declared==="video/mp4"?"video/mp4":declared.startsWith("audio/")?"audio/mp4":"image/jpeg";
  if(bytes.length>=12&&bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x46&&bytes[8]===0x57&&bytes[9]===0x41&&bytes[10]===0x56&&bytes[11]===0x45)return "audio/wav";
  return declared;
}
function ext(mime:string) {
  return ({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif","application/pdf":"pdf","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","application/vnd.ms-excel":"xls","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx","text/csv":"csv","application/vnd.ms-powerpoint":"ppt","application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx","text/plain":"txt","text/rtf":"rtf","application/rtf":"rtf","video/mp4":"mp4","video/webm":"webm","audio/webm":"webm","audio/ogg":"ogg","audio/mp4":"m4a","audio/mpeg":"mp3","audio/wav":"wav","audio/x-wav":"wav","audio/x-m4a":"m4a" } as Record<string,string>)[mime]||"";
}
async function uploadFile(bucket:string,dataUrl:string,max:number,allowed:Set<string>) {
  const d=decodeDataUrl(dataUrl);
  const mime=sniffMime(d.bytes,d.mime);
  if(!allowed.has(mime))throw new Error("Tipo de arquivo não suportado.");
  if(d.bytes.length>max)throw new Error("Arquivo acima do limite permitido.");
  const e=ext(mime);if(!e)throw new Error("Tipo de arquivo não suportado.");
  const path=Date.now()+"-"+randomBytes(6).toString("hex")+"."+e;
  const body=d.bytes.buffer.slice(d.bytes.byteOffset,d.bytes.byteOffset+d.bytes.byteLength);
  const {error}=await db.storage.from(bucket).upload(path,body,{contentType:mime,cacheControl:"31536000",upsert:false});
  if(error)throw error;
  return {url:db.storage.from(bucket).getPublicUrl(path).data.publicUrl,mime};
}
async function chatRoute(req:Request,name:string,sessionStartedAt=0){
  if(req.method==="GET"){
    const url=new URL(req.url);
    const fast=url.searchParams.get("fast")==="1";
    const sinceRaw=url.searchParams.get("since")||"";
    const since=sinceRaw?new Date(sinceRaw):null;
    if(fast){
      const effectiveSince=since&&!Number.isNaN(since.getTime())?new Date(since.getTime()-2000).toISOString():"";
      const cutoffTyping=new Date(Date.now()-4500).toISOString();
      const cutoff=new Date(Date.now()-48*60*60*1000).toISOString();
      const [messages,profileRes,typingRes,readRes]=await Promise.all([
        chatRows(name,effectiveSince,sessionStartedAt),
        db.from("upstatus_profiles").select("user_name,avatar_url").in("user_name",["Ricardo","Lohan","Guilherme"]),
        db.from("upstatus_typing").select("user_name").in("user_name",["Ricardo","Lohan","Guilherme"]).gt("last_seen_at",cutoffTyping).neq("user_name",name),

        db.from("chat_reads").select("last_read_at").eq("user_name",name).maybeSingle()
      ]);
      const lastReadAt=(readRes.data as any)?.last_read_at||cutoff;
      const unreadQuery=db.from("messages").select("id",{count:"exact",head:true})
        .gte("created_at",cutoff).gt("created_at",lastReadAt)
        .in("user_name",["Ricardo","Lohan","Guilherme"]).neq("user_name",name).neq("type","system");
      const {count:unreadCount,error:unreadError}=await unreadQuery;
      if(unreadError)throw unreadError;
      const profileMap:Record<string,string>={};
      for(const p of profileRes.data||[])if(p.avatar_url)profileMap[p.user_name]=p.avatar_url;
      return response({messages,unreadCount:unreadCount||0,profiles:profileMap,typing:(typingRes.data||[]).map((x:any)=>x.user_name)});
    }
    const cutoffTyping=new Date(Date.now()-4500).toISOString();
    const [messages,readRes,profileRes,typingRes]=await Promise.all([
      chatRows(name,undefined,sessionStartedAt),
      db.from("chat_reads").select("user_name,last_read_at,messages").in("user_name",["Ricardo","Lohan","Guilherme"]),
      db.from("upstatus_profiles").select("user_name,avatar_url").in("user_name",["Ricardo","Lohan","Guilherme"]),
      db.from("upstatus_typing").select("user_name").in("user_name",["Ricardo","Lohan","Guilherme"]).gt("last_seen_at",cutoffTyping).neq("user_name",name),

    ]);
    const read=readRes.data;
    const readBy:Record<string,string[]>={};
    for(const row of read||[]){
      const map=row.messages&&typeof row.messages==="object"?row.messages:{};
      for(const [id,names] of Object.entries(map))for(const n of Array.isArray(names)?names as string[]:[]){
        if(!readBy[id])readBy[id]=[];
        if(!readBy[id].includes(n))readBy[id].push(n);
      }
    }
    for(const m of messages)m.readBy=readBy[m.id]||[];
    const me=(read||[]).find((x:any)=>x.user_name===name);
    const lastRead=me?.last_read_at?Date.parse(me.last_read_at):0;
    const unreadCount=messages.filter((m:any)=>m.type!=="system"&&m.user!==name&&Date.parse(m.createdAt)>lastRead).length;
    const profileMap:Record<string,string>={};
    for(const p of profileRes.data||[])if(p.avatar_url)profileMap[p.user_name]=p.avatar_url;
    return response({messages,unreadCount,profiles:profileMap,typing:(typingRes.data||[]).map((x:any)=>x.user_name)});
  }
  const p:any=await readBody(req);
  const message=String(p.message||"").trim();
  const imageUrl=String(p.imageUrl||"").trim();
  const fileName=String(p.fileName||"").trim().slice(0,255);
  const type=p.type==="document"?"document":p.type==="video"?"video":p.type==="audio"?"audio":imageUrl?"image":"text";
  if(!message&&!imageUrl)return response({error:"Digite uma mensagem ou envie um arquivo."},400);
  if(message.length>1000)return response({error:"A mensagem deve ter no máximo 1000 caracteres."},400);
  let replyTo:any=null;
  if(p.replyTo?.id){
    const rows=await chatRows(name,undefined,sessionStartedAt);
    const hit=rows.find((x:any)=>x.id===String(p.replyTo.id));
    if(hit)replyTo={id:hit.id,user:hit.user,message:hit.message,type:hit.type,imageUrl:hit.imageUrl};
  }
  const id=randomBytes(8).toString("hex");
  const createdAt=new Date().toISOString();
  const mentionList=await mentions(message);
  const {error}=await db.from("messages").insert({
    id,user_name:name,message,type,system_type:"",
    created_at:createdAt,image_url:imageUrl,file_name:type==="document"&&fileName?fileName:null,mentions:mentionList,reply_to:replyTo,reactions:{}
  });
  if(error)throw error;
  return response({ok:true,message:{id,user:name,user_name:name,message,type,systemType:"",system_type:"",createdAt,imageUrl,image_url:imageUrl,fileName:type==="document"?fileName:"",file_name:type==="document"?fileName:"",mentions:mentionList,replyTo,reactions:{},readBy:[]}});
}
async function readRoute(req:Request,name:string){
  const p:any=await readBody(req);
  const ids=Array.isArray(p.messageIds)?p.messageIds.map(String).filter(Boolean).slice(0,1000):[];
  const {data:current}=await db.from("chat_reads").select("messages").eq("user_name",name).maybeSingle();
  const map=current?.messages&&typeof current.messages==="object"?{...current.messages}:{};
  if(ids.length){
    const {data:valid}=await db.from("messages").select("id,user_name").in("id",ids);
    const validIds=new Set((valid||[]).filter((x:any)=>x.user_name!==name).map((x:any)=>String(x.id)));
    for(const id of ids)if(validIds.has(id)){
      const list=Array.isArray(map[id])?[...map[id]]:[];
      if(!list.includes(name))list.push(name);
      map[id]=list;
    }
  }
  const {error}=await db.from("chat_reads").upsert({user_name:name,last_read_at:new Date().toISOString(),messages:map},{onConflict:"user_name"});
  if(error)throw error;
  return response({ok:true});
}
async function typingRoute(req:Request,name:string){
  if(req.method==="GET"){
    const cutoff=new Date(Date.now()-4500).toISOString();
    const {data}=await db.from("upstatus_typing").select("user_name").in("user_name",["Ricardo","Lohan","Guilherme"]).gt("last_seen_at",cutoff).neq("user_name",name);
    return response({typing:(data||[]).map((x:any)=>x.user_name)});
  }
  const p:any=await readBody(req);
  if(p.typing===true)await db.from("upstatus_typing").upsert({user_name:name,last_seen_at:new Date().toISOString()},{onConflict:"user_name"});
  else await db.from("upstatus_typing").delete().eq("user_name",name);
  return response({ok:true});
}
async function reactionRoute(req:Request,name:string){
  const p:any=await readBody(req),id=String(p.messageId||""),emoji=String(p.emoji||"");
  const allowed=new Set(["😂","❤️","👍","😡","😮","😢","👏","🔥","🤣","😍"]);
  if(!id||!allowed.has(emoji))return response({error:"Reação inválida."},400);
  const {data}=await db.from("messages").select("id,user_name,type,reactions").eq("id",id).maybeSingle();
  if(!data||data.type==="system")return response({error:"Mensagem não encontrada."},404);
  const reactions:any=data.reactions&&typeof data.reactions==="object"?{...data.reactions}:{};
  const list:Array<string>=Array.isArray(reactions[emoji])?[...reactions[emoji]]:[];
  const i=list.indexOf(name);if(i>=0)list.splice(i,1);else list.push(name);
  if(list.length)reactions[emoji]=list;else delete reactions[emoji];
  const {error}=await db.from("messages").update({reactions}).eq("id",id);
  if(error)throw error;
  return response({ok:true,reactions});
}
async function editRoute(req:Request,name:string,id:string){
  const cleanId=String(id||"").trim();
  if(!cleanId)return response({error:"Mensagem inválida."},400);
  const p:any=await readBody(req),message=String(p.message||"").trim();
  if(!message)return response({error:"A mensagem não pode ficar vazia."},400);
  if(message.length>1000)return response({error:"A mensagem deve ter no máximo 1000 caracteres."},400);
  const {data}=await db.from("messages").select("id,user_name,message,type").eq("id",cleanId).maybeSingle();
  if(!data)return response({error:"Mensagem não encontrada."},404);
  if(data.user_name!==name)return response({error:"Você só pode editar suas próprias mensagens."},403);
  if(data.type!=="text")return response({error:"Somente mensagens de texto podem ser editadas."},400);
  const editedAt=new Date().toISOString();
  const {error}=await db.from("messages").update({message,edited_at:editedAt}).eq("id",cleanId);
  if(error)throw error;
  return response({ok:true,message:{id:cleanId,user:name,message,editedAt}});
}

async function deleteRoute(name:string,id:string){
  const {data}=await db.from("messages").select("id,user_name").eq("id",id).maybeSingle();
  if(!data)return response({error:"Mensagem não encontrada."},404);
  const isAdmin=await admin(name);
  if(data.user_name!==name&&!isAdmin)return response({error:"Você só pode excluir suas próprias mensagens."},403);
  const {error}=await db.from("messages").delete().eq("id",id);if(error)throw error;
  return response({ok:true,id,deletedByAdmin:data.user_name!==name});
}

async function profileRoute(req:Request,name:string) {
  if(req.method==="GET") return response({profiles:await profileMap()});
  const p:any=await readBody(req);
  let avatarUrl="";
  if(typeof p.avatarUrl==="string"){
    try{
      const url=new URL(p.avatarUrl);
      const prefix=PROJECT_URL+"/storage/v1/object/public/profile-images/";
      const objectKey=decodeURIComponent(url.pathname.slice("/storage/v1/object/public/profile-images/".length));
      if(url.origin!==new URL(PROJECT_URL).origin||!url.href.startsWith(prefix)||!/^\d{13}-[0-9a-f]{12}\.(png|jpg|webp|gif)$/i.test(objectKey)||url.search||url.hash){
        return response({error:"Endereço da foto inválido."},400);
      }
      avatarUrl=url.href;
    }catch{return response({error:"Endereço da foto inválido."},400);}
  }else{
    const saved=await uploadFile("profile-images",String(p.dataUrl||""),2*1024*1024,new Set(["image/png","image/jpeg","image/webp","image/gif"]));
    avatarUrl=saved.url;
  }
  const {error}=await db.from("upstatus_profiles").upsert({user_name:name,avatar_url:avatarUrl,updated_at:new Date().toISOString()},{onConflict:"user_name"});
  if(error)throw error;
  return response({ok:true,avatarUrl});
}
async function profileUploadUrlRoute(req:Request) {
  const p:any=await readBody(req);
  const mime=String(p.mime||"").toLowerCase();
  const size=Number(p.size);
  const allowed=new Set(["image/png","image/jpeg","image/webp","image/gif"]);
  if(!allowed.has(mime))return response({error:"Tipo de arquivo não suportado."},400);
  if(!Number.isSafeInteger(size)||size<=0)return response({error:"Tamanho de arquivo inválido."},400);
  if(size>20*1024*1024)return response({error:"A foto deve ter no máximo 20 MB."},413);
  const extension=ext(mime);
  if(!extension)return response({error:"Tipo de arquivo não suportado."},400);
  const bucket="profile-images";
  const path=Date.now()+"-"+randomBytes(6).toString("hex")+"."+extension;
  const {data,error}=await db.storage.from(bucket).createSignedUploadUrl(path);
  if(error)throw error;
  const uploadUrl=new URL(data.signedUrl,PROJECT_URL).toString();
  const publicUrl=db.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  return response({ok:true,uploadUrl,signedUrl:uploadUrl,token:data.token,publicUrl,path,bucket,mime});
}
async function mediaRoute(req:Request,kind:"image"|"audio"|"document") {
  const p:any=await readBody(req);
  const max=kind==="audio"?5*1024*1024:kind==="document"?10*1024*1024:25*1024*1024;
  const allowed=kind==="audio"?new Set(["audio/webm","audio/ogg","audio/mp4","audio/mpeg","audio/wav","audio/x-wav","audio/x-m4a"]):kind==="document"?new Set(["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","text/csv","application/vnd.ms-powerpoint","application/vnd.openxmlformats-officedocument.presentationml.presentation","text/plain","text/rtf","application/rtf"]):new Set(["image/png","image/jpeg","image/webp","image/gif","video/mp4","video/webm"]);
  const saved=await uploadFile("chat-images",String(p.dataUrl||""),max,allowed);
  return response({ok:true,imageUrl:saved.url,type:saved.mime.startsWith("video/")?"video":kind});
}

async function chatUploadUrlRoute(req:Request) {
  const p:any=await readBody(req);
  const mime=String(p.mime||"").toLowerCase();
  const size=Number(p.size);
  const allowed=new Set(["image/png","image/jpeg","image/webp","image/gif","video/mp4","video/webm"]);
  if(!allowed.has(mime))return response({error:"Tipo de arquivo não suportado."},400);
  if(!Number.isSafeInteger(size)||size<=0)return response({error:"Tamanho de arquivo inválido."},400);
  if(size>20*1024*1024)return response({error:"O arquivo deve ter no máximo 20 MB."},413);
  const extension=ext(mime);
  if(!extension)return response({error:"Tipo de arquivo não suportado."},400);
  const bucket="chat-images";
  const path=Date.now()+"-"+randomBytes(6).toString("hex")+"."+extension;
  const {data,error}=await db.storage.from(bucket).createSignedUploadUrl(path);
  if(error)throw error;
  const uploadUrl=new URL(data.signedUrl,PROJECT_URL).toString();
  const publicUrl=db.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  return response({ok:true,uploadUrl,signedUrl:uploadUrl,token:data.token,publicUrl,path,bucket,mime});
}

async function remoteRoute(req:Request,name:string) {
  const state:any=await stateValue("remote-status",{commands:{},results:{}});
  state.commands=state.commands||{};state.results=state.results||{};
  const path=new URL(req.url).pathname;
  if(req.method==="GET") {
    if(path.endsWith("/result")) {
      if(!(await admin(name)))return response({error:"Somente administradores podem consultar resultados."},403);
      const id=new URL(req.url).searchParams.get("id")||"";
      const result=state.results[id];
      if(!result)return response({error:"Resultado ainda não disponível."},404);
      return response({ready:true,result});
    }
    return response({pending:!!state.commands[name],command:state.commands[name]||null});
  }
  if(path.endsWith("/result")) {
    const p:any=await readBody(req),cmd=state.commands[name],id=String(p.commandId||"");
    if(!cmd||cmd.id!==id)return response({error:"Comando não encontrado ou já processado."},404);
    state.results[id]={commandId:id,sender:cmd.sender,target:name,status:cmd.status,reason:cmd.reason||"",ok:p.ok===true,error:p.ok===true?"":String(p.error||"Falha ao executar o comando."),createdAt:new Date().toISOString()};
    delete state.commands[name];await setState("remote-status",state);return response({ok:true});
  }
  if(!(await admin(name)))return response({error:"Somente administradores podem controlar a fila de outro usuário."},403);
  const p:any=await readBody(req),target=String(p.target||""),status=String(p.status||""),reason=String(p.reason||"");
  if(!(await members()).some((x:any)=>x.name===target)||target===name)return response({error:"Usuário alvo inválido."},400);
  const presenceQ=await db.from("users").select("client_seen_at").eq("name",target).maybeSingle();
  if(presenceQ.error)throw presenceQ.error;
  const seenAt=presenceQ.data?.client_seen_at?Date.parse(presenceQ.data.client_seen_at):0;
  if(!seenAt||Date.now()-seenAt<0||Date.now()-seenAt>=PRESENCE_TTL_MS)return response({error:"Usuário inativo: computador desligado ou Sale Smartly fechado."},409);
  if(!["online","busy","away"].includes(status))return response({error:"Status inválido."},400);
  if(status!=="online"&&!reason)return response({error:"Informe um motivo."},400);
  const id=randomBytes(10).toString("hex");
  state.commands[target]={id,sender:name,target,status,reason:status==="online"?"":reason,createdAt:new Date().toISOString()};
  await setState("remote-status",state);
  return response({ok:true,commandId:id,command:state.commands[target]});
}

const ARCADE_ALLOWED_PLAYERS = ["Ricardo","Lohan","Guilherme"];
const ARCADE_GAME_LIMITS:Record<string,{min:number,max:number}> = {
  tictactoe:{min:2,max:2},hangman:{min:2,max:3},stop:{min:2,max:3},draw:{min:2,max:3},cards:{min:2,max:3}
};
const ARCADE_WORDS=["ABACAXI","AVIÃO","BICICLETA","BORBOLETA","CACHORRO","CAMISETA","CASCATA","CHOCOLATE","ELEFANTE","ESCOLA","ESTRELA","FUTEBOL","GELADEIRA","GIRASSOL","JANELA","LARANJA","MARTELO","MONTANHA","PIPOCA","TARTARUGA","TECLADO","TESOURA","TRAVESSEIRO","VENTILADOR","XÍCARA"];
const ARCADE_STOP_LETTERS="ABCDEFGHLMNPRSTV";
function arcadePick<T>(items:T[]):T{return items[Math.floor(Math.random()*items.length)];}
function arcadeNormalizeWord(value:string){return String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"");}
function arcadeRoomVisible(room:any,name:string){
  const players=Array.isArray(room.players)?room.players:[];
  const invited=Array.isArray(room.invited_players)?room.invited_players:[];
  return room.visibility==="public"||room.created_by===name||players.includes(name)||invited.includes(name);
}
function arcadeShuffle<T>(items:T[]):T[]{const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function arcadeCreateDeck(){
  const colors=["red","blue","green","yellow"],deck:any[]=[];
  colors.forEach(color=>{
    deck.push({color,value:"0",label:"0"});
    for(let n=1;n<=9;n++){deck.push({color,value:String(n),label:String(n)});deck.push({color,value:String(n),label:String(n)});}
    ["skip","reverse","draw2"].forEach(type=>{for(let i=0;i<2;i++)deck.push({color,value:type,label:type==="skip"?"PULAR":type==="reverse"?"INVERTER":" +2"});});
  });
  for(let i=0;i<4;i++){deck.push({color:"wild",value:"wild",label:"COR"});deck.push({color:"wild",value:"draw4",label:"+4"});}
  return arcadeShuffle(deck);
}
function arcadeDrawOne(state:any){
  if(!Array.isArray(state.deck))state.deck=[];
  if(!state.deck.length&&Array.isArray(state.discard)&&state.discard.length>1){
    const top=state.discard.pop();state.deck=arcadeShuffle(state.discard);state.discard=[top];
  }
  return state.deck.pop()||null;
}
function arcadeInitialState(game:string,players:string[]){
  if(game==="tictactoe")return {board:Array(9).fill(null),turn:0,winner:null,moves:0};
  if(game==="hangman"){
    const word=arcadeNormalizeWord(arcadePick(ARCADE_WORDS));
    return {word,wordLength:word.length,guessed:[],mistakes:0,maxMistakes:6,mask:word.split("").map(()=>"_"),winner:null};
  }
  if(game==="stop"){
    return {letter:arcadePick(ARCADE_STOP_LETTERS.split("")),answers:{},submitted:[],winner:null};
  }
  if(game==="draw"){
    const word=arcadeNormalizeWord(arcadePick(ARCADE_WORDS));
    return {word,wordLength:word.length,drawer:players[0],strokes:[],guesses:[],winner:null};
  }
  if(game==="cards"){
    const deck=arcadeCreateDeck(),hands:Record<string,any[]>={};
    players.forEach(name=>{hands[name]=[];for(let i=0;i<7;i++){const card=arcadeDrawOne({deck:deck,discard:[]});if(card)hands[name].push(card);}});
    const first=arcadeDrawOne({deck:deck,discard:[]});
    if(first&&first.color==="wild")first.color="red";
    return {deck,discard:first?[first]:[],hands,topCard:first,activeColor:first?.color||"red",turn:0,direction:1,winner:null,awaitingColor:false,handCounts:Object.fromEntries(players.map(name=>[name,hands[name].length]))};
  }
  return {};
}
function arcadePublicRoom(room:any,name:string){
  const copy=JSON.parse(JSON.stringify(room)),state=copy.state||{},players=copy.players||[];
  state.turnPlayer=players[Number(state.turn)||0]||null;
  if(copy.game==="hangman"){
    const guessed=Array.isArray(state.guessed)?state.guessed:[];
    state.mask=String(state.word||"").split("").map((letter:string)=>guessed.includes(letter)?letter:letter===" "?" ":"_");
    if(!state.winner)delete state.word;
  }
  if(copy.game==="draw"&&state.drawer!==name&&!state.winner)delete state.word;
  if(copy.game==="cards"){
    const hands=state.hands||{};
    state.hand=Array.isArray(hands[name])?hands[name]:[];
    state.handCounts={};
    players.forEach((player:string)=>{state.handCounts[player]=(hands[player]||[]).length;});
    delete state.hands;delete state.deck;delete state.discard;
  }
  copy.state=state;
  return copy;
}
async function arcadeBroadcast(topic:string,payload:Record<string,unknown>){
  const channel=db.channel(topic);
  try{
    const subscribed=await new Promise<boolean>(resolve=>{
      const timer=setTimeout(()=>resolve(false),2500);
      channel.subscribe((status:string)=>{
        if(status==="SUBSCRIBED"){clearTimeout(timer);resolve(true);}
        else if(status==="CHANNEL_ERROR"||status==="TIMED_OUT"||status==="CLOSED"){clearTimeout(timer);resolve(false);}
      });
    });
    if(subscribed)await channel.send({type:"broadcast",event:"room_changed",payload});
  }catch(error){console.error("UpStatus Arcade broadcast failed",error);}
  finally{try{await db.removeChannel(channel);}catch{}}
}
async function arcadePublishRoom(id:string){
  await Promise.all([
    arcadeBroadcast("upstatus-arcade-room:"+id,{changed:true}),
    arcadeBroadcast("upstatus-arcade-lobby",{changed:true})
  ]);
}
async function arcadeUpdateRoom(room:any,patch:Record<string,unknown>){
  const updated=await db.from("upstatus_arcade_rooms").update({...patch,updated_at:new Date().toISOString()})
    .eq("id",room.id).eq("updated_at",room.updated_at).select("*").maybeSingle();
  if(updated.error)throw updated.error;
  return updated.data||null;
}
async function arcadeRoute(req:Request,name:string,path:string){
  const table="upstatus_arcade_rooms";
  if(path==="/api/arcade/rooms"&&req.method==="GET"){
    const {data,error}=await db.from(table).select("*").in("status",["waiting","playing"]).order("updated_at",{ascending:false}).limit(100);
    if(error)throw error;
    return response({rooms:(data||[]).filter((room:any)=>arcadeRoomVisible(room,name)).map((room:any)=>arcadePublicRoom(room,name))});
  }
  if(path==="/api/arcade/rooms"&&req.method==="POST"){
    const body:any=await readBody(req),visibility=String(body.visibility||""),game=String(body.game||"tictactoe");
    const limits=ARCADE_GAME_LIMITS[game];
    if(!limits)return response({error:"Jogo inválido."},400);
    if(!["public","private"].includes(visibility))return response({error:"Tipo de sala inválido."},400);
    const invitees=Array.from(new Set((Array.isArray(body.invitees)?body.invitees:[body.invitee]).map((v:any)=>String(v||"")).filter((v:string)=>ARCADE_ALLOWED_PLAYERS.includes(v)&&v!==name))).slice(0,limits.max-1);
    if(visibility==="private"&&!invitees.length)return response({error:"Escolha pelo menos um colega para convidar."},400);
    const {data:existing,error:existingError}=await db.from(table).select("id").eq("created_by",name).in("status",["waiting","playing"]).limit(3);
    if(existingError)throw existingError;
    if((existing||[]).length>=3)return response({error:"Você já tem três salas abertas. Encerre uma antes de criar outra."},409);
    const state=arcadeInitialState(game,[name]);
    const {data,error}=await db.from(table).insert({
      game,visibility,status:"waiting",created_by:name,players:[name],invited_players:visibility==="private"?invitees:[],
      min_players:limits.min,max_players:limits.max,state
    }).select("*").single();
    if(error)throw error;
    await arcadePublishRoom(String(data.id));
    return response({room:arcadePublicRoom(data,name)},201);
  }
  const match=path.match(/^\/api\/arcade\/rooms\/([0-9a-f-]{36})(?:\/(join|decline|move|leave))?$/i);
  if(!match)return response({error:"Rota Arcade não encontrada."},404);
  const id=match[1],action=match[2]||"";
  const {data:room,error:roomError}=await db.from(table).select("*").eq("id",id).maybeSingle();
  if(roomError)throw roomError;
  if(!room)return response({error:"Essa sala não existe mais."},404);
  if(req.method==="GET"&&!action){
    if(!arcadeRoomVisible(room,name))return response({error:"Você não tem acesso a essa sala."},403);
    return response({room:arcadePublicRoom(room,name)});
  }
  if(req.method!=="POST"||!action)return response({error:"Método não permitido."},405);
  const players=Array.isArray(room.players)?room.players.slice():[];
  const invited=Array.isArray(room.invited_players)?room.invited_players.slice():[];
  const limits=ARCADE_GAME_LIMITS[room.game]||{min:2,max:2};
  const state=room.state&&typeof room.state==="object"?JSON.parse(JSON.stringify(room.state)):{};
  let patch:Record<string,unknown>={};
  if(action==="join"){
    if(players.includes(name))return response({room:arcadePublicRoom(room,name)});
    if(room.status==="finished")return response({error:"Essa sala já foi encerrada."},409);
    if(room.visibility==="private"&&!invited.includes(name))return response({error:"Esse convite não foi enviado para você."},403);
    if(players.length>=limits.max)return response({error:"Essa sala já está cheia."},409);
    players.push(name);
    if(room.status==="waiting"&&players.length>=limits.min){
      patch={players,invited_players:invited.filter((p:string)=>p!==name),status:"playing",state:arcadeInitialState(room.game,players)};
    }else{
      patch={players,invited_players:invited.filter((p:string)=>p!==name)};
      if(room.game==="cards"&&state.hands){state.hands[name]=[];for(let i=0;i<7;i++){const card=arcadeDrawOne(state);if(card)state.hands[name].push(card);}state.handCounts=state.handCounts||{};state.handCounts[name]=state.hands[name].length;patch.state=state;}
    }
  }else if(action==="decline"){
    if(!invited.includes(name))return response({error:"Você não possui convite para essa sala."},403);
    patch={invited_players:invited.filter((p:string)=>p!==name)};
  }else if(action==="leave"){
    if(!players.includes(name)){
      if(room.status==="finished")return response({ok:true,alreadyLeft:true});
      return response({error:"Você não participa dessa sala."},403);
    }
    const remaining=players.filter((p:string)=>p!==name);
    patch={players:remaining,status:"finished",invited_players:invited.filter((p:string)=>p!==name),
      state:{...state,winner:state.winner||(remaining.length?remaining[0]:"draw"),reason:remaining.length?"opponent_left":"player_left"}};
  }else if(action==="move"){
    if(room.status!=="playing")return response({error:"A partida ainda não começou ou já terminou."},409);
    if(!players.includes(name))return response({error:"Você não participa dessa partida."},403);
    const body:any=await readBody(req),kind=String(body.kind||"");
    if(room.game==="tictactoe"){
      const index=Number(body.index),turn=Number(state.turn)||0,board=Array.isArray(state.board)?state.board.slice():Array(9).fill(null);
      if(state.winner)return response({error:"A partida já terminou."},409);
      if(players[turn]!==name)return response({error:"Ainda não é sua vez."},409);
      if(!Number.isInteger(index)||index<0||index>8||board[index]!==null)return response({error:"Essa casa não está disponível."},400);
      board[index]=name;
      const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      const won=lines.some((line:number[])=>line.every((cell:number)=>board[cell]===name)),draw=!won&&!board.includes(null);
      const winner=won?name:draw?"draw":null;
      patch={state:{...state,board,turn:winner?turn:1-turn,winner,moves:(Number(state.moves)||0)+1,lastMoveBy:name},status:winner?"finished":"playing"};
    }else if(room.game==="hangman"){
      if(kind!=="hangman_guess")return response({error:"Ação de Forca inválida."},400);
      const letter=String(body.letter||"").toUpperCase();
      if(!/^[A-Z]$/.test(letter)||state.winner)return response({error:"Letra inválida ou partida encerrada."},400);
      const guessed=Array.isArray(state.guessed)?state.guessed.slice():[];
      if(guessed.includes(letter))return response({error:"Essa letra já foi tentada."},409);
      guessed.push(letter);
      const word=String(state.word||"");
      const mistakes=(Number(state.mistakes)||0)+(word.includes(letter)?0:1);
      const solved=word.split("").every((ch:string)=>!/[A-Z]/.test(ch)||guessed.includes(ch));
      const winner=solved?name:mistakes>=Number(state.maxMistakes||6)?"draw":null;
      const mask=word.split("").map((ch:string)=>guessed.includes(ch)?ch:ch===" "?" ":"_");
      patch={state:{...state,guessed,mistakes,mask,winner,reason:mistakes>=Number(state.maxMistakes||6)?"word_not_found":null},status:winner?"finished":"playing"};
    }else if(room.game==="stop"){
      if(state.winner)return response({error:"A rodada já foi encerrada."},409);
      const answers=state.answers&&typeof state.answers==="object"?{...state.answers}:{};
      const submitted=Array.isArray(state.submitted)?state.submitted.slice():[];
      if(kind!=="stop_submit"&&kind!=="stop_finish")return response({error:"Ação Stop inválida."},400);
      const incoming=body.answers&&typeof body.answers==="object"?body.answers:{};
      const clean:Record<string,string>={};
      ["Nome","Animal","Cidade","Comida","Objeto"].forEach(cat=>{clean[cat]=String(incoming[cat]||"").trim().slice(0,32);});
      answers[name]=clean;if(!submitted.includes(name))submitted.push(name);
      const finished=kind==="stop_finish"||submitted.length>=players.length;
      const scores:Record<string,number>={},answerResults:Record<string,Record<string,{text:string,points:number,valid:boolean,duplicate:boolean}>>={};
      if(finished){
        ["Nome","Animal","Cidade","Comida","Objeto"].forEach((category:string)=>{
          const normalized:Record<string,string>={};
          players.forEach((player:string)=>{const value=String((answers[player]||{})[category]||"").trim();normalized[player]=arcadeNormalizeWord(value);});
          players.forEach((player:string)=>{
            const value=String((answers[player]||{})[category]||"").trim(),key=normalized[player]||"";
            const valid=!!key&&key[0]===String(state.letter||"").toUpperCase();
            const duplicate=valid&&players.some((other:string)=>other!==player&&normalized[other]===key);
            const points=!valid?0:duplicate?5:10;
            if(!answerResults[player])answerResults[player]={};
            answerResults[player][category]={text:value,points,valid,duplicate};
            scores[player]=(scores[player]||0)+points;
          });
        });
      }
      patch={state:{...state,answers,submitted,winner:finished?"team":null,stopBy:kind==="stop_finish"?name:null,scores:finished?scores:state.scores||{},answerResults:finished?answerResults:state.answerResults||{}},status:finished?"finished":"playing"};
    }else if(room.game==="draw"){
      if(kind==="draw_stroke"){
        if(state.drawer!==name)return response({error:"Somente quem está desenhando pode enviar traços."},403);
        const points=Array.isArray(body.points)?body.points.slice(0,100):[];
        const safe=points.map((p:any)=>({x:Math.max(0,Math.min(520,Math.round(Number(p.x)||0))),y:Math.max(0,Math.min(210,Math.round(Number(p.y)||0)))}));
        if(!safe.length)return response({error:"Traço vazio."},400);
        const strokes=Array.isArray(state.strokes)?state.strokes.slice():[];
        if(strokes.length>=180)return response({error:"O quadro chegou ao limite de traços. Limpe o quadro para continuar."},409);
        strokes.push(safe);patch={state:{...state,strokes}};
      }else if(kind==="draw_clear"){
        if(state.drawer!==name)return response({error:"Somente quem desenha pode limpar o quadro."},403);
        patch={state:{...state,strokes:[]}};
      }else if(kind==="draw_guess"){
        if(state.drawer===name)return response({error:"Quem desenha não pode enviar palpites."},403);
        const guess=arcadeNormalizeWord(String(body.guess||""));
        if(!guess)return response({error:"Digite um palpite."},400);
        const word=arcadeNormalizeWord(String(state.word||""));
        const correct=guess===word;
        const guesses=Array.isArray(state.guesses)?state.guesses.slice():[];
        guesses.push({player:name,guess:String(body.guess||"").slice(0,40),correct});
        patch={state:{...state,guesses,winner:correct?name:null},status:correct?"finished":"playing"};
      }else return response({error:"Ação de desenho inválida."},400);
    }else if(room.game==="cards"){
      const hands=state.hands&&typeof state.hands==="object"?state.hands:{};
      const hand=Array.isArray(hands[name])?hands[name].slice():[];
      let discard=Array.isArray(state.discard)?state.discard.slice():[];
      let deck=Array.isArray(state.deck)?state.deck.slice():[];
      let turn=Number(state.turn)||0;
      if(state.winner)return response({error:"A partida já terminou."},409);
      if(kind==="card_play"){
        if(state.awaitingColor)return response({error:"Escolha a cor da carta especial antes de jogar outra."},409);
        if(players[turn]!==name)return response({error:"Ainda não é sua vez."},409);
        const index=Number(body.index),card=hand[index],top=discard[discard.length-1]||state.topCard;
        if(!card)return response({error:"Carta não encontrada."},400);
        if(card.color!=="wild"&&card.color!==state.activeColor&&card.value!==top?.value)return response({error:"Essa carta não combina com a mesa."},409);
        if(card.color==="wild"){
          patch={state:{...state,hands: {...hands,[name]:hand},awaitingColor:true,pendingWildIndex:index,pendingWildPlayer:name,topCardPending:card}};
        }else{
          hand.splice(index,1);hands[name]=hand;discard.push(card);
          let direction=Number(state.direction)||1,next=(turn+direction+players.length)%players.length;
          if(card.value==="reverse"){direction=-direction;next=(turn+direction+players.length)%players.length;}
          if(card.value==="skip")next=(next+direction+players.length)%players.length;
          if(card.value==="draw2"){const nextName=players[next];hands[nextName]=hands[nextName]||[];for(let i=0;i<2;i++){const x=arcadeDrawOne({deck:deck,discard:discard});if(x)hands[nextName].push(x);}next=(next+direction+players.length)%players.length;}
          const winner=hand.length===0?name:null;
          const counts:Record<string,number>={};players.forEach((p:string)=>counts[p]=(hands[p]||[]).length);
          patch={state:{...state,hands,deck,discard,topCard:card,activeColor:card.color,turn:next,direction,winner,awaitingColor:false,handCounts:counts},status:winner?"finished":"playing"};
        }
      }else if(kind==="card_color"){
        if(!state.awaitingColor||state.pendingWildPlayer!==name)return response({error:"Escolha de cor não está pendente."},409);
        const color=String(body.color||"");if(!["red","blue","green","yellow"].includes(color))return response({error:"Cor inválida."},400);
        const index=Number(state.pendingWildIndex),card=hand[index];if(!card||card.color!=="wild")return response({error:"Carta especial não encontrada."},409);
        hand.splice(index,1);hands[name]=hand;discard.push({...card,activeColor:color});
        let next=(turn+1)%players.length;
        if(card.value==="draw4"){const nextName=players[next];hands[nextName]=hands[nextName]||[];for(let i=0;i<4;i++){const x=arcadeDrawOne({deck:deck,discard:discard});if(x)hands[nextName].push(x);}next=(next+1)%players.length;}
        const winner=hand.length===0?name:null,counts:Record<string,number>={};players.forEach((p:string)=>counts[p]=(hands[p]||[]).length);
        patch={state:{...state,hands,deck,discard,topCard:{...card,color:color},activeColor:color,turn:next,winner,awaitingColor:false,pendingWildIndex:null,pendingWildPlayer:null,handCounts:counts},status:winner?"finished":"playing"};
      }else if(kind==="card_draw"){
        if(players[turn]!==name)return response({error:"Ainda não é sua vez."},409);
        const card=arcadeDrawOne({deck:deck,discard:discard});if(card)hand.push(card);hands[name]=hand;
        const counts:Record<string,number>={};players.forEach((p:string)=>counts[p]=(hands[p]||[]).length);
        patch={state:{...state,hands,deck,discard,turn:(turn+1)%players.length,handCounts:counts}};
      }else return response({error:"Ação de cartas inválida."},400);
    }
  }else return response({error:"Ação Arcade inválida."},404);
  const updated=await arcadeUpdateRoom(room,patch);
  if(!updated)return response({error:"A sala foi atualizada por outra pessoa. Sincronizando..."},409);
  await arcadePublishRoom(id);
  return response({room:arcadePublicRoom(updated,name)});
}

Deno.serve(async(req)=>{
  if(req.method==="OPTIONS")return new Response("ok",{headers:CORS});
  try{
    const requestUrl=new URL(req.url);
    if(req.method==="GET" && requestUrl.pathname.endsWith("/upstatus.user.js")){
      return new Response(userscriptText(),{status:200,headers:{"Content-Type":"text/javascript; charset=utf-8",...CORS,"Cache-Control":"no-cache, no-store, must-revalidate","Content-Disposition":"inline; filename=\"UpStatus.user.js\""}});
    }
  const rawPath=new URL(req.url).pathname;
  let path=rawPath;
  const marker="__UPSTATUS_PATH_MARKER__";
  const markerAt=path.lastIndexOf(marker);
  if(markerAt>=0)path=path.slice(markerAt+marker.length);
  if(!path)path="/";
  if(path.length>1)path=path.replace(/\/$/,"");
    if(path==="/upstatus.user.js"&&req.method==="GET")return new Response(userscriptText(),{status:200,headers:{"Content-Type":"text/javascript; charset=utf-8",...CORS,"Cache-Control":"no-store"}});
    if(path==="/health"&&req.method==="GET")return response({ok:true,service:"UpStatus",version:VERSION});
    if(path==="/api/members"&&req.method==="GET")return response({members:await members()});
    if(path==="/api/update-info"&&req.method==="GET")return response({version:VERSION,updateUrl:"/upstatus.user.js"});
    if(path==="/api/account"&&req.method==="GET"){
      const name=new URL(req.url).searchParams.get("name")||"";
      const a=await account(name);
      return response({needsSetup:!!a&&!a.password_hash});
    }
    if(path==="/api/setup"&&req.method==="POST")return await login(req,true);
    if(path==="/api/login"&&req.method==="POST")return await login(req,false);

    const ctx=await contextName(req);
    const name=ctx?.name||null;
    if(path==="/api/me"&&req.method==="GET"){
      const a=name?await account(name):null;
      return response({authenticated:!!name,name:name||null,role:a?.role||null,canViewHistory:a?.role==="implementation_admin",canManageAllRepositories:canManageAllRepositoriesAccount(a),needsSetup:!!a&&!a.password_hash});
    }
    if(!ctx)return response({error:"Faça login para continuar."},401);

    if(path.startsWith("/api/arcade/"))return await arcadeRoute(req,name,path);

    if(path==="/api/logout"&&req.method==="POST"){
      const t=token(req);if(t){await db.from("upstatus_sessions").delete().eq("token_hash",tokenHash(t));sessionCache.delete(t);}
      return response({ok:true});
    }
    if(path==="/api/health"&&req.method==="GET")return await healthRoute(req,name);
    if(path==="/api/agenda")return await agendaRoute(req,name);
    if(path==="/api/agenda/failures"&&req.method==="GET")return await agendaFailuresRoute(req,name);
    if(path==="/api/agenda/reconcile"&&req.method==="POST")return await agendaReconcileRoute(req,name);
    if(path==="/api/agenda/reconcile/fail"&&req.method==="POST")return await agendaReconcileFailRoute(req,name);
    if(path==="/api/status")return await statusRoute(req,name);
    if(path==="/api/history")return await historyRoute(req,name);
    if(path==="/api/chat")return await chatRoute(req,name,ctx.guest?ctx.joinedAt:0);
    if(path==="/api/chat/read"&&req.method==="POST")return await readRoute(req,name);
    if(path==="/api/chat/typing")return await typingRoute(req,name);
    if(path==="/api/chat/reaction"&&req.method==="POST")return await reactionRoute(req,name);
    if(path.startsWith("/api/chat/")&&req.method==="PATCH")return await editRoute(req,name,path.slice("/api/chat/".length));
    if(path.startsWith("/api/chat/")&&req.method==="DELETE")return await deleteRoute(name,path.slice("/api/chat/".length));
    if(path==="/api/repository/auto-link"&&req.method==="POST")return await repositoryAutoLinkRoute(req,name);
    if(path==="/api/repository")return await repositoryRoute(req,name);
    if(path.startsWith("/api/repository/"))return await repositoryRoute(req,name,decodeURIComponent(path.slice("/api/repository/".length)));
    if(path==="/api/profiles")return await profileRoute(req,name);
    if(path==="/api/profile/avatar-upload-url"&&req.method==="POST")return await profileUploadUrlRoute(req);
    if(path==="/api/profile/avatar"&&req.method==="POST")return await profileRoute(req,name);
    if(path==="/api/chat/upload-url"&&req.method==="POST")return await chatUploadUrlRoute(req);
    if(path==="/api/chat/image"&&req.method==="POST")return await mediaRoute(req,"image");
    if(path==="/api/chat/document"&&req.method==="POST")return await mediaRoute(req,"document");
    if(path==="/api/chat/audio"&&req.method==="POST")return await mediaRoute(req,"audio");
    if(path.startsWith("/api/remote-status"))return await remoteRoute(req,name);
    if(path==="/api/chat/clear"&&req.method==="POST"){
      if(name!=="Ricardo")return response({error:"Somente Ricardo pode limpar o chat."},403);
      const {data:oldMessages,error:readError}=await db.from("messages").select("image_url").gte("created_at","1970-01-01");
      if(readError)throw readError;
      const prefix=PROJECT_URL+"/storage/v1/object/public/chat-images/";
      const objectPaths=Array.from(new Set((oldMessages||[]).map((m:any)=>String(m.image_url||"")).filter((url:string)=>url.startsWith(prefix)).map((url:string)=>decodeURIComponent(url.slice(prefix.length).split("?")[0])).filter((p:string)=>p&&!p.includes("..")&&!p.startsWith("/"))));
      const {error}=await db.from("messages").delete().gte("created_at","1970-01-01");
      if(error)throw error;
      let removedFiles=0;
      for(let i=0;i<objectPaths.length;i+=100){
        const batch=objectPaths.slice(i,i+100);
        const {error:removeError}=await db.storage.from("chat-images").remove(batch);
        if(removeError)console.error("Chat media cleanup failed",removeError);
        else removedFiles+=batch.length;
      }
      await db.from("messages").insert({id:randomBytes(8).toString("hex"),user_name:"Sistema",message:"🧹 Ricardo limpou o chat.",type:"system",system_type:"chat_clear",created_at:new Date().toISOString(),image_url:"",mentions:[],reply_to:null,reactions:{}});
      return response({ok:true,removedFiles});
    }
    return response({error:"Não encontrado."},404);
  }catch(e){
    console.error(e);
    return response({error:e instanceof Error?e.message:"Erro interno."},500);
  }
});