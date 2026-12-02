#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const source=fs.readFileSync(path.join(ROOT,"src/userscript/upstatus.user.template.js"),"utf8");
const start=source.indexOf("function processChatNotifications(messages){");
const end=source.indexOf("\n\n  document.addEventListener('UPSTATUS_EXTERNAL_NOTIFICATION_CLICK'",start);
if(start<0||end<0)throw new Error("Could not isolate processChatNotifications for regression tests");
const fn=source.slice(start,end);
function assert(ok,msg){if(!ok)throw new Error("CHAT REGRESSION FAILED: "+msg);}
function makeHarness(){
  const context={
    chatInitialized:false,
    seenMentionIds:{},
    member:"Ricardo",
    toasts:[],
    external:[],
    mentionAlerts:0,
    shouldNotifyForChat:()=>true,
    showChatToast:m=>context.toasts.push(String(m.id)),
    isTeamChatMessage:()=>true,
    showExternalNotification:(type,m)=>context.external.push(type+":"+String(m.id)),
    playMentionAlert:()=>{context.mentionAlerts++;},
  };
  vm.createContext(context);
  vm.runInContext(fn+"\nthis.processChatNotifications=processChatNotifications;",context);
  return context;
}
const oldMessages=[
  {id:"old-1",user:"Lohan",type:"text",mentions:[]},
  {id:"old-2",user:"Guilherme",type:"text",mentions:[]},
];
{
  const h=makeHarness();
  h.processChatNotifications(oldMessages);
  assert(h.chatInitialized,"initial history must establish a notification baseline");
  assert(h.toasts.length===0,"initial history must not notify for old messages");
  h.processChatNotifications(oldMessages);
  assert(h.toasts.length===0,"repeated messages must not notify twice");
  h.processChatNotifications([{id:"new-1",user:"Lohan",type:"text",mentions:[]}]);
  assert(h.toasts.length===1&&h.toasts[0]==="new-1","new incoming messages must trigger one in-page notification");
  assert(h.external.length===0,"external notifications remain intentionally disabled in the current chat flow");
  h.processChatNotifications([{id:"new-1",user:"Lohan",type:"text",mentions:[]}]);
  assert(h.toasts.length===1&&h.external.length===0,"duplicate realtime events must not create duplicate in-page notifications");
}
{
  const h=makeHarness();
  h.processChatNotifications(oldMessages);
  h.processChatNotifications([{id:"mention-1",user:"Lohan",type:"text",mentions:["Ricardo"]}]);
  assert(h.mentionAlerts===1,"a new mention must still trigger the mention alert");
}
assert(source.includes("if(chatLoading){if(forceFull)chatForceFullQueued=true;return;}"),"full retry requests must queue behind an in-flight chat load");
assert(source.includes("renderChat();broadcastChatPresence(true);refresh();scrollChatToBottom(true);")&&source.includes("loadChat(true);pollChatTyping();markVisibleChatRead();return;"),"reopening chat must render cached messages immediately and wait for the visible read acknowledgement");
assert(!source.includes("renderChat();setUnread(0);broadcastChatPresence(true);"),"reopening chat must not clear unread state before the read endpoint succeeds");
assert(source.includes("if(!isTeamChatMessage(data)||!shouldShowDesktopNotification())return;"),"desktop notifications must be limited to hidden or unfocused tabs");
assert(source.includes("document.visibilityState!=='visible'||!document.hasFocus()"),"desktop notification focus check must consider page visibility and browser focus");
assert(source.includes("chatDot.textContent='';"),"unread indicator must not display a numeric counter");
assert(!source.includes("chatDot.textContent=chatUnread>99"),"numeric unread badge must remain removed");
assert(source.includes("countBadge.textContent='';"),"toast stack must not show a numeric notification counter");
const serverTemplate=fs.readFileSync(path.join(ROOT,"src/server/index.template.ts"),"utf8");
assert(serverTemplate.includes("const cutoff=new Date(Date.now()-48*60*60*1000).toISOString();"),"fast chat route must define its unread cutoff");

assert(source.includes("function setChatNewMessageIndicator(show)"),"chat must expose the new-message indicator state");
assert(source.includes("btn.appendChild(dot)"),"new-message indicator must create a visible dot element on the latest-message arrow");
assert(source.includes("hasNewExternalMessage=nextMessages.some"),"polling must detect incoming messages when realtime events are missed");
assert(source.includes("chatPendingInitialScroll=true;chatOpenScrollUntil=Date.now()+2400;chatForceScrollBottom=true;"),"reopening chat must request scrolling to the latest message");
assert(source.includes("var b=m.__upstatusEmojiButton;"),"emoji picker outside-click handler must use the button associated with each current menu");
assert(source.includes("if(!m.contains(ev.target)&&(!b||!b.contains(ev.target)))"),"emoji picker must close only when the click is outside both its menu and its button");
assert(source.includes("document.body.appendChild(box)"),"image lightbox must be mounted at page level");
assert(serverTemplate.includes('.in("state_key",["remote-status"])'),"health state query must use the correct Supabase in-filter arguments");


assert(source.includes("chatUserScrollInterruptedUntil=0"),"opening scroll must track user upward-scroll interruption");
assert(source.includes("list.addEventListener('wheel',function(e){if(e.deltaY<0)markUserScrollIntent();}"),"upward wheel input must interrupt forced bottom scrolling");
assert(source.includes("list.addEventListener('touchmove'"),"touch scrolling must be able to interrupt forced bottom scrolling");
assert(source.includes("chatPendingInitialScroll=false;")&&source.includes("chatForceScrollBottom=false;"),"manual upward scroll must cancel pending initial forced scrolling");
assert(source.includes("!list._upstatusUserScrolling&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil))"),"DOM/resize retries must respect user scroll intent");
assert(source.includes("if(Date.now()<chatUserScrollInterruptedUntil&&!chatForceScrollBottom)"),"non-forced scrolling must respect the user-scroll interruption window");
assert(source.includes("function openChat(){")&&source.includes("chatUserScrollInterruptedUntil=0;"),"opening the chat must reset an older scroll-interruption window");

assert(source.includes("(member==='Ricardo'?'<button class=\"up-chat-clear\" type=\"button\" title=\"Limpar chat\">'+iconSvg('trash')+'</button>':'')+'<button class=\"up-chat-library\""),"Ricardo must see the clear-chat action before the media library; other members must not see the clear action");
assert(source.includes(".up-chat-photo{display:block;box-sizing:border-box;min-width:0;max-width:min(260px,100%);max-height:210px;width:auto;height:auto;"),"chat images must shrink to fit narrow bubbles without forcing horizontal overflow");
assert(source.includes(".up-chat-media{display:block;box-sizing:border-box;min-width:0;width:auto;height:auto;max-width:min(220px,100%);max-height:150px;"),"chat media must stay within the available bubble width while preserving intrinsic proportions");
assert(source.includes(".up-chat-media-video{width:min(220px,100%);height:auto;aspect-ratio:4/3;max-height:150px}"),"chat videos must use responsive width and preserve a stable aspect ratio");
assert(source.includes("pdf:'application/pdf'")&&source.includes("csv:'text/csv'")&&source.includes("docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'"),"document extensions must resolve to supported MIME types");
assert(source.includes("function positionReadTooltip(e)"),"read tooltip position helper must exist before event handlers use it");
assert(source.includes("up-chat-library-tabs")&&source.includes("Mídias ('+items.length+')")&&source.includes("Documentos ('+documents.length+')"),"library must use a top-level media/documents tab layout");
assert(source.includes("up-chat-library-search")&&source.includes("up-chat-library-filter"),"library must include search and media type filters");
assert(source.includes("function renderDocs()")&&source.includes("function renderMedia()"),"library tabs must render independent document and media collections");
assert(source.includes("up-chat-library-doc-blue")&&source.includes("up-chat-library-doc-red")&&source.includes("up-chat-library-doc-green"),"library document cards must use distinct color families");
assert(source.includes("up-chat-document-blue")&&source.includes("up-chat-document-red")&&source.includes("up-chat-document-green"),"document cards must use distinct color families by file type");
assert(source.includes("docKind=")&&source.includes("'blue'")&&source.includes("'green'")&&source.includes("'red'"),"document extension-to-color mapping must cover blue, green and red groups");
assert(source.includes("documents=allItems.filter(function(m){return m.type==='document';})"),"library must separate documents from image/video media");
assert(source.includes("up-chat-library-tabs")&&source.includes("up-chat-library-documents"),"library must keep its document tab and dedicated document list container");
assert(source.includes("function callPublishPresence()")&&source.includes("function callReceivePresence(p)"),"active calls must be announced and discovered through realtime presence");
assert(source.includes("async function callJoinActiveCall(callId)"),"team members must be able to join an existing active call");
assert(source.includes("joinExisting:true")&&source.includes("callSendTo(n,'join'"),"joining a call must notify current participants so the WebRTC mesh can be established");
assert(source.includes("async function callJoinActiveCall(callId)")&&source.includes("callSendTo(n,\'join\'"),"active call join signaling remains available");
assert(source.includes("if(p.type==='presence'){callReceivePresence(p);return;}"),"call presence must be handled before normal call-session signal filtering");

assert(serverTemplate.includes("const isAdmin=await admin(name);"),"server delete is authorized by the authenticated admin role");
assert(!serverTemplate.includes('const isAdmin=name==="Ricardo"'),"no name-only administrator bypass");
assert(source.includes("var canDelete=m.user===member||role==='implementation_admin';"),"admin UI uses stored role");
assert(source.includes("function uploadFileDirect(file,route)"),"chat attachments use direct signed uploads rather than base64 payloads");
assert(source.includes("uploadFileDirect(file,'/api/chat/upload-url')"),"image/video attachments request a signed upload ticket");
assert(source.includes("api('POST','/api/chat/document',{dataUrl:dataUrl})"),"documents use the server-side byte-sniffing upload route");
assert(source.includes("'x-upsert':'false'"),"signed uploads must not permit overwriting existing objects");
assert(source.includes("fileName:isDocument?String(file.name||'Documento')"),"document filename is sent independently from message text");
assert(serverTemplate.includes("async function chatUploadUrlRoute(req:Request)"),"backend implements the signed chat upload-ticket route");
assert(serverTemplate.includes("db.storage.from(bucket).createSignedUploadUrl(path)"),"backend creates a path-scoped Storage upload token");
assert(serverTemplate.includes('path==="/api/chat/upload-url"&&req.method==="POST"'),"signed upload-ticket route is registered");
assert(serverTemplate.includes("Number.isSafeInteger(size)||size<=0"),"signed upload rejects invalid file sizes");
assert(serverTemplate.includes("if(size>20*1024*1024)return response({error:\"O arquivo deve ter no máximo 20 MB.\"},413);"),"signed image/video tickets enforce the 20 MB bucket limit");
assert(serverTemplate.includes('async function mediaRoute(req:Request,kind:"image"|"audio"|"document")'),"document upload retains server-side byte-sniffing validation");
assert(source.includes("fileName:String(record.file_name!=null?record.file_name:(record.fileName||''))"),"document filename is normalized separately from the message caption");
assert(serverTemplate.includes('file_name:type==="document"&&fileName?fileName:null'),"file name is saved to separate database column");
assert(source.includes("var incomingTime=!own?"),"received messages show per-message timestamps");
assert(source.includes("var ownMeta=own?'<div class=\"up-chat-own-meta\"><span class=\"up-chat-own-time\">"),"sent time appears with ticks");
assert(source.includes("function screenShareStart()"),"screen-sharing start handler missing");
assert(source.includes("function screenShareReceive(p)"),"screen-sharing signal handler missing");
assert(source.includes("SCREEN_ROOM_EVENT"),"screen-sharing realtime event missing");
assert(source.includes("function voiceRoomToggleSpeakers()"),"speaker output mute handler missing");
assert(source.includes("function chatSenderColors(name)"),"per-sender chat color palette missing");
assert(source.includes("data-sender-color"),"per-sender chat color rendering missing");
assert(source.includes("function requestPublicChatLinkTitle(url,callback)"),"stable Google Docs link-title hydration helper missing");
assert(source.includes('class="up-chat-link-card"'),"stable chat link-card renderer missing");
assert(source.includes("hydrateChatLinkTitles(list);"),"chat link-card hydration hook missing");
assert(source.includes(".up-chat-link-card{display:flex;align-items:center;gap:10px;max-width:100%;min-width:0;box-sizing:border-box;"),"chat link cards retain their responsive base styles");

const cacheStart=source.indexOf("function limitChatCache(list){");
const cacheEnd=source.indexOf("\n  function upsertRealtimeMessage",cacheStart);
assert(cacheStart>=0&&cacheEnd>cacheStart,"bounded in-memory chat cache helper must exist");
const cacheFn=source.slice(cacheStart,cacheEnd);
const cacheContext={Date};
vm.createContext(cacheContext);
vm.runInContext(cacheFn+"\nthis.limitChatCache=limitChatCache;",cacheContext);
const cacheInput=Array.from({length:1005},(_,i)=>({id:"persisted-"+i,createdAt:new Date(1700000000000+i*1000).toISOString()}));
cacheInput.push({id:"optimistic-one",createdAt:new Date(1800000000000).toISOString(),optimistic:true});
cacheInput.push({id:"upload-one",createdAt:new Date(1800000001000).toISOString(),pendingUpload:true});
const bounded=cacheContext.limitChatCache(cacheInput);
assert(bounded.length===1002,"cache must retain the newest 1000 persisted rows plus pending local messages");
assert(bounded.some(m=>m.id==="persisted-5")&&!bounded.some(m=>m.id==="persisted-4"),"cache must evict only the oldest persisted rows");
assert(bounded.some(m=>m.id==="optimistic-one")&&bounded.some(m=>m.id==="upload-one"),"cache cap must never discard optimistic messages or pending uploads");
assert(source.includes(".on('broadcast',{event:'db_change'}"),"committed chat inserts must arrive through the existing database Realtime broadcast");
assert(source.includes(".on('broadcast',{event:'chat_typing'}"),"typing state must use the existing Realtime channel");
assert(source.includes("loadChat(true);pollRemoteStatus();"),"Realtime reconnect must recover missed chat messages and queued remote commands");
assert(source.includes("realtimeFallbackTimer=setInterval")&&source.includes("},15000);"),"disconnected fallback polling must remain available at a conservative interval");
assert(source.includes("if(status==='SUBSCRIBED'){realtimeActive=true;if(realtimeRetryTimer)"),"the fallback timer must remain available for a later disconnect after Realtime reconnects");
assert(!source.includes("setInterval(function(){loadChat();},3000);"),"chat must not poll continuously while Realtime is healthy");
assert(!source.includes("setInterval(pollRemoteStatus,5000);"),"remote commands must not use unconditional five-second polling");
assert(!source.includes("sendRealtimeEvent('chat_fast'"),"clients must not duplicate the message broadcast already emitted by the database trigger");
assert(source.includes("var alreadyReceived=chatCache.findIndex(function(m){return String(m.id)===String(created.id);});"),"send reconciliation must deduplicate when the database Realtime event wins the response race");

console.log("Chat regression tests passed: composer, validated attachments, link cards, screen sharing, speaker mute, sender colors, notifications, and unread indicators.");
