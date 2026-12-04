// ==UserScript==
// @name         __UPSTATUS_NAME__
// @namespace    __UPSTATUS_NAMESPACE__
// @version      __UPSTATUS_VERSION__
// @match        *://*.salesmartly.com/*
// @match        *://salesmartly.com/*
// @run-at       document-end
// @require      https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @updateURL    __UPSTATUS_UPDATE_URL__
// @downloadURL  __UPSTATUS_DOWNLOAD_URL__
// @connect      google.com
// @connect      googleusercontent.com
// @connect      googleapis.com
// @connect      dingtalk.com
// @connect      tenor.com
// @connect      giphy.com
// @connect      upseller.com
// @connect      shopee.com
// @connect      shopee.com.br
// @connect      mercadolivre.com
// @connect      mercadolivre.com.br
// @connect      mercadolibre.com
// @connect      *
// ==/UserScript==
(function () {
  'use strict';
(function(){function install(){if(document.getElementById('upstatus-3-1-5-voice-visual-fixes'))return;var style=document.createElement('style');style.id='upstatus-3-1-5-voice-visual-fixes';style.textContent="#upstatus-root .up-voice-person{position:relative!important;display:inline-flex!important;align-items:center!important;justify-content:flex-start!important;gap:7px!important;width:auto!important;height:auto!important;min-width:0!important;min-height:34px!important;max-width:100%!important;box-sizing:border-box!important;padding:4px 10px 4px 5px!important;border:1px solid #34445a!important;border-radius:999px!important;background:#1b2738!important;color:#e4edf8!important;overflow:visible!important;white-space:nowrap!important;flex:0 1 auto!important;font-size:10px!important;line-height:1.2!important;cursor:default!important;transition:border-color .18s,box-shadow .18s,background .18s!important}#upstatus-root .up-voice-avatar{display:block!important;flex:0 0 30px!important;width:30px!important;height:30px!important;min-width:30px!important;min-height:30px!important;border-radius:50%!important;object-fit:cover!important;border:1px solid #526783!important;box-sizing:border-box!important}#upstatus-root .up-voice-person b{display:block!important;max-width:180px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:11px!important;font-weight:750!important;line-height:1.2!important}#upstatus-root .up-voice-person.is-speaking{background:#183a65!important;border-color:#4f9bff!important;box-shadow:0 0 0 2px rgba(79,155,255,.16)!important;animation:upStatusVoiceChipSpeaking .8s ease-in-out infinite!important}#upstatus-root .up-voice-person.is-muted{border-color:#ff596d!important;background:rgba(120,20,40,.12)!important;box-shadow:0 0 0 2px rgba(255,89,109,.2)!important}#upstatus-root .up-voice-person .up-voice-status-muted{position:absolute!important;left:24px!important;top:-5px!important;transform:none!important;display:flex!important;align-items:center!important;justify-content:center!important;width:19px!important;height:19px!important;min-width:19px!important;min-height:19px!important;border:1px solid #ff9aa7!important;border-radius:50%!important;background:rgba(170,28,52,.98)!important;color:#fff!important;z-index:7!important;box-shadow:0 2px 8px #0008!important;pointer-events:none!important}#upstatus-root .up-voice-person .up-voice-status-muted svg{width:12px!important;height:12px!important}@keyframes upStatusVoiceChipSpeaking{0%,100%{box-shadow:0 0 0 2px rgba(79,155,255,.13)}50%{box-shadow:0 0 0 3px rgba(79,155,255,.28),0 0 9px rgba(79,155,255,.24)}}#upstatus-root.up-theme-light .up-voice-room{background:linear-gradient(135deg,#f7faff,#eaf2fc)!important;border-color:#c5d6ed!important;box-shadow:0 5px 15px rgba(38,68,112,.10)!important;color:#172033!important}#upstatus-root.up-theme-light .up-voice-title{color:#172033!important}#upstatus-root.up-theme-light .up-voice-title .up-icon{color:#334155!important}#upstatus-root.up-theme-light .up-voice-state,#upstatus-root.up-theme-light .up-voice-connection,#upstatus-root.up-theme-light .up-voice-duration,#upstatus-root.up-theme-light .up-voice-message,#upstatus-root.up-theme-light .up-voice-empty{color:#52647c!important}#upstatus-root.up-theme-light .up-voice-connection.is-connected{color:#07875a!important}#upstatus-root.up-theme-light .up-voice-connection.is-connecting{color:#ad6700!important}#upstatus-root.up-theme-light .up-voice-participants{color:#233047!important}#upstatus-root.up-theme-light .up-voice-person{background:#fff!important;border-color:#c5d4e6!important;color:#233047!important;box-shadow:0 1px 2px rgba(20,40,70,.06)!important}#upstatus-root.up-theme-light .up-voice-person.is-speaking{background:#e4f1ff!important;border-color:#3b82f6!important;box-shadow:0 0 0 2px rgba(59,130,246,.14)!important}#upstatus-root.up-theme-light .up-voice-person.is-muted{background:#fff0f2!important;border-color:#e34b62!important}#upstatus-root.up-theme-light .up-voice-avatar{border-color:#b8cce4!important}#upstatus-root.up-theme-light .up-voice-actions button{background:#dbe6f4!important;border:1px solid #c5d4e6!important;color:#233047!important}#upstatus-root.up-theme-light .up-voice-actions .up-voice-join{background:#18794e!important;border-color:#18794e!important;color:#fff!important}#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing{background:#b4233d!important;border-color:#e34b62!important;color:#fff!important}#upstatus-root.up-theme-light .up-voice-actions button:hover{filter:brightness(.97)}#upstatus-root.up-theme-light .up-screen-share-panel{background:rgba(255,255,255,.72)!important;border-color:#c5d6ed!important;border-radius:12px!important}#upstatus-root.up-theme-light .up-screen-share-heading{color:#172033!important}#upstatus-root.up-theme-light .up-screen-share-status,#upstatus-root.up-theme-light .up-screen-share-message{color:#52647c!important}#upstatus-root.up-theme-light .up-screen-share-grid{color:#233047!important}#upstatus-root.up-theme-light .up-screen-share-tile{background:#fff!important;border-color:#c5d6ed!important;color:#233047!important;box-shadow:0 2px 8px rgba(20,40,70,.06)!important}#upstatus-root.up-theme-light .up-screen-share-tile *{color:inherit}#upstatus-root.up-theme-light .up-screen-share-tile video{background:#e2e8f0!important}#upstatus-root.up-theme-light .up-voice-control-bubble{background:rgba(246,249,253,.97)!important;border-color:#c7d5e5!important;box-shadow:0 7px 20px rgba(25,40,60,.18)!important}#upstatus-root.up-theme-light .up-voice-control-bubble>button:not(.up-voice-control-leave):not(.is-muted){background:#dbe6f4!important;color:#233047!important;border:1px solid #c5d4e6!important}#upstatus-root.up-theme-light .up-voice-control-bubble>button.is-muted,#upstatus-root.up-theme-light .up-voice-control-bubble>.up-voice-control-leave{background:#b4233d!important;border-color:#e34b62!important;color:#fff!important}";(document.head||document.documentElement).appendChild(style)}if(document.documentElement)install();else document.addEventListener('DOMContentLoaded',install,{once:true})})();
(function(){function install(){if(document.getElementById('upstatus-beta9-3-visual-fixes'))return;var style=document.createElement('style');style.id='upstatus-beta9-3-visual-fixes';style.textContent='#upstatus-root .up-voice-person{position:relative!important;border:2px solid #526783!important;border-radius:50%!important;box-shadow:0 0 0 2px rgba(82,103,131,.16)!important;overflow:visible!important;transition:border-color .18s,box-shadow .18s!important}#upstatus-root .up-voice-person.is-speaking{border-color:#4ade80!important;box-shadow:0 0 0 3px rgba(74,222,128,.24),0 0 14px rgba(74,222,128,.55)!important;animation:upBeta92Speaking .85s ease-in-out infinite!important}#upstatus-root .up-voice-mic-muted{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;display:flex!important;align-items:center!important;justify-content:center!important;width:20px!important;height:20px!important;border:1px solid #ff9aa7!important;border-radius:50%!important;background:rgba(120,20,40,.96)!important;color:#fff!important;z-index:5!important;box-shadow:0 2px 8px #0008!important}#upstatus-root .up-voice-mic-muted svg{width:13px!important;height:13px!important}@keyframes upBeta92Speaking{0%,100%{box-shadow:0 0 0 2px rgba(74,222,128,.18),0 0 7px rgba(74,222,128,.25)}50%{box-shadow:0 0 0 4px rgba(74,222,128,.34),0 0 17px rgba(74,222,128,.6)}}';style.textContent+='#upstatus-root .up-voice-person.is-muted{border-color:#ff596d!important;background:rgba(120,20,40,.12)!important;box-shadow:0 0 0 2px rgba(255,89,109,.2)!important}#upstatus-root .up-voice-person .up-voice-status-muted{position:absolute!important;left:24px!important;top:-5px!important;transform:none!important;display:flex!important;align-items:center!important;justify-content:center!important;width:19px!important;height:19px!important;border:1px solid #ff9aa7!important;border-radius:50%!important;background:rgba(170,28,52,.98)!important;color:#fff!important;z-index:7!important;box-shadow:0 2px 8px #0008!important;pointer-events:none!important}#upstatus-root .up-voice-person .up-voice-status-muted svg{width:12px!important;height:12px!important}#upstatus-root .up-voice-actions .up-voice-speakers.is-muted{background:#a9243b!important;border-color:#e34b62!important;color:#fff!important}';style.textContent+='.up-voice-control-bubble{position:absolute!important;right:50px!important;bottom:0!important;padding:5px 7px!important;display:flex!important;align-items:center!important;gap:6px!important}.up-voice-control-bubble>button:not(.up-voice-control-screen){position:relative;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;flex:0 0 38px;border:1px solid #405673;border-radius:11px;background:#2b3d54;color:#e5edf8;cursor:pointer;transition:background .18s,border-color .18s}.up-voice-control-bubble>button.is-muted{background:#a9243b!important;border:1px solid #e34b62!important;color:#fff!important}.up-voice-control-bubble .up-voice-control-leave{background:#a9243b!important;border-color:#e34b62!important;color:#fff!important}.up-voice-control-bubble .up-voice-control-screen{position:absolute!important;left:-8px!important;top:-10px!important;width:25px!important;height:25px!important;min-width:25px!important;flex:0 0 25px!important;border-radius:50%!important;background:#17865b!important;border:2px solid #83e6ba!important;color:#fff!important;z-index:12!important;box-shadow:0 2px 8px #0009!important}.up-voice-control-bubble .up-voice-control-screen.hidden{display:none!important}.up-voice-control-bubble .up-voice-control-screen svg{width:13px!important;height:13px!important}#upstatus-root.up-theme-light .up-voice-control-bubble>button:not(.up-voice-control-leave):not(.up-voice-control-screen):not(.is-muted){background:#dbe6f4;color:#233047}#upstatus-root.up-theme-light .up-voice-control-bubble>button.is-muted{background:#a9243b!important;border-color:#e34b62!important;color:#fff!important}#upstatus-root .up-quick-chat-bubble{z-index:2147483647!important}#upstatus-root .up-voice-control-bubble{z-index:8!important}';(document.head||document.documentElement).appendChild(style)}if(document.documentElement)install();else document.addEventListener('DOMContentLoaded',install,{once:true})})();

  // Beta10 recovery launcher: independent watchdog keeps a clickable fallback visible until the real bubble is visible.
  (function(){
    if(window.__upstatusRecoveryStarted)return;
    window.__upstatusRecoveryStarted=true;
    var recovery=null,observer=null,queued=false,booted=false;
    function visible(el){
      if(!el||!el.isConnected)return false;
      try{var r=el.getBoundingClientRect();if(r.width<8||r.height<8)return false;
        for(var n=el;n&&n.nodeType===1;n=n.parentElement){var s=getComputedStyle(n);if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse'||Number(s.opacity||1)<=.05||n.hidden)return false;}
        return true;
      }catch(_){return false;}
    }
    function ready(){var r=document.getElementById('upstatus-root'),b=document.getElementById('upstatus-bubble');return !!(r&&b&&visible(r)&&visible(b));}
    function create(){
      recovery=document.getElementById('upstatus-beta8-recovery')||document.getElementById('upstatus-beta9-recovery');
      if(recovery)return;
      recovery=document.createElement('button');recovery.id='upstatus-beta8-recovery';recovery.type='button';
      recovery.title='Abrir UpStatus';recovery.setAttribute('aria-label','Abrir UpStatus');recovery.textContent='U';
      recovery.style.cssText='position:fixed!important;right:24px!important;bottom:24px!important;width:46px!important;height:46px!important;min-width:46px!important;min-height:46px!important;padding:0!important;border:3px solid #8b95a4!important;border-radius:50%!important;background:#273247!important;color:#fff!important;font:800 16px Segoe UI,Arial,sans-serif!important;box-shadow:0 5px 18px #0009!important;z-index:2147483647!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;';
      recovery.addEventListener('click',function(){var bubble=document.getElementById('upstatus-bubble');if(ready()&&bubble){bubble.click();return;}recovery.textContent='!';recovery.title='O UpStatus está se recuperando. Aguarde alguns segundos ou recarregue a página.';recovery.style.setProperty('background','#713448','important');});
      (document.body||document.documentElement).appendChild(recovery);
    }
    function check(){
      var host=document.body||document.documentElement;if(!host)return;
      if(!recovery||!recovery.isConnected)create();if(!recovery||!recovery.isConnected)return;
      if(ready()){recovery.style.setProperty('display','none','important');recovery.style.setProperty('visibility','hidden','important');return;}
      recovery.textContent='U';recovery.title='Abrir UpStatus';
      recovery.style.setProperty('display','flex','important');recovery.style.setProperty('visibility','visible','important');recovery.style.setProperty('opacity','1','important');recovery.style.setProperty('background','#273247','important');
      if(recovery.parentNode!==host||host.lastElementChild!==recovery)host.appendChild(recovery);
    }
    function schedule(){if(queued)return;queued=true;setTimeout(function(){queued=false;try{check();}catch(_){}},0);}
    function boot(){if(booted)return;if(!document.documentElement){setTimeout(boot,50);return;}booted=true;try{check();}catch(_){}
      if(typeof MutationObserver!=='undefined')try{observer=new MutationObserver(schedule);observer.observe(document.documentElement,{childList:true,subtree:true});}catch(_){observer=null;}
      setInterval(function(){try{check();}catch(_){}},900);
    }
    if(document.documentElement)boot();else{document.addEventListener('readystatechange',boot);document.addEventListener('DOMContentLoaded',boot,{once:true});setTimeout(boot,0);}
  })();

  var key='__UPSTATUS_STORAGE_PREFIX__';
  var faviconState={link:null,originalHref:'',originalData:'',blinkTimer:null,on:false,count:0,pulse:false};
  var CLOUD_SERVER='__UPSTATUS_CLOUD_SERVER__';
  var server=CLOUD_SERVER;
  var UP_REALTIME_URL='__UPSTATUS_REALTIME_URL__';
  var UP_REALTIME_KEY='__UPSTATUS_REALTIME_KEY__';
  var UP_REALTIME_TOPIC='__UPSTATUS_REALTIME_TOPIC__';
  var UP_ALLOWED_MEMBERS=['Ricardo','Lohan','Guilherme'];
  function upIsAllowedMember(name){var value=String(name||'').trim().toLowerCase();return !!value&&UP_ALLOWED_MEMBERS.some(function(allowed){return allowed.toLowerCase()===value;});}
  function upFilterMembers(items){var out=[];(Array.isArray(items)?items:[]).forEach(function(item){var name=typeof item==='string'?item:(item&&item.name);if(!upIsAllowedMember(name))return;var normalized=String(name).trim().toLowerCase();if(out.some(function(existing){var existingName=typeof existing==='string'?existing:(existing&&existing.name);return String(existingName||'').trim().toLowerCase()===normalized;}))return;out.push(item);});return out;}
  var realtimeClient=null,realtimeChannel=null,realtimeActive=false,realtimeRetryTimer=null;
  var realtimeFallbackTimer=null,chatTypingPeers={},lastChatTypingPollAt=0;
  // Novo motor de chamadas: WebRTC para áudio + Supabase Realtime somente para sinalização.
  // Mantido isolado do chat, status e demais recursos do UpStatus.
  var upCall={pc:null,localStream:null,remoteStream:null,audio:null,audioCtx:null,audioSource:null,audioGain:null,overlay:null,callId:'',peer:'',role:'',initiator:'',participants:[],pendingInvites:{},pendingOffers:{},pendingInvite:null,peers:{},active:false,connected:false,muted:false,timer:null,counterTimer:null,startedAt:0,waitingForConnection:false,notice:'',ringtoneTimer:null,ringtoneCtx:null,ringtoneAllowed:false,ringtoneLoadId:0,ringtoneSource:null,ringtoneGain:null,presenceTimer:null};
  
var upCallDirectory={};
var voiceControlBubble=null,voiceControlAvatar=null,voiceControlWave=null,voiceControlSpeakerName=''; var voiceRoom={id:'upstatus-team-room-v1',seenSignals:{},sessionId:'vr-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),active:false,muted:false,speakersMuted:false,stream:null,peers:{},participants:{},timer:null,joining:false,audioContext:null,localAnalyserSource:null,levelTimer:null,sessionStartedAt:0,sessionTimer:null,pingTimer:null,pingMs:null,lastSpeaker:'',currentSpeaker:'',recoveryAttempts:{},recoveryTimers:{}};var voiceDeviceSettings={panel:null,selectedInput:String(GM_getValue(key+'voice_input_device','')||''),selectedOutput:String(GM_getValue(key+'voice_output_device','')||''),monitor:{stream:null,context:null,source:null,gain:null,analyser:null,raf:0},monitorRequestId:0,deviceChangeHandler:null};
var VOICE_ROOM_EVENT='voice_room_signal';
  // Dedicated video mesh for screen sharing. Do not reuse voiceRoom.stream or audio peers.
  var SCREEN_ROOM_EVENT='upstatus_screen_signal_3_1_1_beta8';
  var screenShare={stream:null,peers:{},active:false,starting:false,sessionId:'ss-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),remoteVideos:{}};
  function screenShareSend(type,to,data){if(!realtimeActive||!realtimeChannel||!member)return;try{realtimeChannel.send({type:'broadcast',event:SCREEN_ROOM_EVENT,payload:Object.assign({roomId:voiceRoom.id,type:type,from:member,to:to||'',active:screenShare.active,sessionId:screenShare.sessionId,at:Date.now()},data||{})});}catch(e){}}
  function screenShareMessage(message){var el=card&&card.querySelector('.up-screen-share-message');if(el)el.textContent=message||'';}
  function screenShareExpand(expanded){var room=card&&card.querySelector('.up-voice-room'),panel=room&&room.querySelector('.up-screen-share-panel');if(!panel)return;panel.setAttribute('aria-hidden',expanded?'false':'true');panel.style.maxHeight=expanded?'520px':'0px';panel.style.opacity=expanded?'1':'0';panel.style.marginTop=expanded?'10px':'0';panel.style.paddingTop=expanded?'10px':'0';panel.style.paddingBottom=expanded?'10px':'0';panel.style.borderTopWidth=expanded?'1px':'0';}
  function screenShareOpenViewer(tile,video){if(!tile||!video||document.querySelector('.up-screen-viewer-overlay'))return;var overlay=document.createElement('div');overlay.className='up-screen-viewer-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Visualização ampliada do compartilhamento');var stage=document.createElement('div');stage.className='up-screen-viewer-stage';var close=document.createElement('button');close.type='button';close.className='up-screen-viewer-close';close.setAttribute('aria-label','Fechar visualização');close.title='Fechar (Esc)';close.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12"/></svg>';var previousFocus=document.activeElement;var parent=video.parentNode,next=video.nextSibling;stage.appendChild(video);stage.appendChild(close);overlay.appendChild(stage);function cleanup(){document.removeEventListener('keydown',onKey,true);if(overlay.parentNode)overlay.parentNode.removeChild(overlay);if(parent){if(next&&next.parentNode===parent)parent.insertBefore(video,next);else parent.appendChild(video);}try{if(previousFocus&&previousFocus.isConnected&&previousFocus.focus)previousFocus.focus({preventScroll:true});}catch(e){}}function onKey(e){if(e.key==='Escape'){e.preventDefault();cleanup();}}close.onclick=function(e){e.preventDefault();e.stopPropagation();cleanup();};overlay.addEventListener('click',function(e){if(e.target===overlay)cleanup();});document.addEventListener('keydown',onKey,true);document.body.appendChild(overlay);try{close.focus({preventScroll:true});}catch(e){}}
function screenShareRender(){var room=card&&card.querySelector('.up-voice-room');var remote=Object.keys(screenShare.remoteVideos);if(voiceControlBubble){var shareIndicator=voiceControlBubble.querySelector('.up-voice-control-screen');if(shareIndicator){var shareAvailable=!!(screenShare.active||remote.length);shareIndicator.classList.toggle('hidden',!shareAvailable);shareIndicator.title=screenShare.active?'Sua tela estᠳendo compartilhada. Abrir UpStatus':'Tela compartilhada. Abrir para visualizar';shareIndicator.setAttribute('aria-label',shareIndicator.title);}}if(!room)return;var btn=room.querySelector('.up-screen-share-toggle'),status=room.querySelector('.up-screen-share-status'),grid=room.querySelector('.up-screen-share-grid');if(btn){btn.classList.toggle('hidden',!voiceRoom.active);btn.classList.toggle('is-sharing',screenShare.active);btn.disabled=screenShare.starting;btn.title=screenShare.starting?'Preparando compartilhamento':screenShare.active?'Parar compartilhamento de tela':'Compartilhar tela';btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',screenShare.active?'true':'false');}if(status)status.textContent=screenShare.active?'Sua tela está sendo compartilhada':remote.length?'Tela compartilhada por '+remote.join(', '):'Compartilhamento de tela e janela';if(grid){grid.querySelectorAll('[data-screen-remote]').forEach(function(el){if(!screenShare.remoteVideos[el.getAttribute('data-screen-remote')])el.remove();});remote.forEach(function(name){var tile=Array.from(grid.querySelectorAll('[data-screen-remote]')).find(function(el){return el.getAttribute('data-screen-remote')===name;}),video=tile&&tile.querySelector('video');if(!tile){tile=document.createElement('div');tile.className='up-screen-share-tile';tile.setAttribute('data-screen-remote',name);var label=document.createElement('div');label.className='up-screen-share-label';label.textContent=name;video=document.createElement('video');video.autoplay=true;video.playsInline=true;video.muted=true;video.setAttribute('playsinline','');tile.append(label,video);grid.appendChild(tile);}if(video.srcObject!==screenShare.remoteVideos[name])video.srcObject=screenShare.remoteVideos[name];});if(screenShare.active&&screenShare.stream){var local=grid.querySelector('[data-screen-local]');if(!local){local=document.createElement('div');local.className='up-screen-share-tile';local.setAttribute('data-screen-local','1');var label=document.createElement('div');label.className='up-screen-share-label';label.textContent='Sua tela';var video=document.createElement('video');video.autoplay=true;video.muted=true;video.playsInline=true;video.setAttribute('playsinline','');local.append(label,video);grid.prepend(local);}var lv=local.querySelector('video');if(lv.srcObject!==screenShare.stream)lv.srcObject=screenShare.stream;}else{var local=grid.querySelector('[data-screen-local]');if(local)local.remove();}}grid.querySelectorAll('.up-screen-share-tile').forEach(function(tile){var video=tile.querySelector('video'),expand=tile.querySelector('.up-screen-share-fullscreen');if(video&&!expand){expand=document.createElement('button');expand.type='button';expand.className='up-screen-share-fullscreen';expand.title='Ampliar compartilhamento';expand.setAttribute('aria-label','Ampliar compartilhamento');expand.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/></svg>';expand.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();screenShareOpenViewer(tile,video)});tile.appendChild(expand)}});screenShareExpand(screenShare.active||screenShare.starting||remote.length>0);}
  function screenShareDrop(name){var p=screenShare.peers[name];if(!p)return;delete screenShare.peers[name];try{if(p.pc){p.pc.ontrack=null;p.pc.onicecandidate=null;p.pc.onconnectionstatechange=null;p.pc.close();}}catch(e){}}
  async function screenShareMakePeer(name){var p=screenShare.peers[name];if(p&&p.pc&&p.pc.signalingState!=='closed')return p;p=p||{pc:null,pending:[],stream:new MediaStream()};p.pending=p.pending||[];p.stream=p.stream||new MediaStream();p.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]});screenShare.peers[name]=p;p.pc.onicecandidate=function(e){if(e.candidate)screenShareSend('ice',name,{candidate:e.candidate});};p.pc.ontrack=function(e){var track=e.track;if(!track)return;if(!p.stream.getTracks().some(function(t){return t.id===track.id;})){p.stream.addTrack(track);track.addEventListener('ended',function(){var peer=screenShare.peers[name];if(!peer||peer.stream!==p.stream)return;delete screenShare.remoteVideos[name];screenShareDrop(name);screenShareRender();});}screenShare.remoteVideos[name]=p.stream;screenShareRender();};p.pc.onconnectionstatechange=function(){if(!p.pc||screenShare.peers[name]!==p)return;if(['failed','closed'].indexOf(p.pc.connectionState)>=0){delete screenShare.remoteVideos[name];screenShareDrop(name);screenShareRender();}};if(screenShare.active&&screenShare.stream)screenShare.stream.getVideoTracks().forEach(function(t){if(t.readyState==='live')p.pc.addTrack(t,screenShare.stream);});return p;}
  async function screenShareOffer(name){if(!screenShare.active)return;var p=await screenShareMakePeer(name);if(p.pc.signalingState!=='stable'||p.pc.localDescription)return;var offer=await p.pc.createOffer();await p.pc.setLocalDescription(offer);screenShareSend('offer',name,{sdp:p.pc.localDescription});}
  async function screenShareReceive(p){if(!p||p.roomId!==voiceRoom.id||!p.from||p.from===member||p.to&&p.to!==member)return;if(p.type==='presence'){if(p.active){screenShareSend('presence',p.from,{});if(screenShare.active)screenShareOffer(p.from).catch(function(){});}else{delete screenShare.remoteVideos[p.from];screenShareDrop(p.from);screenShareRender();}return;}if(p.type==='leave'){delete screenShare.remoteVideos[p.from];screenShareDrop(p.from);screenShareRender();return;}if(p.type==='offer'&&p.sdp){try{var existing=screenShare.peers[p.from];if(existing&&existing.pc&&['failed','closed'].indexOf(existing.pc.connectionState)>=0)screenShareDrop(p.from);var peer=await screenShareMakePeer(p.from);if(peer.pc.remoteDescription&&peer.pc.remoteDescription.sdp===p.sdp.sdp)return;await peer.pc.setRemoteDescription(new RTCSessionDescription(p.sdp));while(peer.pending.length)await peer.pc.addIceCandidate(peer.pending.shift());var answer=await peer.pc.createAnswer();await peer.pc.setLocalDescription(answer);screenShareSend('answer',p.from,{sdp:peer.pc.localDescription});}catch(e){screenShareMessage('Falha ao negociar a tela com '+p.from+': '+(e.message||e));}return;}if(p.type==='answer'&&p.sdp){var a=screenShare.peers[p.from];if(a&&a.pc&&!a.pc.remoteDescription){try{await a.pc.setRemoteDescription(new RTCSessionDescription(p.sdp));while(a.pending.length)await a.pc.addIceCandidate(a.pending.shift());}catch(e){screenShareMessage('Falha ao aceitar a tela de '+p.from+'.');}}return;}if(p.type==='ice'&&p.candidate){var ip=screenShare.peers[p.from];if(!ip){ip={pc:null,pending:[],stream:new MediaStream()};screenShare.peers[p.from]=ip;}var candidate=p.candidate instanceof RTCIceCandidate?p.candidate:new RTCIceCandidate(p.candidate);if(ip.pc&&ip.pc.remoteDescription){try{await ip.pc.addIceCandidate(candidate);}catch(e){}}else if(ip.pending.length<128)ip.pending.push(candidate);}}
  async function screenShareStart(){if(screenShare.active||screenShare.starting)return;screenShare.starting=true;screenShareRender();screenShareMessage('Selecione a tela ou janela que deseja compartilhar.');try{if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia)throw new Error('Este navegador não permite compartilhar a tela.');screenShare.stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15,max:24}},audio:false});screenShare.active=true;screenShare.stream.getVideoTracks().forEach(function(track){track.onended=function(){screenShareStop(true);};});screenShareMessage('Compartilhamento ativo. Áudio do sistema desativado para evitar eco.');screenShareSend('presence','',{});Object.keys(voiceRoom.participants).forEach(function(n){if(n!==member)screenShareOffer(n).catch(function(){});});}catch(e){screenShare.active=false;try{if(screenShare.stream)screenShare.stream.getTracks().forEach(function(t){t.stop();});}catch(_){}screenShare.stream=null;screenShareMessage(e&&e.name==='NotAllowedError'?'Compartilhamento cancelado.':'Não foi possível iniciar: '+(e.message||e));}finally{screenShare.starting=false;screenShareRender();}}
  function screenShareStop(sendSignal){var wasActive=screenShare.active||screenShare.starting;screenShare.active=false;screenShare.starting=false;if(sendSignal!==false&&wasActive)screenShareSend('leave','',{active:false});try{if(screenShare.stream)screenShare.stream.getTracks().forEach(function(t){t.onended=null;t.stop();});}catch(e){}screenShare.stream=null;Object.keys(screenShare.peers).forEach(screenShareDrop);Object.keys(screenShare.remoteVideos).forEach(function(n){delete screenShare.remoteVideos[n];});var room=card&&card.querySelector('.up-voice-room');if(room){var grid=room.querySelector('.up-screen-share-grid');if(grid)grid.replaceChildren();}screenShareMessage('');screenShareRender();}
function voiceRoomSend(type,to,data){if(!realtimeActive||!realtimeChannel||!member)return;try{var payload=Object.assign({roomId:voiceRoom.id,type:type,from:member,to:to||'',active:voiceRoom.active,muted:voiceRoom.muted,speakersMuted:!!voiceRoom.speakersMuted,version:CURRENT_VERSION,sessionId:voiceRoom.sessionId,at:Date.now(),sessionStartedAt:voiceRoom.sessionStartedAt||0},data||{});realtimeChannel.send({type:'broadcast',event:VOICE_ROOM_EVENT,payload:payload});if(voiceRoom.id==='upstatus-team-room-v1')realtimeChannel.send({type:'broadcast',event:VOICE_ROOM_EVENT,payload:Object.assign({},payload,{roomId:'upstatus-team-lite-room-v1'})});}catch(e){}}
function voiceRoomMessage(t){var e=card&&card.querySelector('.up-voice-message');if(e)e.textContent=t||'';}
function voiceRoomPlayCue(kind){try{var AC=window.AudioContext||window.webkitAudioContext;if(!voiceRoom.audioContext&&AC)voiceRoom.audioContext=new AC();var ctx=voiceRoom.audioContext;if(!ctx)return;if(ctx.state==='suspended')ctx.resume().catch(function(){});var notes=kind==='leave'?[620,500,360]:[480,760];var start=ctx.currentTime+.015;notes.forEach(function(freq,i){var osc=ctx.createOscillator(),gain=ctx.createGain(),at=start+i*(kind==='leave'?.105:.09),dur=kind==='leave'?.095:.115;osc.type='sine';osc.frequency.setValueAtTime(freq,at);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.065,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+dur);osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+dur+.01);});}catch(e){}}
async function voiceRoomMeasurePing(){if(!voiceRoom.active)return;var values=[];await Promise.all(Object.keys(voiceRoom.peers).map(async function(n){var p=voiceRoom.peers[n];if(!p||!p.pc||p.pc.connectionState==='closed')return;try{var stats=await p.pc.getStats();stats.forEach(function(st){if(st.type==='candidate-pair'&&(st.selected||st.nominated)&&typeof st.currentRoundTripTime==='number')values.push(st.currentRoundTripTime*1000);});}catch(e){}}));if(!voiceRoom.active)return;var next=values.length?Math.min.apply(Math,values):null;if(voiceRoom.pingMs===null&&next===null)return;if(next===null||voiceRoom.pingMs===null||Math.abs(next-voiceRoom.pingMs)>3){voiceRoom.pingMs=next;voiceRoomRender();}}

function voiceControlSyncVisibility(){if(!voiceControlBubble)return;var panelOpen=!!((card&&!card.classList.contains('hidden'))||(history&&!history.classList.contains('hidden'))||(chat&&!chat.classList.contains('hidden'))||(health&&!health.classList.contains('hidden'))||(agenda&&!agenda.classList.contains('hidden')));var room=card&&card.querySelector('.up-voice-room');var joined=!!(voiceRoom&&voiceRoom.active&&room&&!room.classList.contains('is-empty'));var show=!!(joined&&!panelOpen);voiceControlBubble.classList.toggle('show',show);voiceControlBubble.setAttribute('aria-hidden',show?'false':'true');voiceControlBubble.title='Controles da chamada';}
function voiceRoomRender(){
  var p=card&&card.querySelector('.up-voice-room');
  if(!p){voiceControlSyncVisibility();return;}
  var names=Object.keys(voiceRoom.participants).filter(function(n){return upIsAllowedMember(n)&&(n===member&&voiceRoom.active||Date.now()-voiceRoom.participants[n].at<30000);}).sort();
  if(names.length&&!voiceRoom.sessionStartedAt){var sessionCandidates=names.map(function(n){return Number((voiceRoom.participants[n]||{}).sessionStartedAt)||0;}).filter(function(t){return t>0;});voiceRoom.sessionStartedAt=sessionCandidates.length?Math.min.apply(Math,sessionCandidates):Date.now();}
  if(!names.length&&!voiceRoom.active){voiceRoom.sessionStartedAt=0;if(voiceRoom.sessionTimer){clearInterval(voiceRoom.sessionTimer);voiceRoom.sessionTimer=null;}}else if(voiceRoom.sessionStartedAt&&!voiceRoom.sessionTimer){voiceRoom.sessionTimer=setInterval(function(){voiceRoomRender();},1000);}
  p.classList.toggle('is-empty',!names.length&&!voiceRoom.active);p.classList.toggle('is-joining',!!voiceRoom.joining);p.classList.toggle('is-joined',!!voiceRoom.active);
  var st=p.querySelector('.up-voice-state');
  if(st){var stateLabel=voiceRoom.joining?'<span class="up-voice-connection is-connecting"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>Conectando...</span>':voiceRoom.active?'<span class="up-voice-connection is-connected"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9a14 14 0 0 1 18 0M6.5 12.5a8.5 8.5 0 0 1 11 0M10 16a3.2 3.2 0 0 1 4 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/></svg>Conectado</span>':names.length?names.length+' na sala':'Disponivel';if(names.length&&voiceRoom.sessionStartedAt){var elapsed=Math.max(0,Math.floor((Date.now()-voiceRoom.sessionStartedAt)/1000));stateLabel+=' <span class="up-voice-duration"> • '+String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(elapsed%60).padStart(2,'0')+'</span>';}if(voiceRoom.active&&voiceRoom.pingMs!==null&&voiceRoom.pingMs!==undefined)stateLabel+=' <span class="up-voice-ping"> • '+Math.round(voiceRoom.pingMs)+' ms</span>';if(st.innerHTML!==stateLabel)st.innerHTML=stateLabel;}
  var list=p.querySelector('.up-voice-participants');
  if(list){
    var empty=!names.length,emptyNode=list.querySelector('.up-voice-empty');
    if(empty){if(!emptyNode){list.replaceChildren();emptyNode=document.createElement('span');emptyNode.className='up-voice-empty';var emptyTitle=document.createElement('b');emptyTitle.textContent='Ninguem na chamada';var emptyDescription=document.createElement('small');emptyDescription.textContent='Entre e converse com a equipe.';emptyNode.append(emptyTitle,emptyDescription);list.appendChild(emptyNode);}}
    else{
      if(emptyNode)emptyNode.remove();
      var existing={};list.querySelectorAll('.up-voice-person[data-voice-person]').forEach(function(chip){existing[chip.getAttribute('data-voice-person')]=chip;});
      names.forEach(function(n,index){
        var x=voiceRoom.participants[n]||{},chip=existing[n];
        if(!chip){chip=document.createElement('span');chip.className='up-voice-person';chip.setAttribute('data-voice-person',n);var img=document.createElement('img');img.className='up-voice-avatar';img.setAttribute('data-voice-avatar',n);img.alt=n;var label=document.createElement('b');label.textContent=n;chip.append(img,label);}
        var img=chip.querySelector('[data-voice-avatar]');var nameLabel=chip.querySelector('b');if(!nameLabel){nameLabel=document.createElement('b');chip.appendChild(nameLabel);}if(nameLabel.textContent!==n)nameLabel.textContent=n;chip.title=n;chip.setAttribute('aria-label',n);
        if(img&&img.getAttribute('data-hydrated-name')!==n){img.setAttribute('data-hydrated-name',n);hydrateAvatar(img,n);}
        var localSpeakerMuted=(n===member&&voiceRoom.speakersMuted);var participantMuted=!!x.muted||localSpeakerMuted;chip.classList.toggle('is-speaking',!!(x.speaking&&!participantMuted));chip.classList.toggle('is-muted',participantMuted);
        var muted=chip.querySelector('.up-voice-status-muted');var muteKind=localSpeakerMuted||x.speakersMuted?'speaker':(x.muted?'mic':'');
        if(muteKind){if(!muted){muted=document.createElement('span');muted.className='up-voice-status-muted';chip.appendChild(muted);}muted.className='up-voice-status-muted '+(muteKind==='speaker'?'up-voice-speaker-muted':'up-voice-mic-muted');muted.title=muteKind==='speaker'?'udio da chamada silenciado':'Microfone mutado';muted.innerHTML=muteKind==='speaker'?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/></svg>':iconSvg('mic-off');}else if(muted)muted.remove();
        var current=list.children[index];if(current!==chip)list.insertBefore(chip,current||null);
        delete existing[n];
      });
      Object.keys(existing).forEach(function(n){existing[n].remove();});
    }
  }
  var j=p.querySelector('.up-voice-join'),m=p.querySelector('.up-voice-mute'),s=p.querySelector('.up-voice-speakers'),l=p.querySelector('.up-voice-leave'),d=p.querySelector('.up-voice-device-settings');
  if(j){j.classList.toggle('hidden',voiceRoom.active);j.disabled=voiceRoom.joining;var joinLabel=voiceRoom.joining?'Conectando...':'Entrar';if(j.textContent!==joinLabel)j.textContent=joinLabel;}
  if(d)d.classList.toggle('hidden',!voiceRoom.active);
  if(m){m.classList.toggle('hidden',!voiceRoom.active);var muteSvg=iconSvg(voiceRoom.muted?'mic-off':'mic');if(m.innerHTML!==muteSvg)m.innerHTML=muteSvg;m.title=voiceRoom.muted?'Ativar microfone':'Mutar microfone';m.classList.toggle('is-muted',voiceRoom.muted);}
  if(s){s.classList.toggle('hidden',!voiceRoom.active);s.classList.toggle('is-muted',voiceRoom.speakersMuted);s.title=voiceRoom.speakersMuted?'Ativar áudio recebido':'Silenciar áudio recebido';s.setAttribute('aria-label',s.title);var speakerSvg=voiceRoom.speakersMuted?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';if(s.innerHTML!==speakerSvg)s.innerHTML=speakerSvg;}if(l){l.classList.toggle('hidden',!voiceRoom.active);var leaveSvg=iconSvg('hangup');if(l.innerHTML!==leaveSvg)l.innerHTML=leaveSvg;}
  var speakingName=names.find(function(n){return !!(voiceRoom.participants[n]&&voiceRoom.participants[n].speaking&&!voiceRoom.participants[n].muted);});
  var speakerName=speakingName||(voiceRoom.lastSpeaker&&names.indexOf(voiceRoom.lastSpeaker)>=0?voiceRoom.lastSpeaker:(voiceRoom.active?member:(names[0]||'')));voiceRoom.currentSpeaker=speakerName||'';
  if(voiceControlAvatar&&speakerName&&voiceControlSpeakerName!==speakerName){voiceControlSpeakerName=speakerName;voiceControlAvatar.alt=speakerName;hydrateAvatar(voiceControlAvatar,speakerName);}
  if(voiceControlBubble){voiceControlBubble.classList.toggle('is-speaking',!!speakingName);voiceControlBubble.classList.toggle('is-muted',!!voiceRoom.muted);var muteBtn=voiceControlBubble.querySelector('.up-voice-control-mute');if(muteBtn){var bubbleMuteSvg=iconSvg(voiceRoom.muted?'mic-off':'mic');if(muteBtn.innerHTML!==bubbleMuteSvg)muteBtn.innerHTML=bubbleMuteSvg;muteBtn.title=voiceRoom.muted?'Ativar microfone':'Silenciar microfone';muteBtn.setAttribute('aria-label',muteBtn.title);muteBtn.classList.toggle('is-muted',voiceRoom.muted);}var speakersBtn=voiceControlBubble.querySelector('.up-voice-control-speakers');if(speakersBtn){var miniSpeakerSvg=voiceRoom.speakersMuted?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';if(speakersBtn.innerHTML!==miniSpeakerSvg)speakersBtn.innerHTML=miniSpeakerSvg;speakersBtn.title=voiceRoom.speakersMuted?'Ativar ᵤio da chamada':'Silenciar ᵤio da chamada';speakersBtn.setAttribute('aria-label',speakersBtn.title);speakersBtn.classList.toggle('is-muted',voiceRoom.speakersMuted);}var waveLevel=speakingName?Math.max(0,Math.min(1,Number((voiceRoom.participants[speakingName]||{}).level||0)/32)):0;if(voiceControlWave){voiceControlWave.style.opacity=String((speakingName?0.22:0.13)+waveLevel*(speakingName?0.68:0.07));voiceControlWave.style.setProperty('--voice-level',String(waveLevel));}}
  screenShareRender();
  voiceControlSyncVisibility();
}
function voiceRoomDrop(n){var p=voiceRoom.peers[n];if(!p)return;try{if(p.recoveryTimer)clearTimeout(p.recoveryTimer);}catch(e){}delete voiceRoom.peers[n];try{if(p.audio){p.audio.pause();p.audio.srcObject=null;p.audio.removeAttribute('src');p.audio.remove();}}catch(e){}try{if(p.audioSource)p.audioSource.disconnect();}catch(e){}try{if(p.analyser)p.analyser.disconnect();}catch(e){}try{if(p.remoteStream)p.remoteStream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});}catch(e){}try{if(p.pc){p.pc.ontrack=null;p.pc.onicecandidate=null;p.pc.onconnectionstatechange=null;p.pc.close();}}catch(e){}}
function voiceRoomApplyParticipantSignal(p){var name=String(p.from||''),current=voiceRoom.participants[name],sid=String(p.sessionId||'legacy'),sentAt=Number(p.at)||0;if(current){if(current.sessionId&&sid==='legacy')return false;if(current.sessionId&&sid!==current.sessionId&&sentAt&&current.lastSignalAt&&sentAt<current.lastSignalAt)return false;if(current.sessionId===sid&&sentAt&&current.lastSignalAt&&sentAt<current.lastSignalAt)return false;}var rec=current&&(!current.sessionId||current.sessionId===sid)?current:{};rec.at=Date.now();rec.lastSignalAt=sentAt||Date.now();rec.sessionId=sid;rec.muted=!!p.muted;rec.speakersMuted=!!p.speakersMuted;rec.sessionStartedAt=Number(p.sessionStartedAt)||Number(rec.sessionStartedAt)||0;if(!current||current.sessionId!==sid){rec.speaking=false;rec.level=0;}voiceRoom.participants[name]=rec;return true;}
function voiceRoomRemoveParticipantSignal(p){var name=String(p.from||''),current=voiceRoom.participants[name];if(!current)return;if(current.sessionId&&(!p.sessionId||String(p.sessionId)!==String(current.sessionId)))return;var sentAt=Number(p.at)||0;if(sentAt&&current.lastSignalAt&&sentAt<current.lastSignalAt)return;delete voiceRoom.participants[name];voiceRoomDrop(name);voiceRoomRender();}
function voiceRoomCandidateMatchesRemote(candidate,pc){if(!candidate||!pc||!pc.remoteDescription||!pc.remoteDescription.sdp)return false;var raw=String(candidate.candidate||''),ufrag=candidate.usernameFragment||((raw.match(/\bufrag\s+([^\s]+)/)||[])[1]);if(!ufrag)return true;var sdp=String(pc.remoteDescription.sdp),match=sdp.match(/(?:^|\r?\n)a=ice-ufrag:([^\r\n]+)/);return !match||match[1]===ufrag;}
async function voiceRoomFlushCandidates(peer){if(!peer||!peer.pc||!peer.pc.remoteDescription)return;var queued=peer.pending.splice(0);for(var i=0;i<queued.length;i++){var candidate=queued[i];if(!voiceRoomCandidateMatchesRemote(candidate,peer.pc))continue;try{await peer.pc.addIceCandidate(candidate);}catch(e){if(!/ufrag/i.test(String(e&&e.message||e)))voiceRoomMessage('Falha ao configurar candidato de áudio: '+(e.message||e));}}}
function voiceRoomScheduleRecovery(n,peer,state){if(!voiceRoom.active||!peer||voiceRoom.peers[n]!==peer||voiceRoom.recoveryTimers[n])return;var attempt=Number(voiceRoom.recoveryAttempts[n]||0);if(attempt>=5){voiceRoomMessage('Áudio com '+n+' indisponível. Aguardando nova tentativa de conexão.');voiceRoom.recoveryAttempts[n]=0;return;}voiceRoom.recoveryAttempts[n]=attempt+1;var delay=Math.min(10000,800*Math.pow(2,attempt));voiceRoom.recoveryTimers[n]=setTimeout(function(){delete voiceRoom.recoveryTimers[n];if(!voiceRoom.active||voiceRoom.peers[n]!==peer)return;voiceRoomDrop(n);if(!voiceRoom.active)return;if(String(member).localeCompare(String(n),'pt-BR')<0){voiceRoomOffer(n).catch(function(){voiceRoomMessage('Restabelecendo áudio com '+n+'...');});}else{voiceRoomSend('presence',n,{});}},delay);}
async function voiceRoomMakePeer(n){var p=voiceRoom.peers[n];if(p&&p.pc&&p.pc.signalingState!=='closed')return p;if(!voiceRoom.stream)throw new Error('Microfone não iniciado');p=p||{pc:null,pending:[],audio:null,analyser:null,audioSource:null,remoteStream:null};p.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]});p.pending=p.pending||[];p.remoteStream=p.remoteStream||new MediaStream();voiceRoom.peers[n]=p;voiceRoom.stream.getAudioTracks().forEach(function(t){if(t.readyState==='live')p.pc.addTrack(t,voiceRoom.stream);});p.pc.onicecandidate=function(e){if(e.candidate&&voiceRoom.active)voiceRoomSend('ice',n,{candidate:e.candidate});};p.pc.onconnectionstatechange=function(){if(!p.pc||voiceRoom.peers[n]!==p)return;var state=p.pc.connectionState;if(state==='failed'||state==='disconnected')voiceRoomScheduleRecovery(n,p,state);};p.pc.oniceconnectionstatechange=function(){if(!p.pc||voiceRoom.peers[n]!==p)return;var state=p.pc.iceConnectionState;if(state==='failed'||state==='disconnected')voiceRoomScheduleRecovery(n,p,state);};p.pc.ontrack=function(e){try{var track=e.track;if(!track)return;if(!p.remoteStream.getTracks().some(function(t){return t.id===track.id;}))p.remoteStream.addTrack(track);if(!p.audio){p.audio=document.createElement('audio');p.audio.autoplay=true;p.audio.playsInline=true;p.audio.setAttribute('playsinline','');p.audio.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-100px;bottom:0';document.body.appendChild(p.audio);}if(p.audio.srcObject!==p.remoteStream)p.audio.srcObject=p.remoteStream;p.audio.muted=!!voiceRoom.speakersMuted;p.audio.volume=1;voiceDeviceSettingsSetOutput(p.audio).catch(function(){});var playRemote=function(){if(!voiceRoom.active||!p.audio)return;if(voiceRoom.audioContext&&voiceRoom.audioContext.state==='suspended')voiceRoom.audioContext.resume().catch(function(){});var play=p.audio.play();if(play&&play.catch)play.catch(function(){voiceRoomMessage('O navegador bloqueou a reprodução do áudio. Clique uma vez na sala para liberar o som.');});};track.onunmute=playRemote;track.onended=function(){try{p.remoteStream.removeTrack(track);}catch(e){}};if(voiceRoom.audioContext&&!p.analyser){p.audioSource=voiceRoom.audioContext.createMediaStreamSource(p.remoteStream);p.analyser=voiceRoom.audioContext.createAnalyser();p.analyser.fftSize=512;p.audioSource.connect(p.analyser);p.levelData=new Uint8Array(p.analyser.frequencyBinCount);}playRemote();}catch(err){voiceRoomMessage('Erro ao preparar o áudio de '+n+': '+(err.message||err));}};return p;}
async function voiceRoomOffer(n){if(!voiceRoom.active||String(member).localeCompare(String(n),'pt-BR')>=0)return;var p=await voiceRoomMakePeer(n);if(p.pc.signalingState!=='stable'||p.pc.localDescription)return;var offer=await p.pc.createOffer();await p.pc.setLocalDescription(offer);voiceRoomSend('offer',n,{sdp:p.pc.localDescription});}
async function voiceRoomReceive(p){if(!p||(p.roomId!==voiceRoom.id&&p.roomId!=='upstatus-team-lite-room-v1')||!p.from||p.from===member||p.to&&p.to!==member)return;var signalKey=[p.from,p.to||'',p.type||'',p.sessionId||'',p.at||'',p.sdp&&p.sdp.type||'',p.candidate&&p.candidate.candidate||''].join('|');voiceRoom.seenSignals=voiceRoom.seenSignals||{};if(voiceRoom.seenSignals[signalKey])return;voiceRoom.seenSignals[signalKey]=Date.now();var seenSignalKeys=Object.keys(voiceRoom.seenSignals);if(seenSignalKeys.length>300)seenSignalKeys.slice(0,seenSignalKeys.length-200).forEach(function(k){delete voiceRoom.seenSignals[k];});if(p.type==='presence'){if(p.active){if(!voiceRoomApplyParticipantSignal(p))return;voiceRoomRender();if(!p.to)voiceRoomSend('presence',p.from,{});if(voiceRoom.active&&String(member).localeCompare(String(p.from),'pt-BR')<0)voiceRoomOffer(p.from).catch(function(e){voiceRoomMessage('Não foi possível iniciar áudio com '+p.from+': '+(e.message||e));});if(voiceRoom.active&&screenShare.active)screenShareOffer(p.from).catch(function(){});}else voiceRoomRemoveParticipantSignal(p);return;}if(p.type==='join'){if(p.active){if(!voiceRoomApplyParticipantSignal(p))return;if(voiceRoom.active)voiceRoomPlayCue('join');voiceRoomRender();if(voiceRoom.active&&screenShare.active)screenShareOffer(p.from).catch(function(){});}return;}if(p.type==='leave'){if(voiceRoom.active)voiceRoomPlayCue('leave');voiceRoomRemoveParticipantSignal(p);return;}if(!voiceRoom.active)return;if(p.type==='offer'&&p.sdp&&String(member).localeCompare(String(p.from),'pt-BR')>0){try{var existing=voiceRoom.peers[p.from];if(existing&&existing.pc&&(existing.pc.connectionState==='failed'||existing.pc.connectionState==='closed'||existing.pc.iceConnectionState==='failed'))voiceRoomDrop(p.from);var peer=await voiceRoomMakePeer(p.from);if(peer.pc.remoteDescription&&peer.pc.remoteDescription.sdp===p.sdp.sdp)return;await peer.pc.setRemoteDescription(new RTCSessionDescription(p.sdp));await voiceRoomFlushCandidates(peer);var answer=await peer.pc.createAnswer();await peer.pc.setLocalDescription(answer);voiceRoomSend('answer',p.from,{sdp:peer.pc.localDescription});}catch(e){voiceRoomMessage('Falha ao negociar áudio com '+p.from+': '+(e.message||e));}return;}if(p.type==='answer'&&p.sdp){var ap=voiceRoom.peers[p.from];if(ap&&ap.pc&&!ap.pc.remoteDescription){try{await ap.pc.setRemoteDescription(new RTCSessionDescription(p.sdp));await voiceRoomFlushCandidates(ap);}catch(e){voiceRoomMessage('Falha ao aceitar áudio de '+p.from+': '+(e.message||e));}}return;}if(p.type==='ice'&&p.candidate){var ip=voiceRoom.peers[p.from];if(!ip){ip={pc:null,pending:[],audio:null,analyser:null,audioSource:null,remoteStream:null};voiceRoom.peers[p.from]=ip;}var incomingCandidate=p.candidate instanceof RTCIceCandidate?p.candidate:new RTCIceCandidate(p.candidate);if(ip.pc&&ip.pc.remoteDescription){if(voiceRoomCandidateMatchesRemote(incomingCandidate,ip.pc)){try{await ip.pc.addIceCandidate(incomingCandidate);}catch(e){if(!/ufrag/i.test(String(e&&e.message||e)))voiceRoomMessage('Falha ao configurar áudio de '+p.from+': '+(e.message||e));}}}else if(ip.pending.length<128)ip.pending.push(incomingCandidate);}}

function voiceDeviceSettingsMicConstraints(id){var a={channelCount:1,echoCancellation:true,noiseSuppression:false,autoGainControl:false};if(id)a.deviceId={exact:String(id)};return {audio:a};}
async function voiceDeviceSettingsAcquireMic(id,fallback){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('Este navegador não disponibiliza acesso ao microfone.');try{return await navigator.mediaDevices.getUserMedia(voiceDeviceSettingsMicConstraints(id));}catch(e){if(id&&fallback){voiceDeviceSettings.selectedInput='';try{GM_setValue(key+'voice_input_device','');}catch(_){}return await navigator.mediaDevices.getUserMedia(voiceDeviceSettingsMicConstraints(''));}throw e;}}
function voiceDeviceSettingsStatus(msg,error){var el=voiceDeviceSettings.panel&&voiceDeviceSettings.panel.querySelector('.uvds-status');if(el){el.textContent=msg||'';el.classList.toggle('is-error',!!error);}}
function voiceDeviceSettingsDisconnectAnalyser(){try{if(voiceRoom.localAnalyserSource)voiceRoom.localAnalyserSource.disconnect();}catch(e){}try{if(voiceRoom.localAnalyser)voiceRoom.localAnalyser.disconnect();}catch(e){}voiceRoom.localAnalyserSource=null;voiceRoom.localAnalyser=null;voiceRoom.localLevelData=null;}
function voiceDeviceSettingsRefreshAnalyser(){if(!voiceRoom.audioContext||!voiceRoom.stream)return;voiceDeviceSettingsDisconnectAnalyser();voiceRoom.localAnalyser=voiceRoom.audioContext.createAnalyser();voiceRoom.localAnalyser.fftSize=512;voiceRoom.localLevelData=new Uint8Array(voiceRoom.localAnalyser.frequencyBinCount);voiceRoom.localAnalyserSource=voiceRoom.audioContext.createMediaStreamSource(voiceRoom.stream);voiceRoom.localAnalyserSource.connect(voiceRoom.localAnalyser);}
async function voiceDeviceSettingsSwitchMic(id){if(!voiceRoom.active||!voiceRoom.stream)return;var next=await voiceDeviceSettingsAcquireMic(id,false),track=next.getAudioTracks()[0];if(!track){next.getTracks().forEach(function(t){t.stop();});throw new Error('O microfone selecionado não forneceu áudio.');}track.enabled=!voiceRoom.muted;var old=voiceRoom.stream,changed=[];try{var names=Object.keys(voiceRoom.peers||{});for(var i=0;i<names.length;i++){var peer=voiceRoom.peers[names[i]],pc=peer&&peer.pc;if(!pc||pc.signalingState==='closed')continue;var senders=pc.getSenders?pc.getSenders():[],sender=senders.find(function(x){return x&&x.track&&x.track.kind==='audio';});if(sender){var previous=sender.track;await sender.replaceTrack(track);changed.push({sender:sender,track:previous});}}voiceRoom.stream=next;voiceDeviceSettingsRefreshAnalyser();old.getTracks().forEach(function(t){try{t.stop();}catch(e){}});}catch(e){for(var j=changed.length-1;j>=0;j--){try{if(changed[j].track)await changed[j].sender.replaceTrack(changed[j].track);}catch(_){}}next.getTracks().forEach(function(t){try{t.stop();}catch(_){}});voiceRoom.stream=old;try{voiceDeviceSettingsRefreshAnalyser();}catch(_){}throw e;}}
function voiceDeviceSettingsSupportsOutput(){return typeof HTMLMediaElement!=='undefined'&&HTMLMediaElement.prototype&&typeof HTMLMediaElement.prototype.setSinkId==='function';}
async function voiceDeviceSettingsSetOutput(audio,id){if(!audio||typeof audio.setSinkId!=='function')return false;await audio.setSinkId((typeof id==='string'?id:voiceDeviceSettings.selectedOutput)||'');return true;}
async function voiceDeviceSettingsApplyOutput(id){var selected=typeof id==='string'?id:voiceDeviceSettings.selectedOutput;var tasks=[];Object.keys(voiceRoom.peers||{}).forEach(function(n){var audio=voiceRoom.peers[n]&&voiceRoom.peers[n].audio;if(audio)tasks.push(voiceDeviceSettingsSetOutput(audio,selected));});await Promise.all(tasks);}
function voiceDeviceSettingsStopMonitor(silent){voiceDeviceSettings.monitorRequestId++;var m=voiceDeviceSettings.monitor||{};if(m.raf)cancelAnimationFrame(m.raf);try{if(m.source)m.source.disconnect();}catch(e){}try{if(m.gain)m.gain.disconnect();}catch(e){}try{if(m.analyser)m.analyser.disconnect();}catch(e){}try{if(m.stream)m.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}try{if(m.context&&m.context.state!=='closed')m.context.close();}catch(e){}voiceDeviceSettings.monitor={stream:null,context:null,source:null,gain:null,analyser:null,raf:0};var p=voiceDeviceSettings.panel,b=p&&p.querySelector('.uvds-monitor'),fill=p&&p.querySelector('.uvds-meter-fill'),label=p&&p.querySelector('.uvds-meter-label');if(b){b.disabled=false;b.textContent='Ouvir minha voz';b.classList.remove('is-active');}if(fill)fill.style.width='0%';if(label)label.textContent='Aguardando teste';if(!silent)voiceDeviceSettingsStatus('Teste encerrado.');}
async function voiceDeviceSettingsStartMonitor(){var p=voiceDeviceSettings.panel,b=p&&p.querySelector('.uvds-monitor');voiceDeviceSettingsStopMonitor(true);var id=++voiceDeviceSettings.monitorRequestId;if(b){b.disabled=true;b.textContent='Iniciando teste...';}voiceDeviceSettingsStatus('Solicitando acesso ao microfone...');try{var m=voiceDeviceSettings.monitor,AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('Este navegador não oferece suporte ao teste de áudio.');m.context=new AC();if(m.context.state==='suspended')await m.context.resume();m.stream=await voiceDeviceSettingsAcquireMic(voiceDeviceSettings.selectedInput,false);if(id!==voiceDeviceSettings.monitorRequestId){m.stream.getTracks().forEach(function(t){t.stop();});return;}m.source=m.context.createMediaStreamSource(m.stream);m.analyser=m.context.createAnalyser();m.analyser.fftSize=512;m.gain=m.context.createGain();m.gain.gain.value=.25;m.source.connect(m.analyser);m.source.connect(m.gain);m.gain.connect(m.context.destination);var data=new Uint8Array(m.analyser.fftSize),tick=function(){var now=voiceDeviceSettings.monitor;if(!now.analyser)return;now.analyser.getByteTimeDomainData(data);var sum=0;for(var i=0;i<data.length;i++){var v=(data[i]-128)/128;sum+=v*v;}var level=Math.max(0,Math.min(100,Math.round(Math.sqrt(sum/data.length)*300)));var meter=voiceDeviceSettings.panel&&voiceDeviceSettings.panel.querySelector('.uvds-meter-fill'),txt=voiceDeviceSettings.panel&&voiceDeviceSettings.panel.querySelector('.uvds-meter-label');if(meter)meter.style.width=level+'%';if(txt)txt.textContent=level<2?'Sem sinal detectável':level<12?'Sinal baixo':level<65?'Sinal normal':'Sinal forte';now.raf=requestAnimationFrame(tick);};tick();if(b){b.disabled=false;b.textContent='Parar retorno da voz';b.classList.add('is-active');}voiceDeviceSettingsStatus('Você está ouvindo o retorno do microfone. Esse áudio é local e não é enviado à equipe.');await voiceDeviceSettingsRefreshDevices();}catch(e){voiceDeviceSettingsStopMonitor(true);if(b){b.disabled=false;b.textContent='Ouvir minha voz';}voiceDeviceSettingsStatus('Não foi possível iniciar o teste: '+(e&&e.message||e),true);}}
async function voiceDeviceSettingsRefreshDevices(){var p=voiceDeviceSettings.panel;if(!p||!navigator.mediaDevices||!navigator.mediaDevices.enumerateDevices)return;var input=p.querySelector('.uvds-input'),output=p.querySelector('.uvds-output');try{var ds=await navigator.mediaDevices.enumerateDevices(),ins=ds.filter(function(d){return d.kind==='audioinput';}),outs=ds.filter(function(d){return d.kind==='audiooutput';});var fill=function(sel,list,title,selected){var prev=sel.value;sel.replaceChildren();var first=document.createElement('option');first.value='';first.textContent='Padrão do sistema';sel.appendChild(first);list.forEach(function(d,i){var o=document.createElement('option');o.value=d.deviceId;o.textContent=d.label||title+' '+(i+1)+' (nome não informado)';sel.appendChild(o);});var wanted=selected||prev||'';sel.value=list.some(function(d){return d.deviceId===wanted;})?wanted:'';};if(voiceDeviceSettings.selectedInput&&!ins.some(function(d){return d.deviceId===voiceDeviceSettings.selectedInput;})){voiceDeviceSettings.selectedInput='';try{GM_setValue(key+'voice_input_device','');}catch(_){}}if(voiceDeviceSettings.selectedOutput&&!outs.some(function(d){return d.deviceId===voiceDeviceSettings.selectedOutput;})){voiceDeviceSettings.selectedOutput='';try{GM_setValue(key+'voice_output_device','');}catch(_){}}fill(input,ins,'Microfone',voiceDeviceSettings.selectedInput);fill(output,outs,'Saída',voiceDeviceSettings.selectedOutput);output.disabled=!voiceDeviceSettingsSupportsOutput();var info=p.querySelector('.uvds-output-info');if(info)info.textContent=voiceDeviceSettingsSupportsOutput()?'Aplicada aos áudios recebidos.':'Este navegador não oferece seleção de saída. Será usado o padrão do sistema.';if(!ins.some(function(d){return !!d.label;}))voiceDeviceSettingsStatus('Os nomes dos dispositivos aparecem após liberar o acesso ao microfone.');}catch(e){voiceDeviceSettingsStatus('Não foi possível listar os dispositivos: '+(e&&e.message||e),true);}}
function voiceDeviceSettingsClosePanel(){var p=voiceDeviceSettings.panel;if(!p)return;p.classList.remove('is-open');p.setAttribute('aria-hidden','true');voiceDeviceSettingsStopMonitor(true);document.querySelectorAll('.up-voice-device-settings,.up-voice-control-settings').forEach(function(b){b.classList.remove('is-active');});}
function voiceDeviceSettingsEnsurePanel(){if(voiceDeviceSettings.panel&&voiceDeviceSettings.panel.isConnected)return voiceDeviceSettings.panel;if(!root)return null;if(!document.getElementById('upstatus-voice-device-settings-style')){var style=document.createElement('style');style.id='upstatus-voice-device-settings-style';style.textContent='.up-voice-device-panel{display:none;position:fixed;right:22px;bottom:86px;z-index:2147483647;width:350px;max-width:calc(100vw - 28px);box-sizing:border-box;border:1px solid rgba(112,137,168,.42);border-radius:16px;background:linear-gradient(145deg,#172335,#101a29);color:#eef4fc;font:13px/1.45 Segoe UI,Arial,sans-serif;box-shadow:0 18px 46px rgba(0,0,0,.42);overflow:hidden}.up-voice-device-panel.is-open{display:block!important}.up-voice-device-panel .uvds-head{display:flex;align-items:center;justify-content:space-between;padding:14px 15px;border-bottom:1px solid rgba(126,150,178,.2);font-size:14px;font-weight:800}.up-voice-device-panel .uvds-head-title{display:flex;align-items:center;gap:9px}.up-voice-device-panel .uvds-head-title svg{width:18px;height:18px;stroke:currentColor;fill:none}.up-voice-device-panel .uvds-close{width:28px;height:28px;border:0;border-radius:8px;background:transparent;color:inherit;font-size:20px;cursor:pointer}.up-voice-device-panel .uvds-body{padding:14px 15px 15px}.up-voice-device-panel .uvds-field{display:block;margin:0 0 13px}.up-voice-device-panel .uvds-field>span{display:block;margin-bottom:6px;font-weight:700}.up-voice-device-panel select{display:block;width:100%;height:37px;padding:0 10px;border-radius:9px;border:1px solid #43536a;background:#202d40;color:#f2f6fc;font:12px Segoe UI,Arial,sans-serif}.up-voice-device-panel select:disabled{opacity:.55;cursor:not-allowed}.up-voice-device-panel .uvds-info,.up-voice-device-panel .uvds-meter-label{display:block;margin-top:5px;color:#9eafc5;font-size:11px}.up-voice-device-panel .uvds-divider{height:1px;background:rgba(126,150,178,.2);margin:14px 0}.up-voice-device-panel .uvds-test-title{font-weight:800;margin-bottom:7px}.up-voice-device-panel .uvds-meter{height:8px;border-radius:99px;background:#354258;overflow:hidden}.up-voice-device-panel .uvds-meter-fill{height:100%;width:0;background:linear-gradient(90deg,#20bd8a,#4ade80);border-radius:inherit;transition:width .08s linear}.up-voice-device-panel .uvds-monitor{display:flex;align-items:center;justify-content:center;width:100%;min-height:38px;margin-top:11px;padding:8px 12px;border:1px solid rgba(46,211,188,.55);border-radius:10px;background:rgba(14,143,132,.22);color:#b9fff2;font:700 12px Segoe UI,Arial,sans-serif;cursor:pointer}.up-voice-device-panel .uvds-monitor.is-active{background:#0b826e;color:#fff}.up-voice-device-panel .uvds-warning{margin:11px 0 0;color:#d4b77c;font-size:11px}.up-voice-device-panel .uvds-status{margin-top:12px;padding:8px 9px;border-radius:8px;background:rgba(117,141,170,.12);color:#b7c7d9;font-size:11px;min-height:16px}.up-voice-device-panel .uvds-status.is-error{color:#ff9da9;background:rgba(181,54,77,.14)}.up-voice-device-panel .uvds-foot{margin-top:10px;color:#8fa1b8;font-size:10px}#upstatus-root .up-voice-actions .up-voice-device-settings{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:34px!important;height:34px!important;min-width:34px!important;padding:0!important}#upstatus-root .up-voice-actions button.up-voice-device-settings.hidden{display:none!important}#upstatus-root .up-voice-control-bubble .up-voice-control-settings{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;flex:0 0 38px!important;box-sizing:border-box!important;padding:0!important}#upstatus-root .up-voice-actions .up-voice-device-settings svg,#upstatus-root .up-voice-control-bubble .up-voice-control-settings svg{display:block!important;width:17px!important;height:17px!important;stroke:currentColor!important;color:inherit!important}#upstatus-root.up-theme-light .up-voice-device-panel{background:linear-gradient(145deg,#fff,#f2f6fb)!important;border-color:#c5d6e8!important;color:#17263a!important;box-shadow:0 16px 38px rgba(26,48,77,.2)!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-head{border-bottom-color:#d8e2ee!important}#upstatus-root.up-theme-light .up-voice-device-panel select{background:#fff!important;border-color:#c4d2e2!important;color:#1d2c41!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-info,#upstatus-root.up-theme-light .up-voice-device-panel .uvds-meter-label,#upstatus-root.up-theme-light .up-voice-device-panel .uvds-foot{color:#60728a!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-divider{background:#d8e2ee!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-meter{background:#dbe5ef!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-monitor{background:#e1f8f2!important;border-color:#8bd8c9!important;color:#087c67!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-monitor.is-active{background:#0b826e!important;color:#fff!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-warning{color:#916c27!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-status{background:#e9eff6!important;color:#52647c!important}#upstatus-root.up-theme-light .up-voice-device-panel .uvds-status.is-error{background:#fff0f2!important;color:#b4233d!important}#upstatus-root.up-theme-light .up-voice-actions button svg,#upstatus-root.up-theme-light .up-voice-control-bubble button svg{display:block!important;width:16px!important;height:16px!important;stroke:currentColor!important;color:inherit!important}#upstatus-root.up-theme-light .up-voice-actions .up-voice-device-settings,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-settings{background:#dbe6f4!important;border:1px solid #c5d4e6!important;color:#233047!important}#upstatus-root .up-voice-actions .up-voice-device-settings .up-icon{width:17px!important;height:17px!important}#upstatus-root .up-voice-control-bubble .up-voice-control-settings .up-icon{width:17px!important;height:17px!important}#upstatus-root.up-theme-light .up-voice-actions .up-voice-device-settings .up-icon{width:17px!important;height:17px!important}#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-settings .up-icon{width:17px!important;height:17px!important}';(document.head||document.documentElement).appendChild(style);}var p=document.createElement('div');p.className='up-voice-device-panel';p.setAttribute('role','dialog');p.setAttribute('aria-modal','false');p.setAttribute('aria-label','Configurações de áudio da chamada');p.setAttribute('aria-hidden','true');p.innerHTML='<div class="uvds-head"><div class="uvds-head-title"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.6h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.6H21a1.7 1.7 0 0 0-1.6 1z"/></svg> Dispositivos da chamada</div><button type="button" class="uvds-close" aria-label="Fechar configurações">×</button></div><div class="uvds-body"><label class="uvds-field"><span>Microfone</span><select class="uvds-input"><option value="">Padrão do sistema</option></select><small class="uvds-info">Usado na próxima chamada e pode ser alterado durante uma conversa.</small></label><label class="uvds-field"><span>Saída de áudio</span><select class="uvds-output"><option value="">Padrão do sistema</option></select><small class="uvds-info uvds-output-info">A saída escolhida será usada nos áudios recebidos.</small></label><div class="uvds-divider"></div><div class="uvds-test-title">Teste do microfone</div><div class="uvds-meter"><div class="uvds-meter-fill"></div></div><small class="uvds-meter-label">Aguardando teste</small><button type="button" class="uvds-monitor">Ouvir minha voz</button><p class="uvds-warning">Use fones de ouvido para evitar eco ou microfonia. O retorno é local e não é enviado à equipe.</p><div class="uvds-status" role="status" aria-live="polite">Selecione seus dispositivos de áudio.</div><div class="uvds-foot">A lista depende das permissões do navegador.</div></div>';root.appendChild(p);voiceDeviceSettings.panel=p;p.querySelector('.uvds-close').onclick=function(e){e.preventDefault();e.stopPropagation();voiceDeviceSettingsClosePanel();};p.querySelector('.uvds-input').onchange=async function(){var next=this.value||'',previous=voiceDeviceSettings.selectedInput;voiceDeviceSettingsStopMonitor(true);if(voiceRoom.active){this.disabled=true;voiceDeviceSettingsStatus('Trocando o microfone sem encerrar a chamada...');try{await voiceDeviceSettingsSwitchMic(next);voiceDeviceSettings.selectedInput=next;GM_setValue(key+'voice_input_device',next);voiceDeviceSettingsStatus('Microfone alterado. A chamada continua ativa.');}catch(e){this.value=previous;voiceDeviceSettingsStatus('Não foi possível trocar o microfone: '+(e&&e.message||e),true);}finally{this.disabled=false;}}else{voiceDeviceSettings.selectedInput=next;GM_setValue(key+'voice_input_device',next);voiceDeviceSettingsStatus('Microfone salvo para a próxima chamada.');}await voiceDeviceSettingsRefreshDevices();};p.querySelector('.uvds-output').onchange=async function(){var next=this.value||'',previous=voiceDeviceSettings.selectedOutput;this.disabled=true;voiceDeviceSettingsStatus('Aplicando a saída de áudio...');try{await voiceDeviceSettingsApplyOutput(next);voiceDeviceSettings.selectedOutput=next;GM_setValue(key+'voice_output_device',next);voiceDeviceSettingsStatus('Saída de áudio atualizada.');}catch(e){try{await voiceDeviceSettingsApplyOutput(previous);}catch(_){}this.value=previous;voiceDeviceSettingsStatus('Não foi possível selecionar essa saída: '+(e&&e.message||e),true);}finally{this.disabled=!voiceDeviceSettingsSupportsOutput();}};p.querySelector('.uvds-monitor').onclick=function(e){e.preventDefault();e.stopPropagation();if(voiceDeviceSettings.monitor&&voiceDeviceSettings.monitor.stream)voiceDeviceSettingsStopMonitor(false);else voiceDeviceSettingsStartMonitor();};if(navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&!voiceDeviceSettings.deviceChangeHandler){voiceDeviceSettings.deviceChangeHandler=function(){if(voiceDeviceSettings.panel&&voiceDeviceSettings.panel.classList.contains('is-open'))voiceDeviceSettingsRefreshDevices();};navigator.mediaDevices.addEventListener('devicechange',voiceDeviceSettings.deviceChangeHandler);}
 document.addEventListener('click',function(e){var panel=voiceDeviceSettings.panel;if(!panel||!panel.classList.contains('is-open'))return;var target=e.target;if(panel.contains(target))return;if(target&&target.closest&&target.closest('.up-voice-device-settings,.up-voice-control-settings'))return;voiceDeviceSettingsClosePanel();}); document.addEventListener('keydown',function(e){if(e.key==='Escape'&&voiceDeviceSettings.panel&&voiceDeviceSettings.panel.classList.contains('is-open'))voiceDeviceSettingsClosePanel();});return p;}
function voiceDeviceSettingsTogglePanel(){var p=voiceDeviceSettingsEnsurePanel();if(!p)return;if(p.classList.contains('is-open')){voiceDeviceSettingsClosePanel();return;}p.classList.add('is-open');p.setAttribute('aria-hidden','false');document.querySelectorAll('.up-voice-device-settings,.up-voice-control-settings').forEach(function(b){b.classList.add('is-active');});voiceDeviceSettingsStatus('Preparando a lista de dispositivos...');voiceDeviceSettingsRefreshDevices();voiceDeviceSettingsApplyOutput().catch(function(){});}

async function voiceRoomJoin(){if(voiceRoom.active||voiceRoom.joining)return;if(!realtimeActive||!realtimeChannel){voiceRoomMessage('A conexão da sala ainda está sendo preparada. Tente novamente em alguns segundos.');return;}voiceRoom.joining=true;voiceRoom.pingMs=null;voiceRoomRender();voiceRoomMessage('');try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('Este navegador não disponibiliza acesso ao microfone.');voiceDeviceSettingsStopMonitor(true);voiceRoom.stream=await voiceDeviceSettingsAcquireMic(voiceDeviceSettings.selectedInput,true);var roomHadParticipants=Object.keys(voiceRoom.participants).some(function(n){return Date.now()-voiceRoom.participants[n].at<16000;});if(!roomHadParticipants)voiceRoom.sessionStartedAt=Date.now();voiceRoom.muted=false;voiceRoom.active=true;voiceRoom.participants[member]={at:Date.now(),muted:false,speaking:false,sessionStartedAt:voiceRoom.sessionStartedAt};voiceRoomPlayCue('join');voiceRoomSend('join','',{});voiceRoomSend('presence','',{});if(!voiceRoom.audioContext){var AC=window.AudioContext||window.webkitAudioContext;if(AC)voiceRoom.audioContext=new AC();}if(voiceRoom.audioContext&&voiceRoom.audioContext.state==='suspended')await voiceRoom.audioContext.resume();if(voiceRoom.audioContext)voiceDeviceSettingsRefreshAnalyser();voiceRoom.levelTimer=setInterval(function(){var changed=false;Object.keys(voiceRoom.participants).forEach(function(n){var x=voiceRoom.participants[n];if(!x)return;var analyser=n===member?voiceRoom.localAnalyser:(voiceRoom.peers[n]&&voiceRoom.peers[n].analyser),data=n===member?voiceRoom.localLevelData:(voiceRoom.peers[n]&&voiceRoom.peers[n].levelData);if(x.muted||!analyser||!data){if(x.speaking){x.speaking=false;changed=true;}return;}analyser.getByteFrequencyData(data);var sum=0;for(var i=0;i<data.length;i++)sum+=data[i];var level=sum/data.length;x.level=level;var speaking=level>8;if(speaking)voiceRoom.lastSpeaker=n;if(x.speaking!==speaking){x.speaking=speaking;changed=true;}});if(changed)voiceRoomRender();else if(voiceControlWave&&voiceRoom.currentSpeaker){var liveLevel=Number((voiceRoom.participants[voiceRoom.currentSpeaker]||{}).level||0),liveSpeaking=!!(voiceRoom.participants[voiceRoom.currentSpeaker]&&voiceRoom.participants[voiceRoom.currentSpeaker].speaking&&!voiceRoom.participants[voiceRoom.currentSpeaker].muted),normalized=Math.max(0,Math.min(1,liveLevel/32));voiceControlWave.style.opacity=String((liveSpeaking?0.22:0.13)+normalized*(liveSpeaking?0.68:0.07));voiceControlWave.style.setProperty('--voice-level',String(normalized));}},160);voiceRoom.timer=setInterval(function(){voiceRoomSend('presence','',{});Object.keys(voiceRoom.participants).forEach(function(n){if(n!==member&&Date.now()-voiceRoom.participants[n].at>30000){delete voiceRoom.participants[n];voiceRoomDrop(n);}});voiceRoomRender();},4000);if(voiceRoom.pingTimer)clearInterval(voiceRoom.pingTimer);voiceRoom.pingTimer=setInterval(function(){voiceRoomMeasurePing();},2500);voiceRoomMeasurePing();voiceRoomMessage('');Object.keys(voiceRoom.participants).forEach(function(n){if(n!==member)voiceRoomOffer(n).catch(function(e){voiceRoomMessage('Não foi possível conectar com '+n+': '+(e.message||e));});});}catch(e){voiceDeviceSettingsStopMonitor(true);voiceDeviceSettingsDisconnectAnalyser();try{if(voiceRoom.stream)voiceRoom.stream.getTracks().forEach(function(t){t.stop();});}catch(_){}voiceRoom.stream=null;voiceRoom.active=false;delete voiceRoom.participants[member];voiceRoomMessage((e&&e.name==='NotAllowedError'?'Permita o acesso ao microfone nas configurações do navegador. ':e&&e.name==='NotFoundError'?'Nenhum microfone foi encontrado. ':'Falha ao entrar na sala: ')+(e.message||'erro desconhecido'));}finally{voiceRoom.joining=false;voiceRoomRender();}}
function voiceRoomToggleSpeakers(){if(!voiceRoom.active)return;voiceRoom.speakersMuted=!voiceRoom.speakersMuted;voiceRoom.muted=voiceRoom.speakersMuted;if(voiceRoom.stream)voiceRoom.stream.getAudioTracks().forEach(function(t){t.enabled=!voiceRoom.muted;});if(voiceRoom.participants[member]){voiceRoom.participants[member].muted=voiceRoom.muted;if(voiceRoom.muted)voiceRoom.participants[member].speaking=false;}Object.keys(voiceRoom.peers).forEach(function(n){var p=voiceRoom.peers[n];if(p&&p.audio)p.audio.muted=voiceRoom.speakersMuted;});voiceRoomSend('presence','',{});voiceRoomRender();}
function voiceRoomMute(){if(!voiceRoom.active||!voiceRoom.stream)return;voiceRoom.muted=!voiceRoom.muted;voiceRoom.stream.getAudioTracks().forEach(function(t){t.enabled=!voiceRoom.muted;});if(voiceRoom.participants[member]){voiceRoom.participants[member].muted=voiceRoom.muted;if(voiceRoom.muted)voiceRoom.participants[member].speaking=false;}voiceRoomSend('presence','',{});voiceRoomRender();}
function voiceRoomLeave(){voiceDeviceSettingsStopMonitor(true);voiceDeviceSettingsDisconnectAnalyser();screenShareStop(true);var wasActive=voiceRoom.active;voiceRoom.active=false;voiceRoom.joining=false;Object.keys(voiceRoom.recoveryTimers||{}).forEach(function(n){clearTimeout(voiceRoom.recoveryTimers[n]);});voiceRoom.recoveryTimers={};voiceRoom.recoveryAttempts={};if(wasActive){voiceRoomPlayCue('leave');voiceRoomSend('leave','',{active:false});}if(voiceRoom.timer)clearInterval(voiceRoom.timer);if(voiceRoom.levelTimer)clearInterval(voiceRoom.levelTimer);if(voiceRoom.pingTimer)clearInterval(voiceRoom.pingTimer);voiceRoom.timer=null;voiceRoom.levelTimer=null;voiceRoom.pingTimer=null;voiceRoom.pingMs=null;Object.keys(voiceRoom.peers).forEach(function(n){voiceRoomDrop(n);});try{if(voiceRoom.stream)voiceRoom.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}voiceRoom.stream=null;voiceRoom.muted=false;delete voiceRoom.participants[member];voiceRoomRender();voiceRoomMessage('')}
window.addEventListener('pagehide',function(){try{voiceRoomLeave();}catch(e){}});

  // Controle global do ringtone: evita áudio órfão quando há mais de uma instância do userscript na página.
  var upRingtoneGlobal=window.__upstatusRingtoneGlobal||(window.__upstatusRingtoneGlobal={generation:0,sources:[],gains:[]});
  // Coordenação do ringtone entre instâncias/contextos do UpStatus.
  // A chamada real pode ser recebida por mais de um contexto da mesma página.
  var UP_RINGTONE_CHANNEL='__UPSTATUS_RINGTONE_CHANNEL__';
  var upCallInstanceId='up-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
  var upRingtoneChannel=null;
  var upRingtoneStorageKey='__UPSTATUS_RINGTONE_STORAGE_KEY__';
  function callHandleRemoteRingtoneStop(payload){
    try{
      var p=payload&&payload.detail?payload.detail:payload;
      if(!p||p.type!=='stop'||!p.callId)return;
      if(String(p.instanceId||'')===upCallInstanceId)return;
      if(!upCall.callId||String(p.callId)!==String(upCall.callId))return;
      callStopRingtone(false);
    }catch(e){}
  }
  function callInitRingtoneChannel(){
    if(upRingtoneChannel||typeof BroadcastChannel==='undefined')return;
    try{
      upRingtoneChannel=new BroadcastChannel(UP_RINGTONE_CHANNEL);
      upRingtoneChannel.onmessage=function(e){callHandleRemoteRingtoneStop(e&&e.data);};
    }catch(e){upRingtoneChannel=null;}
  }
  function callBroadcastRingtoneStop(callId,reason){
    if(!callId)return;
    var payload={type:'stop',callId:String(callId),reason:String(reason||'lifecycle'),instanceId:upCallInstanceId,at:Date.now()};
    try{
      document.dispatchEvent(new CustomEvent('UPSTATUS_RINGTONE_STOP',{detail:payload}));
    }catch(e){}
    try{
      if(!upRingtoneChannel)callInitRingtoneChannel();
      if(upRingtoneChannel)upRingtoneChannel.postMessage(payload);
    }catch(e){}
    try{
      localStorage.setItem(upRingtoneStorageKey,JSON.stringify(payload));
    }catch(e){}
  }
  document.addEventListener('UPSTATUS_RINGTONE_STOP',function(e){callHandleRemoteRingtoneStop(e);});
  window.addEventListener('storage',function(e){
    if(e.key!==upRingtoneStorageKey||!e.newValue)return;
    try{callHandleRemoteRingtoneStop(JSON.parse(e.newValue));}catch(err){}
  });
  callInitRingtoneChannel();
  var chatPresence={};
  function setupFaviconBadge(){
    try{
      var links=[].slice.call(document.querySelectorAll('link[rel~="icon"]'));
      var link=links[0]||null;
      if(!link&&document.head){link=document.createElement('link');link.rel='icon';document.head.appendChild(link);}
      if(!link||faviconState.link)return;
      faviconState.link=link;
      faviconState.originalHref=link.href||location.origin+'/favicon.ico';
      try{
        fetch(faviconState.originalHref,{credentials:'same-origin',cache:'force-cache'})
          .then(function(r){if(!r.ok)throw new Error('Favicon original indisponível');return r.blob();})
          .then(function(blob){return new Promise(function(resolve,reject){var fr=new FileReader();fr.onload=function(){resolve(fr.result);};fr.onerror=reject;fr.readAsDataURL(blob);});})
          .then(function(data){faviconState.originalData=String(data||'');if(faviconState.count>0)setFaviconBadge(true);})
          .catch(function(){});
      }catch(e){}
    }catch(e){}
  }
  function faviconBadgeHref(){
    var src=faviconState.originalData||faviconState.originalHref||location.origin+'/favicon.ico';
    src=String(src).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    var label=faviconState.count>99?'99+':String(Math.max(0,faviconState.count));
    var fontSize=label.length>=3?48:label.length===2?54:58;
    var textWidth=label.length>=3?60:label.length===2?56:42;
    var red=faviconState.pulse?'#f02f49':'#d91f3b';
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">'+
      '<rect x="1" y="1" width="62" height="62" rx="15" fill="'+red+'"/>'+
      '<image href="'+src+'" x="7" y="7" width="50" height="50" opacity=".12" preserveAspectRatio="xMidYMid meet"/>'+
      '<text x="32" y="48" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="'+fontSize+'" font-weight="900" textLength="'+textWidth+'" lengthAdjust="spacingAndGlyphs" fill="#fff" stroke="#94152e" stroke-width="1.1" paint-order="stroke" stroke-linejoin="round">'+label+'</text>'+
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  function setFaviconBadge(show){try{if(faviconState.link)faviconState.link.href=show?faviconBadgeHref():faviconState.originalHref;}catch(e){}}
  function updateFaviconNotification(count){
    faviconState.count=Math.max(0,Math.floor(Number(count)||0));
    if(!faviconState.count){
      if(faviconState.blinkTimer){clearInterval(faviconState.blinkTimer);faviconState.blinkTimer=null;}
      faviconState.on=false;faviconState.pulse=false;setFaviconBadge(false);return;
    }
    faviconState.on=true;
    if(!faviconState.blinkTimer){
      faviconState.pulse=false;
      faviconState.blinkTimer=setInterval(function(){faviconState.pulse=!faviconState.pulse;setFaviconBadge(true);},1100);
    }
    setFaviconBadge(true);
  }
  function initFaviconWatcher(){setupFaviconBadge();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initFaviconWatcher,{once:true});
  else initFaviconWatcher();

  // Backend cloud: substitui qualquer endereço antigo salvo no Tampermonkey.
  GM_setValue(key+'server',CLOUD_SERVER);
  var token=GM_getValue(key+'token','');
  var member=GM_getValue(key+'member','');
  var lastMember=GM_getValue(key+'last_member','Ricardo')||'Ricardo';
  var role=GM_getValue(key+'role','implementation_user'),canManageAllRepositories=false;
  var chatReconnectTimer=null,chatLoading=false,chatForceFullQueued=false,typingPolling=false,remotePolling=false,refreshing=false,readSentKey='',chatFastSince='';
  var chatForceScrollBottom=false,chatOpenScrollUntil=0,chatPendingInitialScroll=false,chatUserScrollInterruptedUntil=0,pendingChatNotificationMessages=[],chatScrollObserver=null,chatScrollObservedList=null,chatLightbox=null,chatHasUnreadBelow=false;
  var remoteResultCache={},remoteResultWaiters={};
  var UpNativeNotification=(window.__upstatusNativeNotification || (typeof Notification!=='undefined'?Notification:null));

  function installPageBridge(){
    if(document.documentElement && document.getElementById('upstatus-page-bridge')) return;
    var s=document.createElement('script');
    s.id='upstatus-page-bridge';
    s.textContent=`(function(){
      if(window.__upstatusBridgeInstalled)return;
      window.__upstatusBridgeInstalled=true;
      // Silencia SOMENTE as notificações nativas do próprio Sale Smartly.
      // O UpStatus cria suas notificações pelo evento UPSTATUS_EXTERNAL_NOTIFICATION,
      // usando a Notification nativa salva aqui, então elas continuam aparecendo.
      try{
        var NativeNotification=window.Notification;
        if(NativeNotification && !window.__upstatusNativeNotification){
          window.__upstatusNativeNotification=NativeNotification;
          function SilentSaleSmartlyNotification(title,options){
            var chatOpen=false;
            try{var chatEl=document.getElementById('upstatus-chat');chatOpen=!!(chatEl&&!chatEl.classList.contains('hidden'));}catch(e){}
            this.title=String(title||'');
            this.body=options&&options.body||'';
            this.tag=options&&options.tag||'';
            this.data=options&&options.data;
            this.onclick=null; this.onclose=null; this.onshow=null;
            this.close=function(){try{if(this.onclose)this.onclose();}catch(e){}};
            this.__upstatusSuppressed=chatOpen;
          }
          try{Object.defineProperty(SilentSaleSmartlyNotification,'permission',{configurable:true,get:function(){return NativeNotification.permission;}})}catch(e){}
          SilentSaleSmartlyNotification.requestPermission=function(){return NativeNotification.requestPermission.apply(NativeNotification,arguments);};
          SilentSaleSmartlyNotification.__upstatusSilent=true;
          window.Notification=SilentSaleSmartlyNotification;
        }
        try{
          if(window.ServiceWorkerRegistration && ServiceWorkerRegistration.prototype && ServiceWorkerRegistration.prototype.showNotification){
            ServiceWorkerRegistration.prototype.showNotification=function(){return Promise.resolve();};
          }
        }catch(e){}
        document.addEventListener('UPSTATUS_EXTERNAL_NOTIFICATION',function(ev){
          try{
            var d=ev.detail||{};
            if(!window.__upstatusNativeNotification || window.__upstatusNativeNotification.permission!=='granted')return;
            if(d.type==='chat'){
              var chatEl=document.getElementById('upstatus-chat');
              if(chatEl&&!chatEl.classList.contains('hidden')&&document.visibilityState==='visible')return;
            }
            var n=new window.__upstatusNativeNotification(d.title||'UpStatus',d.options||{});
            if(d.type==='chat'){
              try{window.__upstatusActiveExternalNotifications=window.__upstatusActiveExternalNotifications||[];window.__upstatusActiveExternalNotifications.push(n);}catch(e){}
              n.onclose=function(){
                try{
                  var list=window.__upstatusActiveExternalNotifications||[];
                  var i=list.indexOf(n);
                  if(i>=0)list.splice(i,1);
                }catch(e){}
              };
            }
            n.onclick=function(){
              try{window.focus();}catch(e){}
              try{document.dispatchEvent(new CustomEvent('UPSTATUS_EXTERNAL_NOTIFICATION_CLICK',{detail:{type:d.type||'',id:d.id||''}}));}catch(e){}
              try{n.close();}catch(e){}
            };
          }catch(e){}
        });
      }catch(e){}
      // Silencia SOMENTE o áudio de notificação do Sale Smartly.
      // Não mexer em outros <audio>/<video> nem em Web Audio, pois o UpStatus
      // usa Web Audio para seus próprios alertas de menção.
      try{
        var mediaPlay=HTMLMediaElement.prototype.play;
        function isSaleNoticeAudio(el){
          try{
            if(!el || el.tagName!=='AUDIO') return false;
            if(el.id==='SoundNoticeAudio') return true;
            var src=el.currentSrc||el.src||'';
            return /\/ling_2\.mp3(?:$|[?#])/i.test(src);
          }catch(e){ return false; }
        }
        HTMLMediaElement.prototype.play=function(){
          if(isSaleNoticeAudio(this)){
            try{this.pause();this.muted=true;this.volume=0;}catch(e){}
            return Promise.resolve();
          }
          return mediaPlay.apply(this,arguments);
        };
      }catch(e){}
      var hya=null,projectId='184300',cpl=null,clientType='pc';
      function capture(raw,init){
        try{
          var u=new URL(typeof raw==='string'?raw:raw.url,location.href);
          if(u.hostname!=='api.salesmartly.com')return;
          var hp=u.searchParams.get('_hya_');
          var pp=u.searchParams.get('project_id')||u.searchParams.get('_xma_');
          if(pp)projectId=pp;
          if(init&&init.headers){
            try{
              var hs=init.headers;
              if(typeof Headers!=='undefined' && hs instanceof Headers){
                var c=hs.get('Cpl')||hs.get('cpl');
                var ct=hs.get('Client-Type')||hs.get('client-type');
                if(c)cpl=c;
                if(ct)clientType=ct;
              }else if(Array.isArray(hs)){
                hs.forEach(function(pair){
                  if(!pair||pair.length<2)return;
                  var n=String(pair[0]).toLowerCase(),v=String(pair[1]);
                  if(n==='cpl'&&v)cpl=v;
                  if(n==='client-type'&&v)clientType=v;
                });
              }else{
                Object.keys(hs).forEach(function(k){
                  var n=k.toLowerCase(),v=String(hs[k]||'');
                  if(n==='cpl'&&v)cpl=v;
                  if(n==='client-type'&&v)clientType=v;
                });
              }
            }catch(e){}
          }
          if(hp){
            hya=hp;
            document.dispatchEvent(new CustomEvent('UPSTATUS_HYA',{detail:{hya:hya,projectId:projectId}}));
          }
        }catch(e){}
      }
      var oldFetch=window.fetch;
      window.fetch=function(input,init){
        try{capture(input,init)}catch(e){}
        return oldFetch.apply(this,arguments);
      };
      var oldOpen=XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open=function(method,url){
        try{capture(url)}catch(e){}
        return oldOpen.apply(this,arguments);
      };
      var oldSetRequestHeader=XMLHttpRequest.prototype.setRequestHeader;
      XMLHttpRequest.prototype.setRequestHeader=function(name,value){
        try{
          var n=String(name||'').toLowerCase(),v=String(value||'');
          if(n==='cpl'&&v)cpl=v;
          if(n==='client-type'&&v)clientType=v;
        }catch(e){}
        return oldSetRequestHeader.apply(this,arguments);
      };
      try{
        performance.getEntriesByType('resource').forEach(function(x){capture(x.name)});
      }catch(e){}
      function rescan(){
        try{performance.getEntriesByType('resource').forEach(function(x){capture(x.name)});}catch(e){}
      }
      setTimeout(rescan,500);
      setTimeout(rescan,1500);
      setTimeout(rescan,3000);
      setTimeout(rescan,5000);
      document.addEventListener('UPSTATUS_SALE_DESELECT_CHAT',function(){
        var result={ok:false,error:'A store de conversa do Sale Smartly não está disponível.'};
        try{
          var appRoot=document.querySelector('#app');
          var vueApp=appRoot&&appRoot.__vue_app__;
          var pinia=vueApp&&vueApp.config&&vueApp.config.globalProperties&&vueApp.config.globalProperties.$pinia;
          var stores=pinia&&pinia._s;
          var chatStore=stores&&typeof stores.get==='function'?stores.get('chat'):null;
          if(!chatStore||typeof chatStore.setActiveUser!=='function'){
            document.dispatchEvent(new CustomEvent('UPSTATUS_SALE_DESELECT_CHAT_RESULT',{detail:result}));
            return;
          }
          if(!chatStore.activeChatUserId){
            result={ok:true,alreadyEmpty:true};
            document.dispatchEvent(new CustomEvent('UPSTATUS_SALE_DESELECT_CHAT_RESULT',{detail:result}));
            return;
          }
          chatStore.setActiveUser('');
          result={ok:!chatStore.activeChatUserId,activeChatUserId:String(chatStore.activeChatUserId||'')};
          if(!result.ok)result.error='O Sale Smartly não confirmou a deseleção da conversa.';
        }catch(err){
          result={ok:false,error:err&&err.message?String(err.message):'Falha ao deselecionar a conversa.'};
        }
        document.dispatchEvent(new CustomEvent('UPSTATUS_SALE_DESELECT_CHAT_RESULT',{detail:result}));
      });
      function upStatusNormalizeIdentity(value){
        var normalized=String(value==null?'':value).toLowerCase().trim();
        try{normalized=normalized.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){}
        return normalized.replace(/[^a-z0-9]+/g,' ').trim();
      }
      function upStatusIdentityMatches(value,expected){
        var normalized=upStatusNormalizeIdentity(value);if(!normalized)return false;
        var tokens=normalized.split(' ').filter(Boolean);return normalized===expected||tokens[0]===expected;
      }
      function getSaleSmartlyCurrentUserStore(memberName){
        var allowed=['Ricardo','Lohan','Guilherme'],name=String(memberName||'').trim();
        if(allowed.indexOf(name)<0)return {store:null,error:'Membro UpStatus não reconhecido.'};
        try{
          var appRoot=document.querySelector('#app'),vueApp=appRoot&&appRoot.__vue_app__;
          var pinia=vueApp&&vueApp.config&&vueApp.config.globalProperties&&vueApp.config.globalProperties.$pinia;
          var stores=pinia&&pinia._s,store=stores&&typeof stores.get==='function'?stores.get('user'):null;
          var state=store&&store.$state;
          if(!store||!state)return {store:null,error:'A Store nativa de usuário ainda não está pronta.'};
          var expected=upStatusNormalizeIdentity(name),nickname=String(state&&state.nickname||'').trim();
          if(nickname){
            if(!upStatusIdentityMatches(nickname,expected))return {store:null,error:'A conta ativa do Sale Smartly não corresponde ao membro UpStatus selecionado.'};
            return {store:store,error:'',identity:{source:'state.nickname',value:nickname}};
          }
          var fields=['username','userName','name','accountName'];
          for(var i=0;i<fields.length;i++){var field=fields[i],value=String(state[field]||'').trim();if(value&&upStatusIdentityMatches(value,expected))return {store:store,error:'',identity:{source:'state.'+field,value:value}};}
          return {store:null,error:'A conta ativa do Sale Smartly não corresponde ao membro UpStatus selecionado. O Sale Smartly ainda não expôs um identificador verificável.'};
        }catch(e){return {store:null,error:'Falha ao identificar a conta ativa do Sale Smartly: '+String(e&&e.message||e||'erro desconhecido').slice(0,120)};}
      }
      async function resolveSaleSmartlyCurrentUserStore(memberName,timeoutMs){
        var limit=Math.max(0,Math.min(6000,Number(timeoutMs)||3500)),deadline=Date.now()+limit;
        var last={store:null,error:'A Store nativa de usuário ainda não está pronta.'};
        do{last=getSaleSmartlyCurrentUserStore(memberName);if(last.store)return last;if(Date.now()>=deadline)break;await new Promise(function(resolve){setTimeout(resolve,250);});}while(Date.now()<=deadline);
        return last;
      }
      var upStatusExpectedStatus='',upStatusExpectedUntil=0,upStatusLastStatus='',upStatusWatchedStore=null,upStatusWatchedMember='',upStatusStopStoreWatch=null;
      function upStatusMarkExpected(code){upStatusExpectedStatus=String(code||'');upStatusExpectedUntil=Date.now()+8000;}
      function upStatusDispatchObservedStatus(code,initial,name){
        if(!/^(0|1|2)$/.test(String(code||'')))return;
        document.dispatchEvent(new CustomEvent(initial?'UPSTATUS_SALE_STATUS_SNAPSHOT':'UPSTATUS_SALE_STATUS_CHANGED',{detail:{member:name||upStatusWatchedMember,status:String(code),initial:!!initial}}));
      }
      function upStatusBindStatusWatcher(name){
        var resolved=getSaleSmartlyCurrentUserStore(name);
        if(!resolved.store||typeof resolved.store.$subscribe!=='function')return false;
        var store=resolved.store;
        if(upStatusWatchedStore===store&&upStatusWatchedMember===name)return true;
        try{if(typeof upStatusStopStoreWatch==='function')upStatusStopStoreWatch();}catch(e){}
        upStatusWatchedStore=store;upStatusWatchedMember=name;upStatusLastStatus=String(store.$state.onlineStatus==null?'':store.$state.onlineStatus);
        upStatusStopStoreWatch=store.$subscribe(function(mutation,state){
          try{
            var code=String(!state||state.onlineStatus==null?'':state.onlineStatus);
            if(!/^(0|1|2)$/.test(code)||code===upStatusLastStatus)return;
            upStatusLastStatus=code;
            if(code===upStatusExpectedStatus&&Date.now()<=upStatusExpectedUntil){upStatusExpectedStatus='';upStatusExpectedUntil=0;return;}
            upStatusExpectedStatus='';upStatusExpectedUntil=0;
            upStatusDispatchObservedStatus(code,false,name);
          }catch(e){}
        },{detached:true});
        upStatusDispatchObservedStatus(upStatusLastStatus,true,name);
        return true;
      }
      document.addEventListener('UPSTATUS_WATCH_STATUS',function(e){
        var name=String(e&&e.detail&&e.detail.member||'').trim();
        if(['Ricardo','Guilherme','Lohan'].indexOf(name)<0)return;
        var attempts=0;
        function tryBind(){
          if(upStatusBindStatusWatcher(name))return;
          if(++attempts<40){setTimeout(tryBind,250);return;}
          document.dispatchEvent(new CustomEvent('UPSTATUS_SALE_STATUS_WATCH_ERROR',{detail:{member:name,error:'Não foi possível acompanhar a Store de status do Sale Smartly.'}}));
        }
        tryBind();
      });
      document.addEventListener('UPSTATUS_PRESENCE_PROBE',function(e){
        var name=String(e&&e.detail&&e.detail.member||'').trim();if(['Ricardo','Guilherme','Lohan'].indexOf(name)<0)return;
        var resolved=getSaleSmartlyCurrentUserStore(name),state=resolved.store&&resolved.store.$state;
        var ready=!!(state&&/^(0|1|2)$/.test(String(state.onlineStatus==null?'':state.onlineStatus)));
        document.dispatchEvent(new CustomEvent('UPSTATUS_PRESENCE_STATE',{detail:{member:name,ready:ready}}));
      });
      function applySaleSmartlyStatusVisual(statusCode,memberName){
        var code=String(statusCode||'');
        if(!/^(0|1|2)$/.test(code))return {updated:false,updatedFields:0};
        var resolved=getSaleSmartlyCurrentUserStore(memberName);
        if(!resolved.store)return {updated:false,updatedFields:0,error:resolved.error};
        var store=resolved.store,state=store.$state;
        try{
          if(String(state.onlineStatus)!==code){
            upStatusMarkExpected(code);
            if(typeof store.setOnlineStatus==='function')store.setOnlineStatus(code);
            else if(typeof store.$patch==='function')store.$patch({onlineStatus:code});
          }
          var verified=String(store.$state.onlineStatus)===code;
          return {updated:verified,updatedFields:verified?1:0,status:code};
        }catch(e){
          return {updated:false,updatedFields:0,error:'A Store nativa não confirmou a atualização do status.'};
        }
      }
      async function switchSaleSmartlyStatusNative(statusCode,memberName){
        var code=String(statusCode||'');
        if(!/^(0|1|2)$/.test(code))throw new Error('Status inválido para o Sale Smartly.');
        var resolved=await resolveSaleSmartlyCurrentUserStore(memberName,3500);
        if(!resolved.store)throw new Error(resolved.error);
        var store=resolved.store;
        if(typeof store.switchOnlineStatus!=='function')throw new Error('A ação nativa de status do Sale Smartly não está disponível.');
        var available=store.$state&&store.$state.canSelectOnlineStatuses;
        if(Array.isArray(available)&&available.indexOf(code)<0)throw new Error('O Sale Smartly não permite este status nas condições atuais da fila. Verifique se a fila está ativa.');
        if(String(store.$state.onlineStatus)===code){
          return {updated:true,updatedFields:1,status:code,alreadyApplied:true};
        }
        upStatusMarkExpected(code);
        await store.switchOnlineStatus({online_status:code,event_type:'0'});
        var deadline=Date.now()+6000;
        while(Date.now()<deadline){
          if(String(store.$state.onlineStatus)===code){
            return {updated:true,updatedFields:1,status:code};
          }
          await new Promise(function(resolve){setTimeout(resolve,200);});
        }
        throw new Error('O Sale Smartly não confirmou a mudança da fila para o status solicitado. Verifique se a fila está ativa e se a sessão está conectada.');
      }
      document.addEventListener('UPSTATUS_APPLY_VISUAL',function(e){
        var detail=e.detail||{},name=String(detail.member||''),status=String(detail.status||'');
        if(!name||['Ricardo','Lohan','Guilherme'].indexOf(name)<0||['1','2','0'].indexOf(status)<0)return;
        applySaleSmartlyStatusVisual(status,name);
      });
      document.addEventListener('UPSTATUS_SET',async function(e){
        var detail=e.detail||{};
        try{
          var visual=await switchSaleSmartlyStatusNative(detail.status,detail.member||'');
          document.dispatchEvent(new CustomEvent('UPSTATUS_RESULT',{detail:{ok:true,visualUpdated:!!visual.updated,visualFields:Number(visual.updatedFields)||0}}));
        }catch(err){
          document.dispatchEvent(new CustomEvent('UPSTATUS_RESULT',{detail:{ok:false,error:err&&err.message?String(err.message):'Falha ao executar a ação nativa de status do Sale Smartly.'}}));
        }
      });
    })();`;
    (document.documentElement||document.head||document.body).appendChild(s);
    s.remove();
  }

  installPageBridge();

  var labels={online:'Online',busy:'Ocupado',away:'Ausente',offline:'Sem status'};
  var reasons=[{value:'Em treinamento',label:'Em treinamento',icon:'training'},{value:'Em aula aberta',label:'Em aula aberta',icon:'book'},{value:'Ocupado com tarefa',label:'Ocupado com tarefa',icon:'tools'},{value:'Em reunião',label:'Em reunião',icon:'meeting'},{value:'Almoçando',label:'Almoçando',icon:'lunch'},{value:'Outro',label:'Outro',icon:'edit'}];
  var historyCache=[];
  var chatCache=[];
  var chatSending=false;
  var profileCache={};
  var mediaBlobCache={},mediaBlobSizeCache={};
  var resizeObserver=null;
  var chatUnread=0;
  var chatInitialized=false;
  var chatDomInitialized=false,chatDomMember='';
  var seenMentionIds={};
  var audioCtx=null;
  var audioUnlocked=false;
  var mediaRecorder=null;
  var recordingChunks=[];
  var recordingTimer=null;
  var recordingStartedAt=0;
  var chatReplyTo=null;
  var chatContextMessageId=null;
  
  var originalTitle=document.title;
  var currentStatus='offline',currentStatusReason='',saleStatusCode='',saleMirrorInFlight=false,saleMirrorQueuedStatus='',saleMirrorBootstrapDone=false;
  var agendaData=null,agendaTimer=null,agendaReconcileBusy=false,agendaReconcileQueued=false,agendaRenderBusy=false,agendaViewWasOpen=false;
  var agendaFailures={},agendaFailureLoadedAt=0,agendaRetryDelayMs=0;

  (function upStatus354VisualFixes(){
    if(document.getElementById('upstatus-354-visual-fixes'))return;
    var style=document.createElement('style');style.id='upstatus-354-visual-fixes';
    style.textContent=
      '#upstatus-root .up-voice-control-bubble:not(.show){display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}'+
      '#upstatus-root .up-voice-control-bubble.show{display:flex!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important}'+
      '#upstatus-root .up-voice-control-bubble .up-voice-control-screen.hidden{display:none!important;visibility:hidden!important}'+
      '#upstatus-root .up-member-agenda-failure{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:15px!important;height:15px!important;min-width:15px!important;min-height:15px!important;margin-left:5px!important;border-radius:50%!important;background:#b4233d!important;border:1px solid #ff9aa7!important;color:#fff!important;font-size:10px!important;font-weight:900!important;line-height:1!important;vertical-align:middle!important;cursor:help!important;box-shadow:0 1px 5px rgba(180,35,61,.35)!important}'+
      '#upstatus-root.up-theme-light .up-member-agenda-failure{background:#b4233d!important;border-color:#c81e3a!important;color:#fff!important}'+
      '#upstatus-root.up-theme-dark .up-member-agenda-failure{background:#b4233d!important;border-color:#ff9aa7!important;color:#fff!important}';
    (document.head||document.documentElement).appendChild(style);
  })();

  var CURRENT_VERSION='__UPSTATUS_VERSION__'
  var UPDATE_URL='__UPSTATUS_UPDATE_URL__';
  var externalNotifPermission='default';
  var externalNotifSeen={};
  function iconSvg(name,cls){var p={
    online:'<circle cx="12" cy="12" r="8" fill="currentColor"/>',
    busy:'<circle cx="12" cy="12" r="8" fill="currentColor"/>',
    away:'<circle cx="12" cy="12" r="8" fill="currentColor"/>',
    clock:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 3v4M16.5 3v4M4 9.5h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 13h2M14 13h2M8 17h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    download:'<path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    sound:'<path d="M5 10v4h3l4 3V7l-4 3H5Z" fill="currentColor"/><path d="M15 9.5a4 4 0 0 1 0 5M17.5 7a7.5 7.5 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    'volume-2':'<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    'volume-x':'<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="m17 9 5 6m0-6-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    'audio-lines':'<path d="M4 9v6h3l5 3V6L7 9H4Z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    'phone-off':'<path d="M3 10.8c4.8-4.1 12.2-4.1 17 0l-2.2 3.2a1.5 1.5 0 0 1-1.8.5l-2.4-1a1.5 1.5 0 0 1-.9-1.4V11a9.8 9.8 0 0 0-2.4 0v1.1a1.5 1.5 0 0 1-.9 1.4l-2.4 1a1.5 1.5 0 0 1-1.8-.5L3 10.8Z" fill="currentColor"/><path d="m4 4 16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    'mic-off':'<rect x="8" y="3.5" width="8" height="10.5" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v3.5M8.5 20.5h7M4 4l16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>','hangup':'<path d="M3.5 10.8c4.8-4.1 12.2-4.1 17 0l-2.2 3.2a1.5 1.5 0 0 1-1.8.5l-2.4-1a1.5 1.5 0 0 1-.9-1.4v-1.1a9.8 9.8 0 0 0-2.4 0v1.1a1.5 1.5 0 0 1-.9 1.4l-2.4 1a1.5 1.5 0 0 1-1.8-.5Z" fill="currentColor"/>',mic:'<rect x="8" y="3.5" width="8" height="10.5" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v3.5M8.5 20.5h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    clip:'<path d="m21.4 11.1-8.9 8.9a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    phone:'<path d="M7.1 4.2 9.4 3.5a1.8 1.8 0 0 1 2 1l1.1 3a1.8 1.8 0 0 1-.6 2l-1.4 1.1a12.6 12.6 0 0 0 3.9 3.9l1.1-1.4a1.8 1.8 0 0 1 2-.6l3 1.1a1.8 1.8 0 0 1 1 2l-.7 2.3a2.3 2.3 0 0 1-2.4 1.6C11.3 19.7 4.3 12.7 3.5 5.9a2.3 2.3 0 0 1-1.6-2.4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    send:'<path d="M21.5 2.8 14.1 21a1 1 0 0 1-1.85-.02l-2.5-6.72-6.72-2.5A1 1 0 0 1 3 9.91l18.5-7.38ZM9.75 14.25 21.5 2.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    chat:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H10l-5 4v-4.5A2.5 2.5 0 0 1 2.5 12V6A2.5 2.5 0 0 1 4 5.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 8h10M7 11h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    training:'<path d="M3 9 12 5l9 4-9 4-9-4Z" fill="currentColor"/><path d="M6 11v4c2 2 10 2 12 0v-4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M21 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v16h5.5A2.5 2.5 0 0 1 20 21V5.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    tools:'<path d="m14.5 6.5 3-3a4 4 0 0 0 5 5l-3 3-3-3-7 7a2 2 0 1 1-3-3l7-7Z" fill="currentColor"/>',
    meeting:'<path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3.5A2 2 0 0 1 3 12V7a2 2 0 0 1 1-2Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M18 8h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2v2l-3-2h-2" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    lunch:'<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 12c.5-3 3-5 6-5s5.5 2 6 5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M20 5v7m-2-7v3m4-3v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    edit:'<path d="m5 19 1-4L16 5a2 2 0 0 1 3 3L9 18l-4 1Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m14 7 3 3" stroke="currentColor" stroke-width="1.8"/>',
    skull:'<path d="M8 16h8v3H8z" fill="currentColor"/><path d="M5 10a7 7 0 0 1 14 0c0 3-2 5-4 6H9c-2-1-4-3-4-6Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.2" fill="currentColor"/>',
    bell:'<path d="M6 17h12l-1.5-2v-4a4.5 4.5 0 0 0-9 0v4L6 17Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    emoji:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M8.5 14c1 1.35 2.17 2 3.5 2s2.5-.65 3.5-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    photo:'<rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.5" fill="currentColor"/><path d="m5 17 4-4 3 3 2-2 5 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    send:'<path d="M3 11.5 21 3l-6.5 18-3.1-7.4L3 11.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m11.4 13.6 4.8-4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' ,
    folder:'<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h5l2 2h7A1.5 1.5 0 0 1 20.5 9.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3.5 10h17" stroke="currentColor" stroke-width="1.8"/>',
    trash:'<path d="M5 7h14M9 7V4h6v3m-8 0 1 13h8l1-13M10 10v7m4-7v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    update:'<path d="M19 8a7 7 0 1 0 1 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19 4v4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' ,
    sun:'<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    moon:'<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    power:'<path d="M12 3v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7.1 6.1a7 7 0 1 0 9.8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' ,
    pulse:'<path d="M3 12h4l2-5 4 10 2-5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    gear:'<path d="M19.43 12.98c.04-.32.07-.65.07-.98s-.02-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.37-.31-.6-.22l-2.49 1a7.18 7.18 0 0 0-1.69-.98L14.5 2.42A.49.49 0 0 0 14 2h-4a.49.49 0 0 0-.49.42l-.38 2.65c-.61.25-1.18.58-1.69.98l-2.49-1a.49.49 0 0 0-.6.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.08.65-.08.98s.03.66.08.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46c.12.22.37.31.6.22l2.49-1c.51.4 1.08.73 1.69.98l.38 2.65c.04.24.24.42.49.42h4c.25 0 .45-.18.49-.42l.38-2.65c.61-.25 1.18-.58 1.69-.98l2.49 1c.23.09.48 0 .6-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65ZM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5Z" fill="currentColor"/>',
    plugoff:'<path d="M9 3v5m6-5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 8h11v2.5a5.5 5.5 0 0 1-11 0V8Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 16v3m-3 2h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m4 4 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  }; return '<svg class="up-icon '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(p[name]||p.edit)+'</svg>'}
  function reasonIcon(reason){var r=reasons.find(function(x){return x.value===reason});return '<span class="up-icon-wrap">'+iconSvg(r?r.icon:'edit')+'</span>'}
  function reasonLabel(reason){var r=reasons.find(function(x){return x.value===reason});return r?r.label:reason}
  function reasonEmoji(reason){return reasonIcon(reason)}

  function api(method,route,data){
    return new Promise(function(resolve,reject){
      GM_xmlhttpRequest({
        method:method,
        url:(function(){
          var u=server+route;
          var functionRegion='__UPSTATUS_FUNCTION_REGION__';
          if(/^https:\/\/[^/]+\.supabase\.co\/functions\/v1\/upstatus(?:-[a-z0-9-]+)?$/i.test(server)){
            u+=(u.indexOf('?')>=0?'&':'?')+'forceFunctionRegion='+encodeURIComponent(functionRegion);
          }
          return u;
        })(),
        headers:Object.assign({'Content-Type':'application/json','X-UpStatus-Version':CURRENT_VERSION},token?{'X-UpStatus-Token':token}:{}),
        data:data?JSON.stringify(data):undefined,
        onload:function(r){
          var x;
          try{x=JSON.parse(r.responseText)}catch(e){var raw=String(r.responseText||'').replace(/\s+/g,' ').slice(0,180);reject(new Error('Servidor respondeu fora do formato esperado (HTTP '+(r.status||'?')+'). '+(raw||'Resposta vazia')));return}
          if(r.status>=400||x.error){reject(new Error(x.error||'Erro de comunicação.'));return}
          resolve(x);
        },
        onerror:function(){reject(new Error('Não foi possível conectar ao servidor UpStatus.'))}
      });
    });
  }

  var upStatusPresenceGuard={worker:null,objectUrl:'',lastAckAt:0,lastError:'',running:false,saleReady:false,lastSaleProbeAt:0,lastSaleStateAt:0,monitorTimer:null};
  function upStatusPresenceWorkerSource(){
    return `(function(){
      var config=null,timer=null,inFlight=false;
      function report(ok,detail){try{self.postMessage({type:'heartbeat',ok:!!ok,at:Date.now(),detail:detail||''});}catch(e){}}
      async function tick(){
        if(!config||!config.enabled||inFlight)return;inFlight=true;var started=Date.now();
        try{
          var endpoint=config.server.replace(/\\/$/,'')+'/api/status?heartbeat=1';
          var response=await fetch(endpoint,{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',headers:{'X-UpStatus-Token':config.token,'X-UpStatus-Version':config.version}});
          if(!response.ok)throw new Error('HTTP '+response.status);
          var data=await response.json();if(!data||data.ok!==true)throw new Error('Resposta de presença inválida.');
          report(true,'latência '+(Date.now()-started)+'ms');
        }catch(error){report(false,String(error&&error.message||error||'Falha no heartbeat').slice(0,120));}
        finally{inFlight=false;}
      }
      self.onmessage=function(event){var data=event&&event.data||{};if(data.type==='start'){config={server:String(data.server||''),token:String(data.token||''),version:String(data.version||''),enabled:data.enabled===true};if(timer)clearInterval(timer);tick();timer=setInterval(tick,10000);}else if(data.type==='availability'){if(config){config.enabled=data.enabled===true;if(config.enabled)tick();}}else if(data.type==='tick'){tick();}else if(data.type==='stop'){if(timer)clearInterval(timer);timer=null;config=null;}};
    })();`;
  }
  function startUpStatusPresenceGuard(){
    if(!token||!member)return false;
    if(upStatusPresenceGuard.worker){try{upStatusPresenceGuard.worker.postMessage({type:'start',server:server,token:token,version:CURRENT_VERSION,enabled:upStatusPresenceGuard.saleReady===true});startUpStatusPresenceMonitor();return true;}catch(e){}}
    try{
      if(typeof Worker!=='function'||typeof Blob!=='function'||!URL||typeof URL.createObjectURL!=='function')return false;
      var blob=new Blob([upStatusPresenceWorkerSource()],{type:'text/javascript'}),objectUrl=URL.createObjectURL(blob),worker=new Worker(objectUrl);
      worker.onmessage=function(event){var data=event&&event.data||{};if(data.type!=='heartbeat')return;if(data.ok){upStatusPresenceGuard.lastAckAt=Number(data.at)||Date.now();upStatusPresenceGuard.lastError='';}else upStatusPresenceGuard.lastError=String(data.detail||'Falha no heartbeat').slice(0,160);};
      worker.onerror=function(){upStatusPresenceGuard.lastError='O navegador interrompeu o worker de presença.';stopUpStatusPresenceGuard();};
      upStatusPresenceGuard.worker=worker;upStatusPresenceGuard.objectUrl=objectUrl;upStatusPresenceGuard.running=true;
      worker.postMessage({type:'start',server:server,token:token,version:CURRENT_VERSION,enabled:upStatusPresenceGuard.saleReady===true});startUpStatusPresenceMonitor();return true;
    }catch(error){upStatusPresenceGuard.lastError=String(error&&error.message||error||'Worker indisponível').slice(0,160);stopUpStatusPresenceGuard();return false;}
  }
  function tickUpStatusPresenceGuard(){try{if(upStatusPresenceGuard.worker)upStatusPresenceGuard.worker.postMessage({type:'tick'});}catch(e){}}
  function setUpStatusPresenceAvailability(ready){var value=ready===true;if(upStatusPresenceGuard.saleReady===value)return;upStatusPresenceGuard.saleReady=value;try{if(upStatusPresenceGuard.worker)upStatusPresenceGuard.worker.postMessage({type:'availability',enabled:value});}catch(e){}}
  function probeUpStatusSaleSession(){if(!token||!member)return;upStatusPresenceGuard.lastSaleProbeAt=Date.now();document.dispatchEvent(new CustomEvent('UPSTATUS_PRESENCE_PROBE',{detail:{member:member}}));}
  function startUpStatusPresenceMonitor(){if(upStatusPresenceGuard.monitorTimer)clearInterval(upStatusPresenceGuard.monitorTimer);setUpStatusPresenceAvailability(false);upStatusPresenceGuard.lastSaleProbeAt=0;upStatusPresenceGuard.lastSaleStateAt=0;probeUpStatusSaleSession();upStatusPresenceGuard.monitorTimer=setInterval(function(){if(Date.now()-upStatusPresenceGuard.lastSaleStateAt>8000)setUpStatusPresenceAvailability(false);probeUpStatusSaleSession();},3000);}
  document.addEventListener('UPSTATUS_PRESENCE_STATE',function(e){var d=e&&e.detail||{};if(String(d.member||'')!==member)return;upStatusPresenceGuard.lastSaleProbeAt=Date.now();upStatusPresenceGuard.lastSaleStateAt=Date.now();setUpStatusPresenceAvailability(d.ready===true);});
  function stopUpStatusPresenceGuard(){if(upStatusPresenceGuard.monitorTimer){clearInterval(upStatusPresenceGuard.monitorTimer);upStatusPresenceGuard.monitorTimer=null;}setUpStatusPresenceAvailability(false);try{if(upStatusPresenceGuard.worker){upStatusPresenceGuard.worker.postMessage({type:'stop'});upStatusPresenceGuard.worker.terminate();}}catch(e){}try{if(upStatusPresenceGuard.objectUrl)URL.revokeObjectURL(upStatusPresenceGuard.objectUrl);}catch(e){}upStatusPresenceGuard.worker=null;upStatusPresenceGuard.objectUrl='';upStatusPresenceGuard.running=false;}

  function saleCodeToStatus(code){return code==='1'?'online':code==='2'?'busy':code==='0'?'away':'';}
  function saleStatusToCode(status){return status==='online'?'1':status==='busy'?'2':status==='away'?'0':'';}
  async function persistSaleStatusMirror(status,initial){
    if(!token||!member||!status)return;
    if(saleMirrorInFlight){saleMirrorQueuedStatus=status;return;}
    saleMirrorInFlight=true;
    try{
      if(initial){
        var current=await api('GET','/api/status'),self=current&&current.members&&current.members[member];
        if(self){currentStatus=self.status||'offline';currentStatusReason=self.reason||'';}
      }
      if(currentStatus!==status){
        var reason=status==='online'?'':'Alterado no Sale Smartly';
        await api('POST','/api/status',{status:status,reason:reason,source:'salesmartly',confirmedBySaleSmartly:true});
        currentStatus=status;currentStatusReason=reason;
        sendRealtimeEvent('user_status',{name:member,status:status});
        refresh();
      }
      agendaReconcile();
    }catch(e){
      if(card&&!card.classList.contains('hidden'))message('Não foi possível espelhar o status do Sale Smartly: '+(e.message||e),true);
    }finally{
      saleMirrorInFlight=false;
      if(saleMirrorQueuedStatus){
        var queued=saleMirrorQueuedStatus;saleMirrorQueuedStatus='';
        if(queued!==currentStatus)persistSaleStatusMirror(queued,false);
      }
    }
  }
  document.addEventListener('UPSTATUS_SALE_STATUS_SNAPSHOT',function(e){
    var d=e&&e.detail||{};
    if(!token||d.member!==member)return;
    saleStatusCode=String(d.status||'');
    if(!saleMirrorBootstrapDone){saleMirrorBootstrapDone=true;persistSaleStatusMirror(saleCodeToStatus(saleStatusCode),true);}
  });
  document.addEventListener('UPSTATUS_SALE_STATUS_CHANGED',function(e){
    var d=e&&e.detail||{};
    if(!token||d.member!==member)return;
    var code=String(d.status||''),status=saleCodeToStatus(code);
    if(!status)return;
    saleStatusCode=code;
    persistSaleStatusMirror(status,false);
  });
  document.addEventListener('UPSTATUS_SALE_STATUS_WATCH_ERROR',function(e){
    var d=e&&e.detail||{};
    if(d.member===member&&card&&!card.classList.contains('hidden'))message(d.error||'Não foi possível acompanhar o status nativo do Sale Smartly.',true);
  });
  function node(tag,props){var x=document.createElement(tag);Object.assign(x,props||{});return x}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]})}
  function fmtTime(x){return x?new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit'}).format(new Date(x)):''}
  function fmtDay(x){return x?new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(x)):''}
  function statusIcon(s){return '<span class="up-icon-wrap status-icon '+(s||'')+'">'+iconSvg(s==='online'?'online':s==='busy'?'busy':'away')+'</span>'}
  var statusMessageTimer=null,statusMessageRemoveTimer=null;
  function message(txt,bad){
    var x=card.querySelector('.up-message');
    if(!x)return;
    if(statusMessageTimer){clearTimeout(statusMessageTimer);statusMessageTimer=null;}
    if(statusMessageRemoveTimer){clearTimeout(statusMessageRemoveTimer);statusMessageRemoveTimer=null;}
    x.classList.remove('up-message-leaving');
    if(!txt){
      x.textContent='';
      x.classList.remove('up-message-visible');
      return;
    }
    x.textContent=String(txt);
    x.style.color=bad?'#ff8499':'#75dba0';
    x.classList.add('up-message-visible');
    statusMessageTimer=setTimeout(function(){
      statusMessageTimer=null;
      x.classList.remove('up-message-visible');
      x.classList.add('up-message-leaving');
      statusMessageRemoveTimer=setTimeout(function(){
        x.textContent='';
        x.classList.remove('up-message-leaving');
        statusMessageRemoveTimer=null;
      },220);
    },3000);
  }
  var chatErrorToastTimer=null,chatErrorToastRemoveTimer=null;
  function showChatError(txt){
    if(!chat)return;
    var toast=chat.querySelector('.up-chat-error-toast');
    if(!toast){toast=document.createElement('div');toast.className='up-chat-error-toast';toast.style.cssText='position:absolute;top:54px;left:12px;right:12px;z-index:2147483646;padding:11px 14px;border:1px solid rgba(255,132,153,.45);border-radius:10px;background:rgba(55,27,39,.96);box-shadow:0 8px 26px #0006;color:#ffe7ed;font:12px/1.4 Segoe UI,Arial,sans-serif;pointer-events:none;transition:opacity .22s ease,transform .22s ease;';chat.appendChild(toast);}
    if(chatErrorToastTimer){clearTimeout(chatErrorToastTimer);chatErrorToastTimer=null;}
    if(chatErrorToastRemoveTimer){clearTimeout(chatErrorToastRemoveTimer);chatErrorToastRemoveTimer=null;}
    toast.textContent=String(txt||'Não foi possível concluir a ação no chat.');
    toast.style.opacity='1';
    toast.style.transform='translateY(0)';
    chatErrorToastTimer=setTimeout(function(){
      chatErrorToastTimer=null;
      if(!toast||!toast.isConnected)return;
      toast.style.opacity='0';
      toast.style.transform='translateY(-5px)';
      chatErrorToastRemoveTimer=setTimeout(function(){
        if(toast&&toast.isConnected)toast.remove();
        chatErrorToastRemoveTimer=null;
      },220);
    },3000);
  }

  var style=node('style',{textContent:
    '#upstatus-root{position:fixed;right:24px;bottom:24px;z-index:2147483647;font:14px Segoe UI,Arial,sans-serif;color:#edf2fb}'+
        '.up-main-alert{animation:upAlertShake .45s ease-in-out 1}'+
    '@keyframes upAlertShake{0%,100%{transform:translateX(0) rotate(0)}20%{transform:translateX(-4px) rotate(-3deg)}40%{transform:translateX(4px) rotate(3deg)}60%{transform:translateX(-3px) rotate(-2deg)}80%{transform:translateX(3px) rotate(2deg)}}.up-toast-stack{position:absolute;right:52px;bottom:0;width:300px;display:flex;flex-direction:column;gap:7px;pointer-events:none}.up-toast{position:relative;pointer-events:auto;box-sizing:border-box;width:100%;padding:9px 28px 9px 11px;border:1px solid rgba(90,105,130,.45);border-radius:12px;background:rgba(25,33,46,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 24px rgba(0,0,0,.22);color:#e7edf7;animation:uptoastIn .16s ease-out}.up-toast-enter{animation:uptoastIn .16s ease-out}.up-toast-leave{animation:uptoastOut .22s ease-in both;pointer-events:none}.up-toast-name{font-size:11px;font-weight:750;color:#aebbd0;line-height:1.15;margin-bottom:3px}.up-toast-text{font-size:12px;line-height:1.35;white-space:pre-wrap;word-break:break-word}.up-toast-close{position:absolute;right:7px;top:6px;width:18px;height:18px;border:0;border-radius:50%;background:transparent;color:#9aa8bc;font-size:14px;line-height:18px;padding:0;cursor:pointer}.up-toast-close:hover{background:rgba(127,145,170,.16);color:#edf2fb}@keyframes uptoastIn{from{opacity:0;transform:translateX(18px) scale(.98);filter:blur(1px)}to{opacity:1;transform:translateX(0) scale(1);filter:blur(0)}}@keyframes uptoastOut{from{opacity:1;transform:translateX(0) scale(1);max-height:90px;padding-top:9px;padding-bottom:9px;margin-bottom:7px}to{opacity:0;transform:translateX(18px) scale(.97);max-height:0;padding-top:0;padding-bottom:0;margin-bottom:0}}'+
'#upstatus-bubble{position:relative;width:42px;height:42px;border:3px solid #6b7688;border-radius:50%;background:#5b6574;overflow:visible;padding:0;box-shadow:0 5px 16px #0009;cursor:grab;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none;line-height:1;transition:background .18s,border-color .18s}'+
    '#upstatus-bubble .up-bubble-avatar{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;box-sizing:border-box;pointer-events:none}'+
    '#upstatus-bubble .up-bubble-icon{width:22px;height:22px;color:#fff}'+
    '.up-notify-dot{position:absolute;right:-10px;top:-10px;min-width:18px;height:18px;padding:0 4px;border-radius:999px;background:#ff334f;border:2px solid #19212e;display:none;align-items:center;justify-content:center;box-sizing:border-box;color:#fff;font:800 10px/1 Segoe UI,Arial,sans-serif}.up-notify-dot.show{display:block}.up-toast-count{display:none;position:absolute;right:48px;bottom:0;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#ff334f;color:#fff;border:2px solid #19212e;box-sizing:border-box;align-items:center;justify-content:center;font:800 10px/1 Segoe UI,Arial,sans-serif;box-shadow:0 4px 10px #0008}.up-toast-count.show{display:inline-flex}.up-quick-chat-bubble{position:absolute;left:-7px;top:-7px;width:22px;height:22px;border:2px solid #19212e;border-radius:50%;background:#16a36a;color:#fff;box-sizing:border-box;padding:0;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px #0008;cursor:pointer;z-index:5;transition:background .18s,border-color .18s,transform .18s}.up-quick-chat-bubble:hover{background:#128454;border-color:#128454;transform:scale(1.08)}.up-quick-chat-bubble.has-unread{background:#e11d48;border-color:#fb7185;animation: .8s infinite alternate}.up-quick-chat-bubble.has-unread:hover{background:#be123c;border-color:#fb7185}.up-quick-chat-icon{width:12px;height:12px;transform:translateY(-.5px) rotate(-1.5deg);transform-origin:center}.up-update-dot{position:absolute;right:-8px;top:-8px;width:22px;height:22px;border-radius:50%;background:#4f7dff;border:2px solid #19212e;display:none;align-items:center;justify-content:center;font-size:12px;line-height:1;box-sizing:border-box;cursor:pointer;pointer-events:auto}.up-update-dot.show{display:flex}.up-update-dot:hover{background:#6b93ff;transform:scale(1.08)}'+
    '.up-bubble-icon{width:24px;height:24px}'+
    '#upstatus-card{position:absolute;bottom:55px;right:0;width:365px;max-width:calc(100vw - 32px);overflow:auto;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:rgba(139,149,164,.35) transparent;background:#19212e;border:1px solid #354258;border-radius:16px;padding:18px;box-shadow:0 16px 42px #000b}'+
    '#upstatus-history{position:absolute;bottom:55px;right:0;width:365px;max-width:calc(100vw - 32px);height:520px;box-sizing:border-box;background:#19212e;border:1px solid #354258;border-radius:16px;padding:18px;box-shadow:0 16px 42px #000b;overflow:hidden;display:flex;flex-direction:column}'+
    '#upstatus-chat{position:absolute;bottom:55px;right:0;width:365px;max-width:calc(100vw - 32px);height:520px;box-sizing:border-box;background:#19212e;border:1px solid #354258;border-radius:16px;padding:18px;box-shadow:0 16px 42px #000b;overflow:hidden;display:flex;flex-direction:column}'+
    '#upstatus-card,#upstatus-history,#upstatus-chat{resize:none;min-width:320px;min-height:420px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px)}'+
    '#upstatus-card.hidden,#upstatus-history.hidden,#upstatus-chat.hidden,.up-reasons.hidden,.up-select.hidden,.up-input.hidden,.up-confirm.hidden,.up-history-btn.hidden{display:none}'+
    '#upstatus-card:not(.hidden),#upstatus-history:not(.hidden),#upstatus-chat:not(.hidden),.up-health:not(.hidden){animation:upPanelIn .2s cubic-bezier(.2,.75,.25,1) both;transform-origin:bottom right}'+
    '.up-settings-menu:not(.hidden),.up-reason-menu:not(.hidden),.up-mention-menu:not(.hidden),.up-chat-emoji-menu:not(.hidden){animation:upMenuIn .16s ease-out both;transform-origin:top right}'+
    '@keyframes upPanelIn{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes upMenuIn{from{opacity:0;transform:translateY(-4px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}'+
    '.up-head,.up-member-top,.up-history-head{display:flex;justify-content:space-between;align-items:center}'+
    '.up-title,.up-history-title{font-size:18px;font-weight:750}'+
    '.up-you,.up-reason{color:#aab6c9;font-size:12px;margin-top:4px}'+
    '.up-actions{display:flex;gap:6px;align-items:center;position:relative}.up-chat-btn,.up-logout,.up-history-btn,.up-close,.up-settings-btn{border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer;box-sizing:border-box;height:34px;min-width:34px}.up-logout{background:#3a2730;color:#ffb0bc}.up-logout:hover{background:#54313c}.up-settings-btn{display:inline-flex;align-items:center;justify-content:center}.up-settings-btn .up-icon{width:17px;height:17px}.up-settings-menu{position:absolute;right:0;top:42px;width:210px;padding:8px;background:#111722;border:1px solid #3a475b;border-radius:10px;box-shadow:0 12px 30px #0009;z-index:70}.up-settings-menu.hidden{display:none}.up-settings-menu button{width:100%;display:flex;align-items:center;gap:8px;border:0;border-radius:7px;padding:9px;background:transparent;color:#dbe5f5;text-align:left;cursor:pointer;font:inherit;font-size:12px}.up-settings-menu button:hover{background:#273247}.up-settings-menu button .up-icon{width:16px;height:16px}'+
    '.up-chat-btn{position:relative;border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer}.up-notification-btn{border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer;box-sizing:border-box;height:34px;min-width:34px;font-size:15px;line-height:1}.up-notification-btn.enabled{background:#184f3a;color:#7ef0b6}.up-notification-btn.denied{background:#3a2730;color:#ff9aaa}.up-chat-btn .up-chat-notify-dot{position:absolute;right:-3px;top:-3px;width:10px;height:10px;border-radius:50%;background:#ff4d67;border:2px solid #19212e;display:none}.up-chat-btn .up-chat-notify-dot.show{display:block}.up-barui-main{position:relative;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:#273247;color:#c6d1e1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.up-barui-main .up-icon{width:17px;height:17px}.up-barui-main.active,.up-barui-main.incoming{background:#c52f48;color:#fff;animation:upbaruibtn .55s infinite alternate}.up-barui-popup{position:absolute;right:0;top:42px;width:230px;padding:10px;background:#111722;border:1px solid #3a475b;border-radius:10px;box-shadow:0 12px 30px #0009;z-index:60}.up-barui-popup.hidden{display:none}.up-barui-popup-title{font-size:12px;font-weight:750;color:#cbd5e4;margin-bottom:7px}.up-barui-popup-row{display:flex;gap:6px}.up-barui-popup select{flex:1;min-width:0;border:1px solid #3a475b;border-radius:7px;background:#19212e;color:#edf2fb;padding:7px;font-size:12px}.up-barui-popup button{border:0;border-radius:7px;background:#c52f48;color:#fff;font-weight:750;padding:7px 9px;cursor:pointer}.up-barui-popup button:disabled{opacity:.6;cursor:wait}.up-barui-row{display:flex;gap:7px;margin-top:8px}.up-barui-select{flex:1;min-width:0;border:1px solid #3a475b;border-radius:8px;background:#111722;color:#edf2fb;padding:8px}.up-barui-btn{border:0;border-radius:8px;padding:8px 11px;background:#a52a3c;color:#fff;font-weight:800;cursor:pointer}.up-barui-btn.active{background:#d66b1f}.up-barui-hint{font-size:11px;color:#8f9db2;margin-top:5px}.up-barui-active{animation:upbarui .55s infinite alternate}@keyframes upbaruibtn{from{transform:scale(1);box-shadow:0 0 0 0 #ff334f55}to{transform:scale(1.08);box-shadow:0 0 0 7px #ff334f55}}@keyframes upbarui{from{box-shadow:0 7px 22px #0009}to{box-shadow:0 0 0 7px #ff334f55,0 7px 22px #0009}}.up-icon{display:inline-block;width:16px;height:16px;vertical-align:-3px;flex:0 0 auto}.up-icon-wrap{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}.up-history-btn{font-size:17px;padding:5px 8px;line-height:1}.up-history-btn .up-icon{width:18px;height:18px}.up-select,.up-history-list,.up-history-head{font-family:"Segoe UI",Arial,sans-serif}.up-reason-picker{position:relative}.up-reason-trigger{width:100%;display:flex;align-items:center;gap:8px;padding:10px;border-radius:8px;border:1px solid #3a475b;background:#111722;color:#edf2fb;cursor:pointer;text-align:left}.up-reason-menu{position:absolute;z-index:30;left:0;right:0;margin-top:4px;background:#111722;border:1px solid #3a475b;border-radius:8px;padding:4px;box-shadow:0 12px 30px #0008}.up-reason-menu.hidden{display:none}.up-reason-option{width:100%;display:flex;align-items:center;gap:8px;border:0;background:transparent;color:#edf2fb;padding:9px 8px;border-radius:6px;cursor:pointer;text-align:left}.up-reason-option:hover{background:#273247}.up-reason-text{flex:1}.up-status-icon.online{color:#7be1a7}.up-status-icon.busy{color:#ff6b7a}.up-status-icon.away{color:#c7d0df}.up-export{height:34px;min-width:34px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer;font-size:12px;font-weight:700}.up-statuses{display:flex;gap:7px;margin:16px 0 8px}'+

    '.up-status{border:0;border-radius:8px;padding:9px;font-weight:700;cursor:pointer;transition:filter .14s,transform .14s}.up-status:hover{filter:brightness(1.12);transform:translateY(-1px)}.up-status:focus-visible{outline:2px solid #7da7ff;outline-offset:3px}.online{background:#173f2b;color:#7be1a7}.busy{background:#4d1b25;color:#ff6b7a}.away{background:#303949;color:#c7d0df}'+
    '.up-label{display:block;margin-bottom:6px;font-weight:650}.up-select,.up-input{width:100%;padding:10px;border-radius:8px;border:1px solid #3a475b;background:#111722;color:#edf2fb}.up-input{margin-top:7px}'+
    '.up-confirm{margin-top:7px;width:100%;border:0;border-radius:8px;padding:9px;background:#4f7dff;color:#fff;font-weight:700;cursor:pointer}'+
    '.up-message{min-height:0;max-height:0;overflow:hidden;opacity:0;transform:translateY(-4px);font-size:12px;color:#ff8499;margin-top:0;transition:opacity .22s ease,transform .22s ease,max-height .22s ease,margin-top .22s ease}.up-message.up-message-visible{min-height:20px;max-height:60px;opacity:1;transform:translateY(0);margin-top:8px}.up-message.up-message-leaving{min-height:0;max-height:0;opacity:0;transform:translateY(-4px);margin-top:0}.up-notice{margin:10px 0;padding:9px;border-radius:8px;background:#173f2b;color:#9ce5b8;font-size:12px}'+
    '.up-team-title{font-weight:750;margin:13px 0 7px}.up-member{padding:9px 0;border-bottom:1px solid #303b4d}.up-member:last-child{border:0}.up-badge{font-size:11px;font-weight:700;border-radius:12px;padding:3px 6px;border:1px solid transparent;white-space:nowrap}.up-member-status-button{font-family:inherit;line-height:1.25;cursor:pointer;transition:filter .12s,transform .12s}.up-member-status-button:hover{filter:brightness(1.12);transform:translateY(-1px)}.up-member-status-button.b-online{border-color:#245c40}.up-member-status-button.b-busy{border-color:#7b2c3b}.up-member-status-button.b-away{border-color:#3d4a60}.b-online{background:#173f2b;color:#7be1a7}.b-busy{background:#4d1b25;color:#ff6b7a}.b-away,.b-offline{background:#303949;color:#c7d0df}.up-time{font-size:11px;color:#8390a4;margin-top:4px}'+
    '.up-chat-system-event{display:flex;justify-content:center;padding:2px 0;margin:0;line-height:1}.up-chat-system-event span{padding:3px 7px;border-radius:999px;background:#202a39;border:1px solid #303e52;color:#8fa0b8;font-size:9px;font-weight:600;text-align:center;line-height:1.2;box-shadow:none}.up-chat-system-event.join span{background:#202a39;border-color:#34445b;color:#9eabc0}.up-chat-list{height:auto;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;margin-top:8px;margin-right:-8px;margin-left:-5px;padding-right:14px;padding-left:5px;scrollbar-width:thin}.up-chat-date-divider{display:flex;align-items:center;gap:9px;margin:14px 0 8px;color:#8fa0b8;font-size:10px;font-weight:800;letter-spacing:.15px}.up-chat-date-divider:before,.up-chat-date-divider:after{content:"";height:1px;flex:1;background:#334158}.up-chat-date-divider span{padding:5px 10px;border:1px solid #334158;border-radius:999px;background:#182130;white-space:nowrap}.up-chat-item.group-middle .up-chat-bubble{border-radius:7px 14px 14px 7px;padding-top:5px;padding-bottom:5px}.up-chat-item.own.group-middle .up-chat-bubble{border-radius:14px 7px 7px 14px}.up-chat-item.group-end .up-chat-bubble{margin-bottom:2px}.up-chat-item.group-start{padding-top:7px}.up-chat-item.group-end{padding-bottom:7px}.up-chat-item.group-middle{padding-top:1px;padding-bottom:1px}.up-chat-avatar.avatar-hidden{visibility:hidden}.up-chat-audio-player{display:flex;align-items:center;gap:8px;min-width:220px;max-width:100%;margin-top:6px;padding:2px 0;border-radius:0;background:transparent;border:0;box-sizing:border-box;color:inherit}.up-chat-audio-play{width:30px;height:30px;flex:0 0 30px;border:0;border-radius:50%;background:#fff;color:#3159bd;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;box-shadow:0 1px 3px rgba(0,0,0,.12)}.up-chat-audio-wave{height:28px;flex:1;display:flex;align-items:center;justify-content:space-between;gap:2px;overflow:hidden;min-width:0}.up-chat-audio-wave span{display:block;width:2px;flex:1 1 2px;max-width:3px;min-width:1px;min-height:3px;border-radius:999px;background:currentColor;opacity:.46;font-weight:normal;transform:none;transition:opacity .12s linear}.up-chat-audio-time{font-size:10px;color:inherit;opacity:.92;font-variant-numeric:tabular-nums;min-width:30px;text-align:right;white-space:nowrap}.up-chat-header-info{font-size:10px;color:#8fa0b8;margin-top:2px}.up-chat-header-info .chat-online-dot{color:#55e58b}.up-chat-send{position:absolute;right:7px;bottom:7px;margin:0;width:28px;height:28px;border:0;border-radius:50%;padding:0;background:#4f7dff;color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}.up-chat-send:hover{background:#6b92ff;transform:translateY(-1px)}.up-chat-send .up-icon{width:15px;height:15px}.up-chat-list{scrollbar-width:thin;scrollbar-color:rgba(148,163,184,.72) rgba(30,41,59,.28)}.up-chat-list::-webkit-scrollbar{width:8px}.up-chat-list::-webkit-scrollbar-track{background:rgba(30,41,59,.22);border-radius:999px}.up-chat-list::-webkit-scrollbar-thumb{background:rgba(148,163,184,.72);border:2px solid rgba(24,33,48,.9);border-radius:999px}.up-chat-list::-webkit-scrollbar-thumb:hover{background:rgba(191,205,225,.95)}.up-chat-item{position:relative;display:flex;align-items:flex-end;gap:7px;padding:6px 0}.up-chat-item.own{flex-direction:row-reverse;cursor:context-menu}.up-chat-avatar{width:28px;height:28px;flex:0 0 28px;border-radius:50%;object-fit:cover;background:#273247;border:2px solid transparent;box-sizing:border-box}.up-chat-avatar.up-chat-presence-idle{border-color:#62a7ff;box-shadow:0 0 7px rgba(83,155,255,.6)}.up-chat-avatar.up-chat-presence-active{border-color:#55e58b;animation:upChatPresencePulse 1.9s ease-in-out infinite}@keyframes upChatPresencePulse{0%,100%{box-shadow:0 0 0 0 rgba(82,224,137,.12),0 0 7px rgba(82,224,137,.62)}50%{box-shadow:0 0 0 1px rgba(82,224,137,.28),0 0 10px rgba(82,224,137,.72)}}.up-chat-bubble{position:relative;max-width:78%;min-width:52px;padding:8px 11px;border-radius:16px 16px 16px 5px;background:linear-gradient(145deg,#2a3549,#252f41);color:#e7edf7;box-sizing:border-box;border:1px solid rgba(117,137,168,.16);box-shadow:0 4px 14px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.035);transition:transform .12s ease,box-shadow .12s ease}.up-chat-item.own .up-chat-bubble{border-radius:16px 16px 5px 16px;background:linear-gradient(145deg,#3967d1,#3159bd);border-color:rgba(122,157,255,.16);box-shadow:0 4px 14px rgba(23,67,160,.22),inset 0 1px 0 rgba(255,255,255,.07)}.up-chat-bubble{position:relative}.up-chat-own-meta,.up-chat-incoming-time{display:flex!important;align-items:center;justify-content:flex-end;gap:4px;width:100%;box-sizing:border-box;clear:both;margin-top:5px;text-align:right}.up-chat-photo.loading{display:block;width:220px;height:140px;max-width:100%;object-fit:cover;filter:blur(8px);transform:scale(.985);opacity:.72;background:linear-gradient(110deg,#273247 8%,#35445b 18%,#273247 33%);background-size:200% 100%;animation:upChatImagePlaceholder 1.3s linear infinite;transition:filter .2s,opacity .2s,transform .2s}@keyframes upChatImagePlaceholder{to{background-position-x:-200%}}.up-chat-photo{transition:filter .2s,opacity .2s,transform .2s}.up-chat-system-event.clear span{background:#273247;border-color:#4f7dff;color:#a9c2ff}.up-chat-photo{cursor:zoom-in}.up-chat-lightbox{position:fixed;inset:0;z-index:2147483647;background:rgba(5,8,13,.88);display:flex;align-items:center;justify-content:center;padding:28px;box-sizing:border-box;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.up-chat-lightbox.hidden{display:none}.up-chat-lightbox img{max-width:92vw;max-height:90vh;width:auto;height:auto;object-fit:contain;border-radius:12px;box-shadow:0 20px 70px #000b;border:1px solid #52627b}.up-chat-meta{display:flex;align-items:center;gap:7px;font-size:10px;color:#9eabc0}.up-chat-meta b{font-weight:750;color:#cbd5e4}.up-chat-item.own .up-chat-meta{justify-content:flex-end}.up-chat-read{font-size:11px;color:#aebbd0;margin-left:4px;cursor:help;user-select:none}.up-chat-read.read{color:#63a2ff}.up-chat-own-meta{text-align:right;min-height:13px}.up-chat-profile-btn{width:34px;height:34px;padding:0;border:0;border-radius:50%;background:#273247;cursor:pointer;overflow:hidden}.up-chat-profile-btn img{width:100%;height:100%;object-fit:cover;display:block}.up-chat-title-wrap{display:flex;align-items:center;gap:8px}.up-chat-profile-modal{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}.up-chat-profile-modal.hidden{display:none}.up-chat-profile-dialog{width:min(330px,calc(100vw - 40px));padding:18px;border:1px solid #40506a;border-radius:14px;background:#182130;box-shadow:0 18px 45px #000b}.up-chat-profile-preview{width:84px;height:84px;margin:0 auto 12px;border-radius:50%;object-fit:cover;background:#273247;border:2px solid #40506a;display:block}.up-chat-profile-file{width:100%;margin:8px 0;color:#cbd5e4;font-size:12px}.up-chat-profile-actions{display:flex;gap:7px}.up-chat-profile-actions button{flex:1;border:0;border-radius:8px;padding:9px;cursor:pointer;font-weight:750}.up-chat-profile-save{background:#4f7dff;color:#fff}.up-chat-profile-cancel{background:#273247;color:#cbd5e4}.up-chat-profile-message{min-height:18px;font-size:11px;color:#ff9aaa;margin:7px 0}.up-delete-action{position:absolute;right:4px;top:28px;border:1px solid #4a566b;border-radius:6px;background:#273247;color:#ff9aaa;padding:4px 7px;font:700 11px Segoe UI,Arial,sans-serif;cursor:pointer;box-shadow:0 5px 14px #0006;z-index:5}.up-delete-action:hover{background:#3a2530;color:#ffb5c1}.up-delete-action.hidden{display:none}.up-chat-meta{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#8fa0b8}.up-chat-text{font-size:13px;color:#e7edf7;white-space:pre-wrap;word-break:break-word;margin-top:4px}.up-chat-typing{display:flex;align-items:center;gap:7px;min-height:28px;margin:2px 0 3px 35px;color:#9eabc0;font-size:10px}.up-chat-typing.hidden{display:none}.up-chat-typing-avatar{width:22px;height:22px;border-radius:50%;object-fit:cover;border:1px solid #3a475b;background:#273247}.up-chat-typing-dots{display:inline-flex;align-items:center;gap:3px;padding:5px 7px;border-radius:10px 10px 10px 3px;background:#273247}.up-chat-typing-dots i{width:4px;height:4px;border-radius:50%;background:#aebbd0;animation:upTyping 1s infinite ease-in-out}.up-chat-typing-dots i:nth-child(2){animation-delay:.15s}.up-chat-typing-dots i:nth-child(3){animation-delay:.3s}@keyframes upTyping{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-3px);opacity:1}}.up-member-top{display:flex;align-items:center;gap:7px}.up-member-identity{display:flex;align-items:center;gap:6px;flex:1;min-width:0}.up-member-identity b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.up-member-version{font-size:10px;font-weight:700;color:#8fa0b8;background:#222d3d;border:1px solid #344158;border-radius:999px;padding:2px 5px;white-space:nowrap}.up-member-presence{width:8px;height:8px;border-radius:50%;flex:0 0 8px;background:#46505f;box-shadow:0 0 0 2px rgba(70,80,95,.12)}.up-member-presence.online{background:#579cff;box-shadow:0 0 7px rgba(87,156,255,.55)}.up-member-presence.chat{background:#51df88;box-shadow:0 0 7px rgba(81,223,136,.58)}.up-member-presence.offline{background:#46505f;box-shadow:none}.up-member-barui{width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#273247;color:#c6d1e1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}.up-member-barui .up-icon{width:15px;height:15px}.up-member-barui:hover{background:#36445b}.up-member-barui.active{background:#c52f48;color:#fff;animation:upbaruibtn .55s infinite alternate}.up-member-barui:disabled{opacity:.55;cursor:wait}.up-member-power{width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#273247;color:#c6d1e1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}.up-member-power .up-icon{width:15px;height:15px}.up-member-power:hover{background:#3b465b;color:#fff}.up-member-status-button{border:0;font:inherit;cursor:pointer;transition:filter .14s,transform .14s}.up-member-status-button:hover{filter:brightness(1.12);transform:translateY(-1px)}.up-member-status-button:focus-visible{outline:2px solid #7da7ff;outline-offset:2px}.up-member-power:disabled{opacity:.55;cursor:wait}.up-remote-overlay{position:absolute;inset:0;z-index:100;background:rgba(10,15,24,.68);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;border-radius:16px}.up-remote-overlay.hidden{display:none}.up-remote-dialog{width:100%;max-width:315px;background:#182130;border:1px solid #40506a;border-radius:14px;padding:14px;box-sizing:border-box;box-shadow:0 18px 45px #000b}.up-remote-title{font-size:15px;font-weight:800}.up-remote-sub{font-size:11px;color:#9aa8bc;margin-top:3px}.up-remote-statuses{display:flex;gap:6px;margin-top:12px}.up-remote-status{flex:1;border:1px solid #3a475b;border-radius:8px;padding:9px 6px;background:#111722;color:#dce5f2;cursor:pointer;font:700 12px Segoe UI,Arial,sans-serif}.up-remote-status:hover,.up-remote-status.active{background:#30405b;border-color:#5b7fc8}.up-remote-reason{margin-top:9px}.up-remote-reason.hidden{display:none}.up-remote-reason-menu{display:flex;flex-direction:column;gap:3px}.up-remote-reason-option{border:0;background:#111722;color:#dce5f2;border-radius:7px;padding:8px;text-align:left;cursor:pointer;font:12px Segoe UI,Arial,sans-serif}.up-remote-reason-option:hover,.up-remote-reason-option.active{background:#30405b}.up-remote-actions{display:flex;gap:7px;margin-top:12px}.up-remote-actions button{flex:1;border:0;border-radius:8px;padding:9px;font:800 12px Segoe UI,Arial,sans-serif;cursor:pointer}.up-remote-cancel{background:#273247;color:#cbd5e4}.up-remote-confirm{background:#4f7dff;color:#fff}.up-remote-confirm:disabled{opacity:.55;cursor:wait}.up-remote-message{min-height:18px;margin-top:7px;font-size:11px;color:#ff9aaa}.up-chat-text{font-size:13px;color:#e7edf7;white-space:pre-wrap;word-break:break-word;margin-top:4px}.up-chat-document{display:flex;align-items:center;gap:9px;max-width:100%;min-width:0;margin-top:6px;padding:10px;border:1px solid #52627b;border-radius:9px;background:#182130;color:#dbe5f5;text-decoration:none;box-sizing:border-box}.up-chat-document-blue{border-color:#3478d4;background:linear-gradient(110deg,#16345b,#182130 65%)}.up-chat-document-blue .up-chat-document-icon{color:#60a5fa}.up-chat-document-red{border-color:#c64b59;background:linear-gradient(110deg,#4b202b,#182130 65%)}.up-chat-document-red .up-chat-document-icon{color:#fb7185}.up-chat-document-green{border-color:#29966c;background:linear-gradient(110deg,#123f34,#182130 65%)}.up-theme-light .up-chat-document{color:#1b2637;border-width:1px;box-shadow:0 4px 12px rgba(20,35,55,.10)}.up-theme-light .up-chat-document-blue{background:linear-gradient(115deg,#cfe3ff 0%,#e7f1ff 48%,#f8fbff 100%);border-color:#6fa5f3}.up-theme-light .up-chat-document-red{background:linear-gradient(115deg,#ffd7df 0%,#ffe9ed 48%,#fff8f9 100%);border-color:#ee8297}.up-theme-light .up-chat-document-green{background:linear-gradient(115deg,#c9f7df 0%,#e1faed 48%,#f5fff9 100%);border-color:#63c99a}.up-theme-light .up-chat-document-blue .up-chat-document-icon{color:#245ec1}.up-theme-light .up-chat-document-red .up-chat-document-icon{color:#c21e4a}.up-theme-light .up-chat-document-green .up-chat-document-icon{color:#087a50}.up-theme-light .up-chat-document-download{color:#234f9f}.up-chat-document-green .up-chat-document-icon{color:#4ade80}.up-chat-document-icon{flex:none;font-size:22px;font-weight:900}.up-chat-document-name{min-width:0;flex:1;overflow-wrap:anywhere;font-size:12px;font-weight:700}.up-chat-document-download{flex:none;font-size:10px;font-weight:800;color:#a9c4ff}.up-chat-photo{display:block;box-sizing:border-box;min-width:0;max-width:min(260px,100%);max-height:210px;width:auto;height:auto;margin-top:6px;border:1px solid #3a475b;border-radius:9px;background:#111722;cursor:zoom-in;object-fit:contain;box-shadow:0 4px 14px #0004}.up-chat-media{display:block;box-sizing:border-box;min-width:0;width:auto;height:auto;max-width:min(220px,100%);max-height:150px;margin-top:6px;border:1px solid #3a475b;border-radius:9px;background:#111722;object-fit:contain;box-shadow:0 4px 14px #0004}.up-chat-media-video{width:min(220px,100%);height:auto;aspect-ratio:4/3;max-height:150px}.up-chat-profile-hover{position:fixed;z-index:2147483647;display:none;width:148px;padding:10px;box-sizing:border-box;border:1px solid #52627b;border-radius:12px;background:#182130;box-shadow:0 14px 40px #000b;pointer-events:none;text-align:center}.up-chat-profile-hover.show{display:block}.up-chat-profile-hover img{display:block;width:96px;height:96px;margin:0 auto 7px;border-radius:50%;object-fit:cover;border:2px solid transparent;background:#273247}.up-chat-profile-hover img.up-chat-presence-idle{border-color:#62a7ff;box-shadow:0 0 8px rgba(83,155,255,.62)}.up-chat-profile-hover img.up-chat-presence-active{border-color:#55e58b;animation:upProfilePresencePulse 1.9s ease-in-out infinite}@keyframes upProfilePresencePulse{0%,100%{box-shadow:0 0 0 0 rgba(82,224,137,.12),0 0 7px rgba(82,224,137,.62)}50%{box-shadow:0 0 0 1px rgba(82,224,137,.28),0 0 10px rgba(82,224,137,.72)}}.up-chat-profile-hover-name{font-size:12px;font-weight:750;color:#e7edf7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.up-chat-profile-hover-role{font-size:10px;color:#9eabc0;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.up-chat-compose{position:relative;display:flex;align-items:center;gap:9px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}.up-chat-input-wrap{position:relative;display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0;padding:5px 6px 5px 9px;border:1px solid #2b3a50;border-radius:15px;background:#111b2a;box-shadow:0 3px 12px rgba(0,0,0,.08)}.up-chat-input-wrap>.up-chat-attach{flex:0 0 28px;width:28px;height:30px;border:0;border-radius:8px;background:transparent;color:#9aabc3;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.up-chat-input-wrap>.up-chat-attach:hover{background:#26364d;color:#eaf2ff}.up-chat-input-wrap>.up-chat-record{flex:0 0 30px;width:30px;height:30px;border:0;border-radius:8px;background:transparent;color:#9aabc3;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:none}.up-chat-input-wrap>.up-chat-record:hover{background:#26364d;color:#eaf2ff;transform:none;box-shadow:none}.up-chat-input-wrap>.up-chat-record.recording{background:#c91e3b;color:#fff;box-shadow:0 0 0 3px #ff334f22}.up-chat-input-wrap>.up-chat-record svg{width:18px;height:18px}.up-chat-compose .up-chat-input{display:block;flex:1 1 auto;width:100%;min-width:0;height:34px;max-height:100px;box-sizing:border-box;padding:7px 2px;border:0;outline:0;resize:none;background:transparent;color:#edf4ff;font:14px Segoe UI,Arial,sans-serif}.up-chat-compose .up-chat-input::placeholder{color:#8493aa}.up-chat-tools{display:flex;align-items:center;gap:0;flex:0 0 auto;margin-top:0}.up-chat-send{position:static;flex:0 0 34px;width:34px;height:34px;margin:0;border:0;border-radius:50%;padding:0;background:linear-gradient(145deg,#368bff,#1760ed);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 9px #1478ff44;transition:transform .16s,filter .16s}.up-chat-send:hover{filter:brightness(1.12);transform:translateY(-1px)}.up-chat-send .up-icon{width:16px;height:16px}.up-chat-input-wrap .up-chat-emoji-btn{flex:0 0 28px;width:28px;height:30px;border:0;border-radius:9px;background:transparent;color:#9aabc3;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.up-chat-input-wrap .up-chat-emoji-btn:hover{background:#26364d;color:#eaf2ff}.up-chat-input-wrap .up-chat-emoji-btn .up-icon{width:18px;height:18px}.up-chat-compose>.up-chat-attach{flex:0 0 42px;width:42px;height:42px;border:1px solid #33445f;border-radius:50%;background:#202e43;color:#cbd8ec;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.up-chat-compose>.up-chat-attach:hover{background:#2d4260;color:#fff}.up-chat-tools .up-chat-record{width:42px;height:42px;flex:0 0 42px;border:1px solid #465266;border-radius:50%;background:#273247;color:#9aa7ba;box-shadow:none;transition:transform .18s,box-shadow .18s,background .18s,color .18s}.up-chat-tools .up-chat-record:hover{background:#1e4f91;border-color:#3989ff;color:#dcecff;transform:translateY(-1px);box-shadow:0 0 0 3px #1683ff20}.up-chat-tools .up-chat-record.recording{background:linear-gradient(145deg,#ff5369,#c91e3b);border-color:#ff8292;color:#fff;box-shadow:0 0 0 4px #ff334f22,0 3px 14px #ff334f55}.up-chat-tools .up-chat-record svg{width:21px;height:21px}.up-chat-tools .up-chat-record:disabled{opacity:.55;cursor:wait}@media(max-width:440px){.up-chat-compose{gap:6px;padding:0}.up-chat-compose>.up-chat-attach{flex-basis:36px;width:36px;height:36px}.up-chat-tools .up-chat-record{flex-basis:36px;width:36px;height:36px}.up-chat-input-wrap{gap:5px;padding-left:5px}}.up-mention-menu{position:absolute;left:0;bottom:calc(100% + 8px);z-index:20;display:flex;flex-wrap:wrap;gap:6px;width:100%;padding:7px;box-sizing:border-box;background:#182130;border:1px solid #3a475b;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.32)}.up-mention-menu.hidden{display:none}.up-mention-option{flex:0 0 auto;border:1px solid #344158;background:#243149;color:#dbe5f5;border-radius:8px;padding:6px 9px;cursor:pointer;font:12px Segoe UI,Arial,sans-serif}.up-mention-option:hover{background:#30405b;border-color:#4f7dff}.up-mention-option.up-mention-all{background:#3b315f;border-color:#8065c7;color:#fff}.up-chat-tools{display:flex;gap:6px;flex:0 0 auto;position:static}.up-chat-scroll-latest{position:absolute;right:14px;bottom:58px;width:32px;height:32px;border:1px solid #3d8bff;border-radius:50%;background:#2468d8;color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 4px 14px #0005;opacity:0;transform:translateY(5px) scale(.92);pointer-events:none;transition:opacity .18s ease,transform .18s ease;z-index:5}.up-chat-scroll-latest.show{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}.up-chat-scroll-latest.has-new-message:after{content:"";position:absolute;right:-3px;top:-3px;width:9px;height:9px;border-radius:50%;background:#ff405c;border:2px solid #19212e;box-shadow:0 0 0 0 rgba(255,64,92,.7);animation:upChatNewDotPulse 1s infinite}@keyframes upChatNewDotPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,64,92,.65);transform:scale(1)}50%{box-shadow:0 0 0 4px rgba(255,64,92,0);transform:scale(.86)}}.up-chat-scroll-latest:hover{background:#3984f4}.up-chat-scroll-latest svg{width:17px;height:17px}.up-chat-emoji-btn{width:38px;height:42px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid #3a475b;border-radius:8px;background:#273247;color:#dbe5f5;cursor:pointer}.up-chat-emoji-btn .up-icon{width:17px;height:17px}.up-chat-emoji-btn:hover{background:#35425a}.up-chat-attach{width:38px;height:42px;padding:0;border:1px solid #3a475b;border-radius:8px;background:#273247;color:#dbe5f5;cursor:pointer;font-size:17px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}.up-chat-attach:hover{background:#35425a}.up-chat-clear,.up-chat-back,.up-chat-library,.up-chat-repository{width:34px;height:34px;min-width:34px;padding:0;border:0;border-radius:8px;background:#273247;color:#c6d1e1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;font:700 12px Segoe UI,Arial,sans-serif}.up-chat-clear{background:#3a2730;color:#ff9aaa}.up-chat-clear .up-icon,.up-chat-library .up-icon{width:16px;height:16px}.up-chat-clear:hover{background:#552d3a}.up-chat-back:hover,.up-chat-library:hover{background:#35425a}.up-chat-uploading{display:flex;align-items:center;gap:8px;padding:12px 14px;color:#c8d5e8;font-size:12px;min-width:150px}.up-chat-upload-spinner{width:14px;height:14px;border:2px solid #52627b;border-top-color:#8db4ff;border-radius:50%;animation:upChatUploadSpin .7s linear infinite;flex:none}@keyframes upChatUploadSpin{to{transform:rotate(360deg)}}.up-chat-library-modal{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;z-index:2147483647!important;background:rgba(4,8,14,.78);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:clamp(6px,2vw,20px);box-sizing:border-box;overflow:auto;margin:0!important;}.up-chat-library-panel{position:relative;width:min(760px,calc(100vw - 16px));height:min(760px,calc(100vh - 16px));height:min(760px,calc(100dvh - 16px));max-height:calc(100dvh - 16px);display:flex;flex-direction:column;background:#19212e;border:1px solid #354258;border-radius:14px;box-shadow:0 20px 60px #000b;overflow:hidden;min-height:0}.up-chat-library-head{position:relative;z-index:2;flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 54px 10px 12px;border-bottom:1px solid #303d51;background:#19212e;min-height:52px;box-sizing:border-box}.up-chat-library-title{font-size:14px;font-weight:800;color:#edf2fb}.up-chat-library-close{position:absolute!important;right:8px!important;top:8px!important;z-index:2147483647!important;width:34px;height:34px;min-width:34px;flex:none;border:1px solid #52627b;border-radius:10px;background:#273247;color:#fff;cursor:pointer;font-size:20px;line-height:1;box-shadow:0 2px 8px #0005;display:flex;align-items:center;justify-content:center;pointer-events:auto;transition:background .15s,border-color .15s,transform .15s}.up-chat-library-close:hover{background:#3b4b64;border-color:#7c91b2;transform:scale(1.04)}.up-chat-library-viewing-image .up-chat-library-close{visibility:hidden!important;pointer-events:none!important}.up-chat-library-close:focus-visible{outline:2px solid #80aaff;outline-offset:2px}.up-chat-library-section-title{padding:12px 12px 4px;font-size:12px;font-weight:800;color:#a9c4ff;border-top:1px solid #354258}.up-chat-library-documents{display:flex;flex:1 1 0;flex-direction:column;gap:6px;padding:8px 10px;min-height:0;max-height:none;overflow:auto;overscroll-behavior:contain}.up-chat-library-document{display:block;width:100%;min-width:0;padding:9px 10px;border:1px solid #354258;border-radius:8px;background:#182130;color:#dbe5f5;text-align:left;font:600 11px Segoe UI,Arial,sans-serif;overflow-wrap:anywhere;cursor:pointer}.up-chat-library-document:hover{border-color:#6b92ff;background:#202b3d}.up-chat-library-heading{display:flex;flex-direction:column;gap:3px;min-width:0}.up-chat-library-eyebrow{font-size:9px;letter-spacing:1.5px;font-weight:800;color:#8ba4c8}.up-chat-library-toolbar{flex:none;padding:12px 14px 0;background:#19212e}.up-chat-library-tabs{display:flex;gap:6px;padding:4px;background:#111a27;border:1px solid #303d51;border-radius:11px}.up-chat-library-tab{flex:1;min-width:0;padding:10px 12px;border:0;border-radius:8px;background:transparent;color:#9eabc0;font:700 12px Segoe UI,Arial,sans-serif;cursor:pointer}.up-chat-library-tab.active{background:#2b5cc0;color:#fff;box-shadow:0 2px 8px #0003}.up-chat-library-content{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}.up-chat-library-filters{display:flex;gap:8px;padding:12px 14px 4px;flex:none}.up-chat-library-search{flex:1;min-width:0;height:36px;padding:0 11px;border:1px solid #35465f;border-radius:9px;background:#111a27;color:#edf2fb;font:12px Segoe UI,Arial,sans-serif;outline:none;box-sizing:border-box}.up-chat-library-search:focus{border-color:#5c8fff;box-shadow:0 0 0 2px #3b82f633}.up-chat-library-filter{max-width:120px;height:36px;padding:0 8px;border:1px solid #35465f;border-radius:9px;background:#111a27;color:#dbe5f5;font:11px Segoe UI,Arial,sans-serif}.up-chat-library-documents{display:flex;flex:1 1 0;flex-direction:column;gap:8px;padding:8px 14px 16px;overflow:auto;overscroll-behavior:contain;min-height:0;max-height:none}.up-chat-library-document-card{display:flex;align-items:center;gap:12px;min-width:0;padding:12px;border:1px solid #354258;border-radius:11px;background:#111a27;color:#dbe5f5;box-sizing:border-box}.up-chat-library-doc-blue{border-color:#2d66ae;background:linear-gradient(110deg,#173355,#111a27 72%)}.up-chat-library-doc-red{border-color:#a83f50;background:linear-gradient(110deg,#48212c,#111a27 72%)}.up-chat-library-doc-green{border-color:#237653;background:linear-gradient(110deg,#143b30,#111a27 72%)}.up-chat-library-doc-icon{display:flex;align-items:center;justify-content:center;width:42px;height:46px;flex:none;border-radius:9px;background:#25344a;color:#93c5fd;font-size:11px;font-weight:900;letter-spacing:-.4px}.up-chat-library-doc-icon span{display:inline-flex;align-items:center;justify-content:center;min-width:30px;min-height:22px;padding:0 3px;border:1.5px solid currentColor;border-radius:4px;box-sizing:border-box;font-size:9px;letter-spacing:-.3px}.up-chat-library-doc-red .up-chat-library-doc-icon{background:#512833;color:#fb7185}.up-chat-library-doc-green .up-chat-library-doc-icon{background:#174837;color:#4ade80}.up-chat-library-doc-info{flex:1;min-width:0}.up-chat-library-doc-name{font-size:12px;font-weight:750;line-height:1.4;overflow-wrap:anywhere;color:#edf2fb}.up-chat-library-doc-meta{margin-top:4px;font-size:10px;color:#9eabc0}.up-chat-library-download{flex:none;border:1px solid #425674;border-radius:8px;padding:8px 10px;background:#263750;color:#dbeafe;font:700 10px Segoe UI,Arial,sans-serif;cursor:pointer}.up-chat-library-download:hover{background:#34517a}.up-chat-library-modal.up-theme-light .up-chat-library-toolbar,.up-chat-library-modal.up-theme-light .up-chat-library-head{background:#f7f9fc}.up-chat-library-modal.up-theme-light .up-chat-library-tabs{background:#e8edf5;border-color:#d4dce8}.up-chat-library-modal.up-theme-light .up-chat-library-tab{color:#52627b}.up-chat-library-modal.up-theme-light .up-chat-library-tab.active{background:#2859ad;color:#fff}.up-chat-library-modal.up-theme-light .up-chat-library-search,.up-chat-library-modal.up-theme-light .up-chat-library-filter{background:#fff;color:#1b2637;border-color:#ccd6e4}.up-chat-library-modal.up-theme-light .up-chat-library-document-card{color:#1b2637;box-shadow:0 3px 10px rgba(20,35,55,.07)}.up-chat-library-modal.up-theme-light .up-chat-library-doc-name{color:#1b2637}.up-chat-library-modal.up-theme-light .up-chat-library-doc-icon{background:#cfe3ff;color:#245ec1}.up-chat-library-modal.up-theme-light .up-chat-library-doc-red .up-chat-library-doc-icon{background:#ffd7df;color:#c21e4a}.up-chat-library-modal.up-theme-light .up-chat-library-doc-green .up-chat-library-doc-icon{background:#c9f7df;color:#087a50}.up-chat-library-modal.up-theme-light .up-chat-library-download{background:#e3edff;color:#234f9f;border-color:#b6cdf4}.up-chat-library-modal.up-theme-light .up-chat-library-download:hover{background:#d2e2ff}.up-chat-library-modal.up-theme-light .up-chat-library-grid .up-chat-library-item{color:#1b2637;border-color:#d4dce8}.up-chat-library-modal.up-theme-light .up-chat-library-sender{color:#2859ad}.up-chat-library-modal.up-theme-light .up-chat-library-doc-meta{color:#68778d}.up-chat-library-modal.up-theme-light .up-chat-library-doc-blue{background:linear-gradient(115deg,#cfe3ff 0%,#e7f1ff 48%,#f8fbff 100%);border-color:#6fa5f3}.up-chat-library-modal.up-theme-light .up-chat-library-doc-red{background:linear-gradient(115deg,#ffd7df 0%,#ffe9ed 48%,#fff8f9 100%);border-color:#ee8297}.up-chat-library-modal.up-theme-light .up-chat-library-doc-green{background:linear-gradient(115deg,#c9f7df 0%,#e1faed 48%,#f5fff9 100%);border-color:#63c99a}@media(max-width:520px){.up-chat-library-panel{width:calc(100vw - 12px);height:calc(100dvh - 12px);max-height:calc(100dvh - 12px);border-radius:12px}.up-chat-library-head{padding:10px 52px 10px 12px}.up-chat-library-toolbar{padding:10px 10px 0}.up-chat-library-filters{padding:10px 10px 4px}.up-chat-library-documents{padding:8px 10px 12px}.up-chat-library-document-card{gap:8px;padding:9px}.up-chat-library-doc-icon{width:36px;height:40px}}.up-chat-library-grid{padding:10px;overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr));align-content:start;gap:8px;min-height:0}.up-chat-library-item{min-width:0;border:1px solid #354258;border-radius:9px;background:#111722;padding:7px;color:#dbe5f5;display:flex;flex-direction:column;gap:5px;text-align:left;cursor:pointer}.up-chat-library-item:hover{border-color:#6b92ff;background:#202b3d}.up-chat-library-thumb{width:100%;height:clamp(64px,12vh,110px);object-fit:cover;border-radius:6px;background:#0b1018}.up-chat-library-meta{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0;width:100%}.up-chat-library-sender{font-size:10px;font-weight:700;color:#a9c4ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.up-chat-library-date{font-size:9px;color:#9eabc0;white-space:nowrap;flex:none}.up-chat-library-name{font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#dbe5f5}.up-chat-library-empty{padding:24px;text-align:center;color:#9eabc0;font-size:12px}.up-chat-library-modal.up-theme-light{background:rgba(20,28,40,.42)}.up-chat-library-modal.up-theme-light .up-chat-library-panel{background:#f7f9fc;border-color:#d7dee9;box-shadow:0 20px 60px #0003}.up-chat-library-modal.up-theme-light .up-chat-library-head{background:#f7f9fc;border-color:#d7dee9}.up-chat-library-modal.up-theme-light .up-chat-library-title{color:#1b2430}.up-chat-library-modal.up-theme-light .up-chat-library-item{background:#fff;border-color:#d7dee9;color:#1b2430}.up-chat-library-modal.up-theme-light .up-chat-library-item:hover{background:#eef4ff;border-color:#83a9f7}.up-chat-library-modal.up-theme-light .up-chat-library-sender{color:#315ca8}.up-chat-library-modal.up-theme-light .up-chat-library-date,.up-chat-library-modal.up-theme-light .up-chat-library-name{color:#64748b}.up-chat-library-modal.up-theme-light .up-chat-library-close{background:#e8edf4;border-color:#cbd5e1;color:#334155;box-shadow:0 2px 8px #0002}.up-chat-library-modal.up-theme-light .up-chat-library-close:hover{background:#dce5f0;border-color:#9aabc2}.up-chat-library-modal.up-theme-light .up-chat-library-thumb{background:#e8edf4}.up-chat-library-modal.up-theme-light .up-chat-library-empty{color:#64748b}@media(max-width:480px){.up-chat-library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:8px}.up-chat-library-thumb{height:clamp(58px,11vh,84px)}.up-chat-library-panel{border-radius:10px}}.up-chat-mention{color:#7fb1ff;font-weight:750}.up-chat-input{flex:1 1 auto;width:auto;min-width:0;min-height:42px;height:42px;max-height:90px;resize:vertical;padding:8px;border-radius:8px;border:1px solid #3a475b;background:#111722;color:#edf2fb;font:13px Segoe UI,Arial,sans-serif}.up-update{font-size:11px;color:#9caac0;margin-top:10px}.up-update button{margin-left:6px;border:0;background:#273247;color:#c6d1e1;border-radius:6px;padding:4px 7px;cursor:pointer}.up-update button:hover{background:#35425a}.up-update .up-update-now:disabled{opacity:.45;cursor:not-allowed;background:#202938;color:#7f8ca0}.up-update .up-update-now:disabled:hover{background:#202938}.up-history-list{overflow:auto;flex:1;min-height:0;margin-top:12px}.up-history-day{font-size:11px;font-weight:800;letter-spacing:.2px;color:#8fa0b8;margin:12px 0 7px;padding:0 2px}.up-history-item{padding:10px 11px;margin-bottom:6px;border:1px solid #2f3d52;border-radius:10px;background:linear-gradient(145deg,#1b2535,#161f2c);box-sizing:border-box}.up-history-meta{display:flex;gap:7px;align-items:center;flex-wrap:wrap;font-size:11px}.up-history-meta>b{font-size:12px;color:#e4ebf5}.up-history-meta>span:first-child{color:#7f8ea4;font-variant-numeric:tabular-nums}.up-history-reason{font-size:11px;color:#aebbd0;margin-top:5px;padding-left:1px}.up-history-status{display:inline-flex;align-items:center;gap:5px;font-weight:750}.up-history-status-dot{width:8px;height:8px;border-radius:50%;display:inline-block;background:currentColor;box-shadow:0 0 7px currentColor}.up-history-status.online{color:#67dda0}.up-history-status.busy{color:#ff7180}.up-history-status.away{color:#b9c4d5}.up-history-empty{font-size:12px;color:#9aa8bc;padding:14px 0}'+
    '.up-login label{display:block;margin:12px 0 5px;font-weight:650}.up-login-fixed{padding:10px;border:1px solid #3a475b;border-radius:8px;background:#111722;color:#edf2fb;font-size:13px}.up-login button{width:100%;margin-top:15px;border:0;border-radius:8px;padding:10px;background:#4f7dff;color:#fff;font-weight:700;cursor:pointer}'+
    '.up-remote-overlay{position:fixed!important;inset:0!important;width:100vw;height:100vh;z-index:2147483646;background:rgba(5,9,16,.64);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;border-radius:0;overflow:auto}'+
    '.up-remote-dialog{width:min(360px,calc(100vw - 40px));max-height:calc(100vh - 40px);overflow:auto}'+
    '.up-chat-read-tooltip{position:fixed;z-index:2147483647;display:none;max-width:280px;padding:7px 9px;border:1px solid #40506a;border-radius:8px;background:#182130;color:#edf2fb;font:11px Segoe UI,Arial,sans-serif;box-shadow:0 10px 25px #0008;pointer-events:none;white-space:nowrap}'+
    '.up-chat-read-tooltip.show{display:block}'+
    '.up-chat-emoji-menu{position:fixed;right:auto;bottom:auto;z-index:2147483647;width:270px;max-width:calc(100vw - 16px);height:min(390px,calc(100vh - 16px));overflow:hidden;padding:8px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;background:#182130;border:1px solid #3a475b;border-radius:10px;box-shadow:0 10px 30px #0008}.up-chat-emoji-search{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #3a475b;border-radius:8px;background:#111b2a;color:#edf2fb;outline:0}.up-chat-emoji-categories{display:flex;gap:3px;justify-content:space-between;border-bottom:1px solid #334158;padding-bottom:5px}.up-chat-emoji-categories button{border:0;border-radius:6px;background:transparent;color:#fff;font-size:18px;padding:4px;cursor:pointer}.up-chat-emoji-grid{overflow:auto;min-height:0;flex:1}.up-chat-emoji-group{display:flex;flex-wrap:wrap;gap:3px;scroll-margin-top:4px}.up-chat-emoji-heading{width:100%;font-size:11px;font-weight:750;color:#a9c7ef;padding:7px 2px 3px}.up-chat-emoji{flex:0 0 32px;width:32px;height:32px;border:0;border-radius:7px;background:transparent;color:#fff;font-size:20px;cursor:pointer}.up-chat-emoji-menu.hidden{display:none}.up-chat-emoji{width:32px;height:32px;border:0;border-radius:7px;background:transparent;color:#fff;font-size:20px;cursor:pointer}.up-chat-emoji:hover{background:#273247}.up-chat-context-menu{position:fixed;z-index:2147483647;display:none;min-width:170px;padding:6px;background:#182130;border:1px solid #40506a;border-radius:10px;box-shadow:0 12px 32px #0009}.up-chat-context-menu.show{display:block}.up-chat-context-action{display:flex;align-items:center;gap:7px;width:100%;border:0;background:transparent;color:#edf2fb;border-radius:7px;padding:8px;text-align:left;cursor:pointer;font:12px Segoe UI,Arial,sans-serif}.up-chat-context-action:hover{background:#273247}.up-chat-context-reaction-row{display:flex;gap:3px;padding:4px 2px 2px;border-top:1px solid #334158;margin-top:4px}.up-chat-quoted{margin-bottom:6px;padding:5px 7px;border-left:3px solid #7aa2ff;background:#202b3d;border-radius:6px;font-size:10px;color:#b8c6d9}.up-chat-quoted b{display:block;color:#8eb2ff;margin-bottom:2px}.up-chat-reactions{display:flex;gap:4px;flex-wrap:wrap;margin-top:5px}.up-chat-reaction{border:0;border-radius:10px;background:#202c40;color:#fff;padding:2px 6px;font-size:12px;cursor:pointer}.up-chat-reaction.mine{background:#39558a}.up-chat-reply-bar{display:flex;align-items:center;gap:7px;margin-bottom:6px;padding:7px 9px;border-left:3px solid #4f7dff;background:#202b3d;border-radius:7px;color:#dce5f2}.up-chat-reply-bar.hidden{display:none}.up-chat-reply-copy{flex:1;min-width:0;font-size:11px}.up-chat-reply-copy b{display:block;color:#7fb1ff}.up-chat-reply-close{border:0;background:transparent;color:#aebbd0;cursor:pointer;font-size:17px}'+
    '.up-chat-record{width:38px;height:42px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid #3a475b;border-radius:8px;background:#273247;color:#dbe5f5;cursor:pointer;font-size:17px}.up-chat-record.recording{background:#c52f48;color:#fff;animation:uprecord .7s infinite alternate}.up-chat-record:disabled{opacity:.55;cursor:wait}@keyframes uprecord{from{box-shadow:0 0 0 0 #ff334f55}to{box-shadow:0 0 0 7px #ff334f55}}.up-chat-recording-label{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);padding:7px 11px;border-radius:8px;background:#c52f48;color:#fff;font-size:11px;font-weight:800;white-space:nowrap;display:none;z-index:6;box-shadow:0 4px 14px #0004}.up-chat-record,.up-chat-send,.up-chat-record-cancel{transition:transform .18s ease,background-color .18s ease,color .18s ease,box-shadow .18s ease,opacity .18s ease}.up-chat-record.recording{transform:scale(.96)}.up-chat-send:active,.up-chat-record:active{transform:scale(.92)}.up-chat-recording-label.show{display:block}.up-chat-record-cancel{margin-left:5px;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #ff9baa;border-radius:50%;background:#7f1d31;color:#fff;font-size:15px;line-height:1;cursor:pointer}.up-chat-record-cancel:hover{background:#d42446}.up-chat-audio{display:block;width:240px;max-width:100%;margin-top:6px}'+
        '.up-health{position:absolute;right:0;bottom:55px;width:365px;height:520px;max-width:calc(100vw - 32px);max-height:calc(100vh - 79px);min-width:320px;min-height:420px;z-index:110;background:#182130;color:#edf2fb;padding:14px;box-sizing:border-box;border-radius:16px;border:1px solid #354258;box-shadow:0 16px 42px #000b;display:flex;flex-direction:column;overflow:hidden;resize:none}.up-health.hidden{display:none}.up-health-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.up-health-title{font-size:15px;font-weight:850}.up-health-sub{font-size:10px;color:#8fa0b8;margin-top:2px}.up-health-close{border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer}.up-health-list{overflow:auto;flex:1;min-height:0;margin-top:12px;display:flex;flex-direction:column;gap:7px}.up-health-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border:1px solid #344158;border-radius:9px;background:#111722}.up-health-left{display:flex;align-items:center;gap:8px;min-width:0}.up-health-led{width:8px;height:8px;border-radius:50%;background:#667085;flex:0 0 8px}.up-health-led.ok{background:#3bd17d;box-shadow:0 0 0 3px #3bd17d22}.up-health-led.warn{background:#e7b84b;box-shadow:0 0 0 3px #e7b84b22}.up-health-led.bad{background:#ff5b72;box-shadow:0 0 0 3px #ff5b7222}.up-health-name{font-size:12px;font-weight:750;white-space:nowrap}.up-health-detail{font-size:10px;color:#9eabc0;white-space:nowrap;text-align:right}.up-health-footer{font-size:10px;color:#7f8ca0;margin-top:8px;line-height:1.35}.up-health-members{margin-top:3px;padding-top:6px;border-top:1px solid #303b4d}.up-health-member{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0}.up-health-member b{font-size:11px}.up-health-member span{font-size:10px;color:#9eabc0}.up-health-refresh{margin-top:8px;width:100%;border:0;border-radius:8px;padding:8px;background:#273247;color:#dbe5f5;cursor:pointer;font-weight:700}.up-health-refresh:hover{background:#35425a}'+
    '#upstatus-root.up-theme-light{color:#1b2430}'+
    '#upstatus-root.up-theme-light #upstatus-card,#upstatus-root.up-theme-light #upstatus-history,#upstatus-root.up-theme-light #upstatus-chat{background:#f7f9fc;border-color:#d7dee9;color:#1b2430;box-shadow:0 16px 42px rgba(0,0,0,.18)}'+
    '#upstatus-root.up-theme-light .up-you,#upstatus-root.up-theme-light .up-reason,#upstatus-root.up-theme-light .up-time,#upstatus-root.up-theme-light .up-history-day,#upstatus-root.up-theme-light .up-history-reason,#upstatus-root.up-theme-light .up-history-empty{color:#64748b}'+
    '#upstatus-root.up-theme-light .up-chat-btn,#upstatus-root.up-theme-light .up-chat-library,#upstatus-root.up-theme-light .up-chat-repository,#upstatus-root.up-theme-light .up-chat-back,#upstatus-root.up-theme-light .up-chat-clear,#upstatus-root.up-theme-light .up-logout,#upstatus-root.up-theme-light .up-history-btn,#upstatus-root.up-theme-light .up-close,#upstatus-root.up-theme-light .up-notification-btn,#upstatus-root.up-theme-light .up-export{background:#e8edf4;color:#334155}'+
    '#upstatus-root.up-theme-light .up-notification-btn.enabled{background:#d7f4e5;color:#147044}'+
    '#upstatus-root.up-theme-light .up-chat-library,#upstatus-root.up-theme-light .up-chat-repository{background:#e8edf4;color:#334155;border:1px solid #d4dce8}#upstatus-root.up-theme-light .up-chat-library:hover,#upstatus-root.up-theme-light .up-chat-repository:hover{background:#dce7f5;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-member{border-color:#dbe2ec}'+
    '#upstatus-root.up-theme-light .up-member-version{background:#f1f5f9;border-color:#cbd5e1;color:#64748b}'+
    '#upstatus-root.up-theme-light .up-member-barui,#upstatus-root.up-theme-light .up-member-power{background:#e8edf4;color:#334155}'+
    '#upstatus-root.up-theme-light .up-chat-context-menu,#upstatus-root.up-theme-light .up-chat-reply-bar{background:#fff;color:#1e293b;border-color:#cbd5e1}#upstatus-root.up-theme-light .up-chat-context-action{color:#1e293b}#upstatus-root.up-theme-light .up-chat-context-action:hover{background:#eef2f7}#upstatus-root.up-theme-light .up-chat-reaction{background:#eef2f7;color:#1e293b}#upstatus-root.up-theme-light .up-chat-reply-copy b{color:#3567c8}#upstatus-root.up-theme-light .up-chat-reply-close{color:#64748b}#upstatus-root.up-theme-light .up-chat-quoted{background:#eef2f7;color:#475569}#upstatus-root.up-theme-light .up-chat-quoted b{color:#3567c8}#upstatus-root.up-theme-light .up-chat-attach,#upstatus-root.up-theme-light .up-chat-emoji-btn{background:#e8edf4;color:#334155;border-color:#cbd5e1}#upstatus-root.up-theme-light .up-chat-record{background:#fff;color:#334155;border-color:#cbd5e1}#upstatus-root.up-theme-light .up-chat-tools .up-chat-record:hover{background:#2563eb;color:#fff;border-color:#2563eb}#upstatus-root.up-theme-light .up-chat-tools .up-chat-record.recording{background:#c52f48;color:#fff;border-color:#ff667b}#upstatus-root.up-theme-light .up-reason-trigger,#upstatus-root.up-theme-light .up-reason-menu,#upstatus-root.up-theme-light .up-select,#upstatus-root.up-theme-light .up-input,#upstatus-root.up-theme-light .up-chat-input,#upstatus-root.up-theme-light .up-chat-photo,#upstatus-root.up-theme-light .up-mention-menu{background:#fff;border-color:#cbd5e1;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-reason-option,#upstatus-root.up-theme-light .up-mention-option{color:#1e293b;background:#f8fafc;border-color:#cbd5e1}'+
    '#upstatus-root.up-theme-light .up-mention-option.up-mention-all{background:#ede9fe;border-color:#a78bfa;color:#4c1d95}'+
    '#upstatus-root.up-theme-light .up-chat-mention{color:#2563eb;background:#dbeafe;border-radius:4px;padding:0 2px}'+
    '#upstatus-root.up-theme-light .up-status-icon.online{color:#168a4d}#upstatus-root.up-theme-light .up-status-icon.busy{color:#c52f48}#upstatus-root.up-theme-light .up-status-icon.away{color:#475569}#upstatus-root.up-theme-light .up-statuses-title{color:#64748b}#upstatus-root.up-theme-light .up-status.online{background:#d9f3e4;color:#168a4d}#upstatus-root.up-theme-light .up-status.busy{background:#f6dce1;color:#b4233d}#upstatus-root.up-theme-light .up-status.away{background:#e4e8ee;color:#475569}'+
    '#upstatus-root.up-theme-light .up-screen-share-panel{border-top-color:#c5d6ed}#upstatus-root.up-theme-light .up-screen-share-heading{color:#172033}#upstatus-root.up-theme-light .up-screen-share-status,#upstatus-root.up-theme-light .up-screen-share-message{color:#52647c}#upstatus-root.up-theme-light .up-screen-share-tile{border-color:#c5d6ed}'+
    '#upstatus-root.up-theme-light .up-voice-room{background:linear-gradient(135deg,#e3f0ff,#f3f7ff);border-color:#c5d6ed;box-shadow:0 5px 15px rgba(38,68,112,.10)}#upstatus-root.up-theme-light .up-voice-title{color:#172033}#upstatus-root.up-theme-light .up-voice-state,#upstatus-root.up-theme-light .up-voice-message,#upstatus-root.up-theme-light .up-voice-empty{color:#52647c}#upstatus-root.up-theme-light .up-voice-person{background:#fff;border-color:#c9d8ea;color:#233047}#upstatus-root.up-theme-light .up-voice-actions button{background:#dbe6f4;color:#233047}#upstatus-root.up-theme-light .up-voice-actions .up-voice-join{background:#18794e;color:#fff}#upstatus-root.up-theme-light .up-login label,#upstatus-root.up-theme-light .up-label,#upstatus-root.up-theme-light .up-team-title{color:#172033}'+
    '#upstatus-root.up-theme-light .up-login input:-webkit-autofill,#upstatus-root.up-theme-light .up-login input:-webkit-autofill:hover,#upstatus-root.up-theme-light .up-login input:-webkit-autofill:focus{-webkit-text-fill-color:#1e293b;-webkit-box-shadow:0 0 0 1000px #fff inset;box-shadow:0 0 0 1000px #fff inset;border-color:#cbd5e1}'+
    '#upstatus-root.up-theme-light .up-login input:-moz-autofill{box-shadow:0 0 0 1000px #fff inset;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-reason-option:hover,#upstatus-root.up-theme-light .up-mention-option:hover{background:#eef2f7}'+
    '#upstatus-root.up-theme-light .up-chat-item{border-color:#dbe2ec}'+
    '#upstatus-root.up-theme-light .up-chat-text{color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-chat-bubble{background:#e7edf5;color:#1e293b;box-shadow:0 3px 10px rgba(15,23,42,.12)}'+
    '#upstatus-root.up-theme-light .up-chat-item.own .up-chat-bubble{background:#dbeafe;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-chat-meta,#upstatus-root.up-theme-light .up-chat-meta b{color:#526176}'+
    '#upstatus-root.up-theme-light .up-chat-read{color:#64748b}'+
    '#upstatus-root.up-theme-light .up-chat-read.read{color:#1677ff}'+
    '#upstatus-root.up-theme-light .up-chat-emoji-menu{background:#fff;border-color:#cbd5e1;box-shadow:0 10px 30px rgba(0,0,0,.16)}'+
    '#upstatus-root.up-theme-light .up-chat-emoji:hover{background:#eef2f7}'+
    '#upstatus-root.up-theme-light .up-chat-record,#upstatus-root.up-theme-light .up-chat-photo,#upstatus-root.up-theme-light .up-chat-emoji-btn{background:#fff;color:#334155;border-color:#cbd5e1}'+
        '#upstatus-root.up-theme-light .up-update{color:#64748b}'+
    '#upstatus-root.up-theme-light .up-update button{background:#e8edf4;color:#334155}'+
    '#upstatus-root.up-theme-light .up-toast-stack .up-toast{background:rgba(255,255,255,.94);border-color:#d4dce7;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-toast-stack .up-toast-name{color:#526176}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-back{background:#e8edf4;color:#334155;border:1px solid #cbd5e1}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-back:hover{background:#dbeafe;color:#1d4ed8;border-color:#93c5fd}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-clear{background:#fee2e2;color:#be123c;border:1px solid #fecaca}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-clear:hover{background:#fecaca;color:#9f1239}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap{background:#fff;border-color:#cbd5e1;box-shadow:0 2px 8px rgba(15,23,42,.07)}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input{background:transparent;color:#1e293b}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input::placeholder{color:#94a3b8}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap .up-chat-emoji-btn{background:transparent;color:#475569}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap .up-chat-emoji-btn:hover{background:#e8edf4;color:#1d4ed8}'+
    '#upstatus-root.up-theme-light .up-remote-dialog{background:#fff;border-color:#cbd5e1;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-remote-sub{color:#64748b}'+
    '#upstatus-root.up-theme-light .up-remote-status{background:#f1f5f9;border-color:#cbd5e1;color:#334155}'+
    '#upstatus-root.up-theme-light .up-remote-status:hover,#upstatus-root.up-theme-light .up-remote-status.active{background:#dbeafe;border-color:#7aa2e8;color:#1e3a8a}'+
    '#upstatus-root.up-theme-light .up-remote-reason-option{background:#f1f5f9;color:#334155}'+
    '#upstatus-root.up-theme-light .up-remote-reason-option:hover,#upstatus-root.up-theme-light .up-remote-reason-option.active{background:#dbeafe}'+
    '#upstatus-root.up-theme-light .up-remote-cancel{background:#e8edf4;color:#334155}'+
    '#upstatus-root.up-theme-light .up-chat-notify-dot{border-color:#f7f9fc}'+
    '#upstatus-root.up-theme-light .up-health{background:#f7f9fc;color:#1b2430}#upstatus-root.up-theme-light .up-health-sub,#upstatus-root.up-theme-light .up-health-detail,#upstatus-root.up-theme-light .up-health-footer,#upstatus-root.up-theme-light .up-health-member span{color:#64748b}#upstatus-root.up-theme-light .up-health-close,#upstatus-root.up-theme-light .up-health-refresh{background:#e8edf4;color:#334155}#upstatus-root.up-theme-light .up-health-row{background:#fff;border-color:#dbe2ec}#upstatus-root.up-theme-light .up-health-members{border-color:#dbe2ec}'+
    '#upstatus-root.up-theme-light .up-notify-dot,#upstatus-root.up-theme-light .up-update-dot,#upstatus-root.up-theme-light .up-quick-chat-bubble{border-color:#f7f9fc}'+
    '.up-theme-btn{border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer;box-sizing:border-box;height:34px;min-width:34px;display:inline-flex;align-items:center;justify-content:center}'+
    '.up-theme-btn .up-icon{width:16px;height:16px}'+
    '.up-health-btn{border:0;border-radius:7px;padding:7px 9px;background:#273247;color:#c6d1e1;cursor:pointer;box-sizing:border-box;height:34px;min-width:34px;display:inline-flex;align-items:center;justify-content:center}.up-health-btn:hover{background:#35425a}.up-health-btn .up-icon{width:16px;height:16px}'+
    '#upstatus-root.up-theme-light .up-settings-menu{background:#fff;border-color:#d7dee9;box-shadow:0 12px 30px rgba(0,0,0,.16)}'+
    '#upstatus-root.up-theme-light .up-settings-menu button{color:#1e293b}#upstatus-root.up-theme-light .up-settings-menu button .up-icon{color:#1e293b}#upstatus-root.up-theme-light .up-settings-menu button:hover{background:#e8edf4}#upstatus-root.up-theme-light .up-login-fixed{background:#fff;border-color:#cbd5e1;color:#1e293b}'+
    '#upstatus-root.up-theme-light .up-settings-btn{background:#e8edf4;color:#334155}'+
    '.up-resize-handle{position:absolute;z-index:200;touch-action:none}.up-resize-n{left:10px;right:10px;top:-5px;height:10px;cursor:ns-resize}.up-resize-s{left:10px;right:10px;bottom:-5px;height:10px;cursor:ns-resize}.up-resize-e{top:10px;bottom:10px;right:-5px;width:10px;cursor:ew-resize}.up-resize-w{top:10px;bottom:10px;left:-5px;width:10px;cursor:ew-resize}.up-resize-ne{right:-5px;top:-5px;width:14px;height:14px;cursor:nesw-resize}.up-resize-nw{left:-5px;top:-5px;width:14px;height:14px;cursor:nwse-resize}.up-resize-se{right:-5px;bottom:-5px;width:14px;height:14px;cursor:nwse-resize}.up-resize-sw{left:-5px;bottom:-5px;width:14px;height:14px;cursor:nesw-resize}'+
    '#upstatus-card{background:linear-gradient(145deg,#1b2535 0%,#151d2a 100%);border-color:#34445c;box-shadow:0 20px 50px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.035)}'+
    '.up-head-identity{display:flex;align-items:center;gap:10px;min-width:0}.up-head-identity>div:last-child{min-width:0}.up-you{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative;top:-2px}.up-head-avatar{width:34px;height:34px;border-radius:50%;padding:2px;box-sizing:border-box;background:#273247;border:1px solid #3b4a62;flex:0 0 34px}.up-head-avatar-btn{cursor:pointer}.up-head-avatar-img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}'+
    '.up-statuses{gap:8px;margin:10px 0 8px}.up-status{flex:1;min-width:0;border:1px solid transparent;border-radius:10px;padding:10px 9px;display:flex;align-items:center;justify-content:center;gap:6px;transition:transform .15s,border-color .15s,box-shadow .15s,background .15s}.up-status:hover{transform:translateY(-1px)}.up-status.active{transform:translateY(-1px);box-shadow:0 0 0 1px currentColor inset,0 6px 18px rgba(0,0,0,.12)}.up-status.active.online{box-shadow:0 0 0 1px #55e58b inset,0 0 16px rgba(85,229,139,.16)}.up-status.active.busy{box-shadow:0 0 0 1px #ff6b7a inset,0 0 16px rgba(255,107,122,.13)}.up-status.active.away{box-shadow:0 0 0 1px #8090a8 inset,0 0 16px rgba(128,144,168,.12)}'+
    '.up-notice{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:10px 11px;border:1px solid #236b49;border-radius:10px;background:linear-gradient(90deg,#143b2b,#174732);color:#a9edc5}.up-notice .up-icon{width:15px;height:15px}.up-notice-ok{margin-left:auto;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#35c77a;color:#0e2b1e;font-weight:900;font-size:12px}'+
    '.up-voice-actions .up-screen-share-toggle{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;min-width:34px;padding:0;border:1px solid #405673;border-radius:9px;background:#293a52;color:#e5edf8;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}.up-voice-actions .up-screen-share-toggle:hover{transform:translateY(-1px);background:#354963}.up-voice-actions .up-screen-share-toggle.is-sharing{background:#b4233b!important;border-color:#e34b62!important;color:#fff!important}.up-voice-actions .up-screen-share-toggle:disabled{opacity:.65;cursor:wait}.up-screen-share-panel{box-sizing:border-box;overflow:hidden;max-height:0;opacity:0;margin-top:0;padding:0 10px;border-top:0 solid #354964;transition:max-height .32s cubic-bezier(.2,.7,.2,1),opacity .2s ease,margin-top .32s ease,padding .32s ease,border-top-width .32s ease}.up-screen-share-panel[aria-hidden="true"]{pointer-events:none}.up-screen-share-toolbar,.up-screen-share-heading,.up-screen-share-status,.up-screen-share-message{display:none!important}.up-screen-share-controls{display:none!important}.up-screen-share-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:0}.up-screen-share-tile{position:relative;min-width:0;overflow:hidden;border:1px solid #395475;border-radius:9px;background:#080e17;aspect-ratio:16/9}.up-screen-share-tile video{display:block;width:100%;height:100%;object-fit:contain;background:#080e17}.up-screen-share-fullscreen{position:absolute;right:7px;top:7px;z-index:3;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid #6b829f;border-radius:8px;background:#0b1423dd;color:#fff;cursor:pointer}.up-screen-share-fullscreen:hover{background:#24518a}.up-screen-viewer-overlay{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:rgba(5,10,20,.58);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);animation:upScreenViewerIn .16s ease-out}.up-screen-viewer-stage{position:relative;display:flex;align-items:center;justify-content:center;width:min(94vw,1400px);height:min(90vh,900px);border:1px solid #526783;border-radius:14px;overflow:hidden;background:#080e17;box-shadow:0 24px 90px #0009}.up-screen-viewer-stage video{display:block;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;background:#080e17}.up-screen-viewer-close{position:absolute;right:12px;top:12px;z-index:2;width:38px;height:38px;display:flex;align-items:center;justify-content:center;border:1px solid #7588a3;border-radius:50%;background:#111c2ddd;color:#fff;cursor:pointer}.up-screen-viewer-close:hover{background:#b4233b}@keyframes upScreenViewerIn{from{opacity:0}to{opacity:1}}.up-screen-share-label{position:absolute;left:6px;top:6px;z-index:1;border-radius:5px;background:#0b1423d9;padding:4px 6px;color:#e8f1ff;font-size:9px;font-weight:750}.up-voice-room{position:relative;margin:12px 0 14px;padding:10px 12px;border:1px solid #34445d;border-radius:13px;background:linear-gradient(135deg,#1c2b3e,#141d2a);cursor:pointer}.up-voice-room.is-empty{padding:7px 10px;margin:7px 0 9px;min-height:0}.up-voice-room.is-empty .up-voice-participants,.up-voice-room.is-empty .up-voice-message{display:none}.up-voice-room.is-empty .up-voice-head{gap:8px}.up-voice-room.is-empty .up-voice-state{margin-left:auto}.up-voice-room.is-joined{cursor:default}.up-voice-title .up-icon{width:14px;height:14px;vertical-align:middle}.up-voice-actions{position:absolute;right:10px;top:42px;margin:0;display:flex;align-items:center;gap:5px}.up-voice-actions button{width:34px;height:34px;min-width:34px;padding:0;display:inline-flex;align-items:center;justify-content:center;border:1px solid #405673;border-radius:9px;background:#293a52;color:#e5edf8;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}.up-voice-actions button:hover{transform:translateY(-1px);background:#354963}.up-voice-actions .up-voice-join{width:auto;min-width:58px;padding:0 10px;background:#176b49;color:#fff}.up-voice-actions .up-voice-mute.is-muted{background:#a9243b;border-color:#e34b62;color:#fff}.up-voice-actions .up-screen-share-toggle.is-sharing{background:#b4233b;border-color:#e34b62;color:#fff}.up-voice-actions .up-voice-leave{background:#b4233b;border-color:#e34b62;color:#fff}.up-voice-room.is-empty .up-voice-actions{display:none}.up-voice-room.is-joined .up-voice-participants{padding-right:166px;margin-top:10px;min-height:34px;align-items:center}.up-voice-room.is-joined{padding-bottom:12px}.up-voice-head{display:flex;align-items:center;gap:9px}.up-voice-title{font-weight:800;font-size:13px;color:#edf2fb}.up-voice-state{font-size:10px;color:#91a4bd;margin-top:3px}.up-voice-participants{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.up-voice-person{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;box-sizing:border-box;padding:0;border:0;border-radius:50%;background:transparent;position:relative;flex:0 0 auto;cursor:default;transition:filter .18s,box-shadow .18s}.up-voice-avatar{width:30px;height:30px;border-radius:50%;object-fit:cover;border:0;box-sizing:border-box}.up-voice-person.is-speaking{background:transparent;box-shadow:0 0 0 3px #3b82f655,0 0 13px 5px #3b82f688;animation:upVoiceSpeaking .8s ease-in-out infinite}@keyframes upVoiceSpeaking{0%,100%{box-shadow:0 0 0 1px #3b82f633,0 0 6px #3b82f633}50%{box-shadow:0 0 0 3px #3b82f655,0 0 15px #3b82f688}}.up-voice-mic-muted{display:inline-flex;color:#ff596d}.up-voice-mic-muted .up-icon,.up-voice-actions .up-icon{width:15px;height:15px}.up-voice-empty{font-size:10px;color:#91a0b5}.up-voice-actions{display:flex;gap:7px;margin-top:10px}.up-voice-actions button{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9px;padding:8px;background:#2b3d54;color:#e5edf8;cursor:pointer}.up-voice-actions .up-voice-join{width:auto;background:#247b54;color:#fff;font-size:11px;font-weight:750;padding:8px 12px}.up-voice-actions .up-voice-mute.is-muted{background:#8d2537}.up-voice-actions .up-voice-leave{background:#a92e43;color:#fff}.up-voice-actions button:disabled{opacity:.6}.up-voice-message{min-height:13px;margin-top:7px;font-size:10px;color:#9db0c9}.up-voice-actions .hidden{display:none!important}.up-team-title-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 8px}.up-team-title{margin:0}.up-team-count{font-size:10px;color:#6f819b;font-weight:700}.up-team{display:flex;flex-direction:column;gap:7px}.up-member{display:flex;align-items:center;gap:9px;padding:9px 9px;margin:0;border:1px solid #2d3a4e;border-radius:12px;background:linear-gradient(145deg,#182332,#141d29);box-shadow:0 5px 16px rgba(0,0,0,.12);transition:border-color .15s,transform .15s,background .15s}.up-member:hover{transform:translateY(-1px);border-color:#40536e;background:#1b2636}.up-member-main{display:flex;align-items:center;gap:9px;min-width:0;flex:1}.up-member-avatar-wrap{position:relative;display:inline-flex;flex:0 0 38px;width:38px;height:38px}.up-member-call-indicator{position:absolute;left:-5px;top:1px;width:19px;height:19px;border:2px solid #0f1724;border-radius:50%;background:#24c875;color:#fff;display:flex;align-items:center;justify-content:center;z-index:2;box-shadow:0 0 0 2px rgba(36,200,117,.15);padding:0;cursor:pointer;animation:upCallPhoneRock 1s ease-in-out infinite;transform-origin:50% 70%}.up-member-call-indicator svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.up-member-call-indicator:hover{background:#18a85e;transform:scale(1.08)}@keyframes upCallPhoneRock{0%,100%{transform:rotate(0)}20%{transform:rotate(-13deg)}40%{transform:rotate(10deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}@media(prefers-reduced-motion:reduce){.up-member-call-indicator{animation:none}}.up-member-avatar{width:38px;height:38px;flex:0 0 38px;border-radius:50%;object-fit:cover;background:#273247;border:2px solid #59677c;box-sizing:border-box;transition:border-color .18s,box-shadow .18s}.up-member-avatar.presence-active{border-color:#62a7ff;box-shadow:0 0 8px rgba(83,155,255,.58)}.up-member-avatar.presence-chat{border-color:#55e58b;box-shadow:0 0 8px rgba(85,229,139,.42)}.up-member-avatar.presence-offline{border-color:#59677c;box-shadow:none;filter:grayscale(1) brightness(.42) saturate(.45);opacity:.68}.up-member-info{min-width:0;flex:1}.up-member-sub{font-size:10.5px;color:#8d9bb0;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.up-member-separator{color:#52627a}.up-member-actions{display:flex;align-items:center;gap:5px;flex:0 0 auto}.up-member-actions .up-member-barui,.up-member-actions .up-member-power{width:30px;height:30px}.up-badge{min-width:52px;text-align:center}.up-member-version{background:#223047;border-color:#3a4b63}.up-member-top{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.up-update{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding:10px 10px;border:1px solid #2c3b52;border-radius:12px;background:linear-gradient(145deg,#151f2e,#121a26);box-sizing:border-box}.up-update-version{display:flex;align-items:center;gap:8px;min-width:0}.up-update-version>.up-icon{width:22px;height:22px;color:#7aa7ff;padding:5px;border-radius:50%;box-sizing:content-box;background:#20304a}.up-update-version b{display:block;font-size:11px;color:#dbe5f5}.up-update-status{display:block;font-size:10px;color:#7f8ea4;margin-top:2px}.up-update-actions{display:flex;align-items:center;gap:5px;flex:0 0 auto}.up-update button{margin:0;padding:6px 8px;border:1px solid #33445c;border-radius:7px;background:#1e2b3f;color:#cbd7e7}.up-update .up-update-check{border-color:#4165a0;color:#a9c7ff}.up-update .up-update-now{background:#4f7dff;border-color:#4f7dff;color:#fff}.up-update .up-update-now:disabled{background:#1b2534;border-color:#2a374a;color:#69788d}'+
    '#upstatus-root.up-theme-light #upstatus-card{background:linear-gradient(145deg,#ffffff 0%,#f5f8fc 100%);border-color:#d3dce8;box-shadow:0 20px 50px rgba(15,23,42,.15),inset 0 1px 0 rgba(255,255,255,.9)}'+
    '#upstatus-root.up-theme-light .up-head-avatar{background:#e8edf4;border-color:#d0d9e6}#upstatus-root.up-theme-light .up-team-count{color:#718096}'+
    '#upstatus-root.up-theme-light .up-status{box-shadow:none}.up-theme-light .up-status.active.online{box-shadow:0 0 0 1px #39bd76 inset,0 5px 14px rgba(16,185,129,.10)}.up-theme-light .up-status.active.busy{box-shadow:0 0 0 1px #e25568 inset,0 5px 14px rgba(225,29,72,.08)}.up-theme-light .up-status.active.away{box-shadow:0 0 0 1px #64748b inset,0 5px 14px rgba(100,116,139,.08)}'+
    '#upstatus-root.up-theme-light .up-notice{border-color:#a9dfc3;background:linear-gradient(90deg,#ecfbf3,#e5f8ee);color:#17633f}.up-theme-light .up-notice-ok{background:#35b974;color:#fff}'+
    '#upstatus-root.up-theme-light .up-team-title-row{border-color:#dbe3ed}#upstatus-root.up-theme-light .up-member{background:linear-gradient(145deg,#ffffff,#f7f9fc);border-color:#dce4ee;box-shadow:0 5px 16px rgba(15,23,42,.06)}#upstatus-root.up-theme-light .up-member:hover{background:#fff;border-color:#c5d2e2}'+
    '#upstatus-root.up-theme-light .up-member-sub{color:#64748b}.up-theme-light .up-member-separator{color:#94a3b8} .up-theme-light .up-member-avatar.presence-offline{border-color:#aab6c5}.up-theme-light .up-member-avatar.presence-active{border-color:#4f8fff}.up-theme-light .up-member-avatar.presence-chat{border-color:#32b96b}.up-theme-light .up-member-version{background:#f1f5f9;border-color:#cbd5e1;color:#64748b}'+
    '#upstatus-root.up-theme-light .up-update{background:linear-gradient(145deg,#ffffff,#f3f6fa);border-color:#dbe3ed}.up-theme-light .up-update-version>.up-icon{background:#eaf1ff;color:#356fe8}.up-theme-light .up-update-version b{color:#1e293b}.up-theme-light .up-update-status{color:#64748b}.up-theme-light .up-update button{background:#eef2f7;border-color:#d5deea;color:#334155}.up-theme-light .up-update .up-update-check{background:#edf4ff;border-color:#a9c5f5;color:#245fc4}.up-theme-light .up-update .up-update-now{background:#4f7dff;border-color:#4f7dff;color:#fff}.up-theme-light .up-update .up-update-now:disabled{background:#edf1f6;border-color:#e0e6ee;color:#9aa7b8}'+
    '#upstatus-root.up-theme-light .up-member-actions .up-member-barui,#upstatus-root.up-theme-light .up-member-actions .up-member-power{background:#edf2f7;color:#334155;border:1px solid #d6dfe9}'+
    '#upstatus-root.up-theme-light .up-member-actions .up-badge.b-online{background:#dff7ea;color:#137044}.up-theme-light .up-member-actions .up-badge.b-busy{background:#ffe5e9;color:#b4233c}.up-theme-light .up-member-actions .up-badge.b-away{background:#e9eef5;color:#475569}'
  });
  style.textContent += '#upstatus-card,#upstatus-history,#upstatus-chat,.up-health,.up-settings-menu{transition:opacity .18s ease,transform .18s ease,display .18s allow-discrete}#upstatus-card.hidden,#upstatus-history.hidden,#upstatus-chat.hidden,.up-health.hidden,.up-settings-menu.hidden{opacity:0;transform:translateY(8px) scale(.985)}@starting-style{#upstatus-card:not(.hidden),#upstatus-history:not(.hidden),#upstatus-chat:not(.hidden),.up-health:not(.hidden),.up-settings-menu:not(.hidden){opacity:0;transform:translateY(8px) scale(.985)}}@media(prefers-reduced-motion:reduce){#upstatus-card:not(.hidden),#upstatus-history:not(.hidden),#upstatus-chat:not(.hidden),.up-health:not(.hidden),.up-settings-menu:not(.hidden),.up-reason-menu:not(.hidden),.up-mention-menu:not(.hidden),.up-chat-emoji-menu:not(.hidden){animation:none!important;transition:none!important}}.up-update-prompt{position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(4,8,15,.58);backdrop-filter:blur(3px)}.up-update-prompt-box{width:min(360px,calc(100vw - 32px));box-sizing:border-box;background:#19212e;border:1px solid #3a4b66;border-radius:14px;padding:18px;box-shadow:0 20px 55px #000b;color:#edf2fb}.up-update-prompt-title{font-size:16px;font-weight:800;margin-bottom:7px}.up-update-prompt-text{font-size:12px;line-height:1.5;color:#aebbd0}.up-update-prompt-actions{display:flex;justify-content:flex-end;gap:7px;margin-top:16px}.up-update-prompt-actions button{border:1px solid #33445c;border-radius:7px;padding:7px 10px;background:#1e2b3f;color:#cbd7e7;cursor:pointer}.up-update-prompt-actions .up-update-prompt-now{background:#4f7dff;border-color:#4f7dff;color:#fff}.up-chat-list{flex:1 1 0;height:0;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:auto;overscroll-behavior:contain;padding-bottom:18px;scroll-padding-bottom:18px;box-sizing:border-box}.up-chat-compose{position:relative;z-index:3;flex:0 0 auto;min-height:0;background:inherit;padding-top:4px}.up-chat-typing{position:relative;z-index:3;flex:0 0 auto}.up-chat-list>*:last-child{margin-bottom:2px}';
  style.textContent += '.up-chat-context-menu.up-theme-light-menu{background:#fff;color:#1e293b;border-color:#cbd5e1;box-shadow:0 12px 32px rgba(15,23,42,.18)}.up-chat-context-menu.up-theme-light-menu .up-chat-context-action{color:#1e293b}.up-chat-context-menu.up-theme-light-menu .up-chat-context-action:hover{background:#eef2f7}.up-chat-context-menu.up-theme-light-menu .up-chat-reaction{background:#eef2f7;color:#1e293b}'+
    '#upstatus-chat{height:min(470px,calc(100vh - 48px));min-height:min(360px,calc(100vh - 48px));max-height:calc(100vh - 32px);padding:14px}'+
    '#upstatus-chat .up-chat-emoji-menu{position:absolute;z-index:2147483647}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-attach{background:transparent;color:#9aabc3;border-color:transparent;transition:background .14s,color .14s}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-attach:hover{background:#26364d;color:#eaf2ff}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-attach:active{background:transparent}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-record:active:not(.recording){background:transparent}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-record:disabled{background:transparent;color:#8493aa;opacity:.55;cursor:wait}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-attach{background:transparent;color:#475569;border-color:transparent}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-attach:hover{background:#e8edf4;color:#1d4ed8}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-attach:active{background:transparent;color:#475569}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-record{background:transparent;color:#475569;border-color:transparent;box-shadow:none}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-record:hover:not(.recording):not(:disabled){background:#e8edf4;color:#1d4ed8}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-record.recording{background:#c52f48;color:#fff;border-color:#ff667b;box-shadow:0 0 0 3px #c52f4822}'+
    '#upstatus-root.up-theme-light #upstatus-chat .up-chat-input-wrap>.up-chat-record:disabled{background:transparent;color:#94a3b8;opacity:.6;cursor:wait}'+
    '#upstatus-chat .up-chat-input-wrap{align-items:center;min-height:44px}'+
    '#upstatus-chat .up-chat-input-wrap .up-chat-input{align-self:center;display:block;min-height:24px;height:24px;line-height:24px;padding:0 2px;margin:0;resize:none;box-sizing:border-box}'+
    '#upstatus-chat .up-chat-input-wrap .up-chat-input::placeholder{line-height:24px;vertical-align:middle}'+
    '#upstatus-chat .up-chat-input-wrap>.up-chat-emoji-btn{flex:0 0 28px;width:28px;height:30px}'+
    '@media(max-width:440px){#upstatus-chat{width:calc(100vw - 24px);max-width:calc(100vw - 24px);height:min(470px,calc(100vh - 32px));min-height:min(340px,calc(100vh - 32px));padding:12px}}'+
    '.up-patch-link{display:block;margin-top:3px;font-size:10px;color:#7f9dca;text-decoration:none;cursor:pointer;width:max-content}.up-patch-link:hover{text-decoration:underline;color:#a9c7ff}.up-patch-modal{position:fixed;inset:0;z-index:2147483647;background:rgba(4,8,14,.62);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}.up-patch-dialog{width:min(430px,calc(100vw - 40px));max-height:min(560px,calc(100vh - 40px));overflow:auto;box-sizing:border-box;border:1px solid #33445c;border-radius:16px;background:linear-gradient(145deg,#172131,#101722);color:#edf2fb;box-shadow:0 18px 55px rgba(0,0,0,.5);padding:18px}.up-patch-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.up-patch-title{font-size:15px;font-weight:800}.up-patch-close{border:0;background:#273247;color:#c6d1e1;border-radius:8px;width:28px;height:28px;cursor:pointer;font-size:16px}.up-patch-close:hover{background:#35425a}.up-patch-version{margin-top:14px;padding-top:13px;border-top:1px solid #29374b}.up-patch-version:first-of-type{margin-top:0;padding-top:0;border-top:0}.up-patch-version-title{font-size:12px;font-weight:800;color:#dbe5f5}.up-patch-list{margin:7px 0 0;padding-left:17px;color:#9eacc0;font-size:11px;line-height:1.55}.up-patch-list li{margin:2px 0}.up-theme-light .up-patch-link{color:#356fe8}.up-theme-light .up-patch-link:hover{color:#245fc4}.up-theme-light .up-patch-modal{background:rgba(15,23,42,.35)}.up-theme-light .up-patch-dialog{background:#fff;border-color:#d7dee9;color:#1e293b;box-shadow:0 18px 55px rgba(0,0,0,.2)}.up-theme-light .up-patch-close{background:#eef2f7;color:#334155}.up-theme-light .up-patch-close:hover{background:#e2e8f0}.up-theme-light .up-patch-version{border-color:#e2e8f0}.up-theme-light .up-patch-version-title{color:#1e293b}.up-theme-light .up-patch-list{color:#64748b}';
  style.textContent += '.up-chat-item.own{justify-content:flex-end!important;display:flex!important;width:100%!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important}.up-chat-item.own .up-chat-bubble{margin-left:auto!important;margin-right:0!important;align-self:flex-end!important}.up-chat-item.own .up-chat-avatar{display:none!important}.up-chat-item.own .up-chat-bubble{display:flex;flex-direction:column;align-items:stretch}.up-chat-item.own .up-chat-text{width:100%}.up-chat-own-meta{display:flex;justify-content:flex-end;align-items:center;gap:6px;clear:both;float:none;margin:6px 0 0 auto;width:max-content;max-width:100%;vertical-align:middle;line-height:1;font-size:11px;position:static}.up-chat-own-time{font-size:10px;color:#b8cbe2;line-height:1}.up-chat-read{font-size:15px;line-height:14px;font-weight:900;letter-spacing:-2px;color:#a2b0c3}.up-chat-read.read,.up-chat-read.read-all{color:#2be5c6!important;text-shadow:0 0 6px rgba(43,229,198,.24)}#upstatus-root.up-theme-light .up-chat-read{color:#77869b}#upstatus-root.up-theme-light .up-chat-read.read,#upstatus-root.up-theme-light .up-chat-read.read-all{color:#008f83!important;text-shadow:none}.up-chat-incoming-time{display:block;text-align:right;margin-top:4px;font-size:10px;color:#93a4bb}.up-chat-link-card{display:flex;align-items:center;gap:10px;max-width:100%;min-width:0;box-sizing:border-box;margin:8px 0 3px;padding:10px;border:1px solid #354b6a;border-radius:11px;background:rgba(9,17,29,.30);color:inherit;text-decoration:none;transition:background .15s,border-color .15s}.up-chat-link-card:hover{background:rgba(55,85,127,.3);border-color:#5c8bc9}.up-chat-link-icon{width:36px;height:36px;flex:0 0 36px;border-radius:9px;background:#233b5a;display:flex;align-items:center;justify-content:center;overflow:hidden}.up-chat-link-icon img{width:24px;height:24px;object-fit:contain}.up-chat-link-copy{display:flex;flex:1;flex-direction:column;min-width:0;gap:4px}.up-chat-link-copy strong{font-size:11px;font-weight:800;color:#a9c7ef;overflow-wrap:anywhere}.up-chat-link-copy span{font-size:11px;line-height:1.35;color:#b8c7dc;overflow-wrap:anywhere;word-break:break-word}.up-chat-link-open{font-size:18px;color:#93b9ee;align-self:flex-start}#upstatus-root.up-theme-light .up-chat-link-card{background:#f4f7fb;border-color:#cbd8e8;color:#1e293b}#upstatus-root.up-theme-light .up-chat-link-copy strong{color:#31598b}#upstatus-root.up-theme-light .up-chat-link-copy span{color:#526176}';
  style.textContent += '.up-chat-bubble{position:relative;padding-bottom:8px}.up-chat-bubble.has-text,.up-chat-bubble.has-link{display:flex;flex-direction:column;align-items:stretch;width:fit-content;max-width:78%;min-width:52px}.up-chat-bubble.has-text .up-chat-text{display:block;width:100%;min-width:0;box-sizing:border-box;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}.up-chat-bubble.has-text .up-chat-own-meta,.up-chat-bubble.has-text .up-chat-incoming-time,.up-chat-bubble.has-link .up-chat-own-meta,.up-chat-bubble.has-link .up-chat-incoming-time{align-self:stretch;flex:0 0 auto;float:none;clear:both;margin:5px 0 0!important;width:100%!important;max-width:100%!important;box-sizing:border-box;text-align:right;justify-content:flex-end}.up-chat-item.own .up-chat-own-meta{display:flex!important;justify-content:flex-end!important;align-items:center!important;gap:2px!important;float:none!important;clear:both!important;margin:6px 0 0 auto!important;width:max-content!important;max-width:100%!important;position:static!important;vertical-align:middle!important}.up-chat-read{font-size:10px!important;line-height:10px!important;letter-spacing:-1px!important;font-weight:400!important}.up-chat-read.read,.up-chat-read.read-all{color:#168bff!important;text-shadow:0 0 4px rgba(22,139,255,.35)!important}#upstatus-root.up-theme-light .up-chat-read.read,#upstatus-root.up-theme-light .up-chat-read.read-all{color:#168bff!important;text-shadow:0 0 4px rgba(22,139,255,.25)!important}.up-chat-reactions{clear:both}.up-chat-profile-hover-since{font-size:9px;color:#718096;margin-top:1px}.up-health-ping{font-variant-numeric:tabular-nums;font-weight:700;color:#8fa0b8}.up-health-ping.good{color:#75dba0}.up-health-ping.warn{color:#e7c56a}.up-health-ping.bad{color:#ff8499}.up-health-ping.pending{color:#7f8ea4}.up-health-member{display:flex;align-items:center;justify-content:space-between;gap:8px}.up-health-member .up-health-ping{margin-left:auto}';
  style.textContent += '.up-chat-list{padding-bottom:4px!important;scroll-padding-bottom:4px!important}.up-chat-compose{padding-top:2px!important}';
  style.textContent += '.up-chat-item:not(.own) .up-chat-meta b{color:var(--up-chat-sender-color)!important;font-weight:800!important}#upstatus-root.up-theme-light .up-chat-item:not(.own) .up-chat-meta b{color:var(--up-chat-sender-color-light)!important}.up-chat-item.group-start:not(.own) .up-chat-bubble{border-top-left-radius:7px}.up-chat-item.group-start:not(.own) .up-chat-bubble:before{content:"";position:absolute;left:-6px;top:10px;width:10px;height:12px;background:#2a3549;clip-path:polygon(100% 0,100% 100%,0 0);pointer-events:none}#upstatus-root.up-theme-light .up-chat-item.group-start:not(.own) .up-chat-bubble:before{background:#e7edf5}.up-chat-item:not(.own) .up-chat-bubble{padding-bottom:18px!important}.up-chat-item:not(.own) .up-chat-incoming-time{position:absolute!important;right:10px!important;bottom:5px!important;display:block!important;margin:0!important;text-align:right!important;font-size:10px!important;line-height:11px!important;font-variant-numeric:tabular-nums;color:#93a4bb}.up-chat-item.own .up-chat-bubble{padding-bottom:18px!important}.up-chat-item.own .up-chat-own-meta{position:absolute!important;right:10px!important;bottom:5px!important;display:flex!important;justify-content:flex-end!important;align-items:center!important;gap:2px!important;clear:none!important;float:none!important;margin:0!important;width:max-content!important;max-width:100%!important;line-height:1!important}';
  style.textContent += '.up-voice-actions{align-items:center}.up-voice-actions .up-voice-mute,.up-voice-actions .up-voice-leave{display:inline-flex;align-items:center;justify-content:center;line-height:0;padding:0}.up-voice-actions .up-icon{display:block;width:17px;height:17px;flex:0 0 17px;margin:0}.up-voice-actions .up-voice-leave .up-icon{width:17px;height:17px;transform:none}.up-member-status-button{font-family:inherit;font-size:11px;font-weight:800;line-height:1.15;padding:5px 9px;border:1px solid rgba(255,255,255,.06);border-radius:999px;min-width:64px;text-align:center;box-shadow:inset 0 1px rgba(255,255,255,.035);cursor:pointer}.up-member-status-button.b-online{background:#173f2b;color:#7be1a7;border-color:#245c40}.up-member-status-button.b-busy{background:#4d1b25;color:#ff6b7a;border-color:#7b2c3b}.up-member-status-button.b-away,.up-member-status-button.b-offline{background:#303949;color:#c7d0df;border-color:#3d4a60}.up-update-compact{min-height:0!important;padding:3px 7px!important;gap:5px!important;border-radius:8px!important}.up-update-compact .up-update-version>.up-icon{width:18px!important;height:18px!important;padding:3px!important}.up-update-compact .up-update-version{gap:5px!important}.up-update-compact .up-update-version b{font-size:9px!important}.up-update-compact .up-patch-link,.up-update-compact .up-update-status{font-size:8px!important;margin-top:0!important}.up-update-compact .up-update-actions{gap:4px!important}.up-update-compact .up-update-actions button{padding:3px 5px!important;font-size:8px!important;line-height:1.1!important}';
  style.textContent += '.up-member-version{font-size:10px;font-weight:500;color:#8292a8;background:transparent;border:0;border-radius:0;padding:0;white-space:nowrap;flex:0 0 auto}.up-member-version:before{content:"·";margin-right:4px;color:#52627a}.up-member-top{align-items:baseline;gap:5px;flex-wrap:wrap}.up-member-top>b{min-width:0;overflow:visible;text-overflow:clip}.up-member-actions .up-badge{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;appearance:none;-webkit-appearance:none;font-family:inherit;font-size:11px;font-weight:800;line-height:1.15;padding:5px 9px;border:1px solid rgba(255,255,255,.06);border-radius:999px;min-width:64px;text-align:center}.up-member-actions .up-member-status-button{cursor:pointer}.up-notice{display:flex;align-items:center;gap:5px;margin:2px 0 6px;padding:0;border:0;border-radius:0;background:transparent;color:#8395ab;font-size:10px;opacity:.78;box-shadow:none}.up-notice .up-icon,.up-notice-ok{display:none!important}.up-voice-duration{font-size:10px;font-weight:500;color:#8ea4c0;font-variant-numeric:tabular-nums;white-space:nowrap}.up-voice-state{display:flex;align-items:center;gap:4px}.up-update{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;margin-top:3px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;box-sizing:border-box;opacity:.58;transition:opacity .15s}.up-update:hover{opacity:.9}.up-update-version{display:flex;align-items:center;gap:4px;min-width:0}.up-update-version>.up-icon{display:none!important}.up-update-version b{display:inline;font-size:9px;font-weight:500;color:#8492a6}.up-update-version>div{display:flex;align-items:center;gap:4px;flex-wrap:wrap}.up-update-version .up-patch-link{font-size:9px;color:#7185a2}.up-update-status{display:inline;font-size:9px;color:#718096;margin:0}.up-update-actions{display:flex;align-items:center;gap:3px;flex:0 0 auto}.up-update button{margin:0;padding:2px 4px;border:0;border-radius:4px;background:transparent;color:#7185a2;font-size:9px;line-height:1.2;cursor:pointer}.up-update button:hover{background:rgba(125,150,185,.08);color:#a5b7d1}.up-update .up-update-check{border:0;color:#8098bb}.up-update .up-update-now{background:transparent;border:0;color:#7185a2}.up-update .up-update-now:disabled{background:transparent;border:0;color:#56657a;opacity:.45}.up-voice-actions .up-voice-leave .up-icon{width:17px;height:17px;display:block;flex:0 0 17px;margin:0;transform:none}';
  style.textContent += '.up-team-status-menu{position:absolute;right:0;bottom:calc(100% + 7px);z-index:100;display:flex;flex-direction:column;gap:4px;min-width:106px;padding:6px;border:1px solid #3a4c65;border-radius:10px;background:#172233;box-shadow:0 12px 28px #0008}.up-team-status-menu>button,.up-team-reason button{display:flex;align-items:center;gap:6px;border:1px solid transparent;border-radius:7px;background:#26354a;color:#e6edf7;padding:6px 8px;font:800 10px/1.2 inherit;text-align:left;cursor:pointer;white-space:nowrap}.up-team-status-menu>button.active{border-color:#4f7dff;background:#24427a}.up-team-reason{display:flex;flex-direction:column;gap:4px;margin-top:5px;padding-top:5px;border-top:1px solid #3b4b61}.up-team-reason-title{font-size:9px;color:#aab9ce;font-weight:800;padding:3px}.up-team-reason .up-icon{width:12px;height:12px;flex:none}.up-team-status-wait{font-size:10px;color:#aebdd2;padding:4px 6px}';
  style.textContent += '.up-quick-chat-bubble{left:-7px;top:-7px;width:24px;height:24px;min-width:24px;min-height:24px;border:2px solid #19212e;background:#16a36a;color:#fff;overflow:hidden;transition:background .2s,border-color .2s,transform .2s,box-shadow .2s}.up-quick-chat-bubble .up-quick-chat-content{display:flex;align-items:center;justify-content:center;width:100%;height:100%;line-height:1;animation:none}.up-quick-chat-bubble .up-quick-chat-icon{display:block;width:15px;height:15px}.up-chat-title-wrap .up-chat-btn .up-quick-chat-icon{width:18px!important;height:18px!important;min-width:18px;min-height:18px;transform:none;overflow:visible}.up-chat-title-wrap .up-chat-btn{--up-chat-icon-cutout:#273247}#upstatus-root.up-theme-light .up-chat-title-wrap .up-chat-btn{--up-chat-icon-cutout:#e8edf4}.up-quick-chat-bubble .up-quick-chat-count{font:800 11px/1 Segoe UI,Arial,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.3px}.up-quick-chat-bubble.has-unread{background:#e11d48;border-color:#fb7185;animation:upQuickChatAlert 3.2s ease-in-out infinite}.up-quick-chat-bubble.has-unread:hover{background:#be123c;border-color:#fecdd3}.up-quick-chat-bubble.content-transition .up-quick-chat-content{animation:none}@keyframes upQuickChatSwap{0%{opacity:0;transform:scale(.55) rotate(-12deg)}100%{opacity:1;transform:scale(1) rotate(0)}}@keyframes upQuickChatAlert{0%,78%,100%{transform:translateX(0) scale(1);box-shadow:0 4px 10px #0008,0 0 0 0 #ff334f44}82%{transform:translateX(-2px) scale(1.04)}86%{transform:translateX(2px) scale(1.04);box-shadow:0 4px 10px #0008,0 0 0 4px #ff334f22}90%{transform:translateX(-1px) scale(1)}94%{transform:translateX(1px) scale(1)}}@media(prefers-reduced-motion:reduce){.up-quick-chat-bubble,.up-quick-chat-bubble .up-quick-chat-content{animation:none!important;transition:none!important}}';
  style.textContent += '@media(prefers-reduced-motion:reduce){.up-message,.up-chat-error-toast{transition:none!important}}';
  style.textContent += '.up-message:empty{display:none!important;min-height:0!important;margin:0!important;padding:0!important}.up-notice{margin-bottom:1px!important}.up-voice-room{margin-top:1px!important;margin-bottom:8px!important}.up-member-top{justify-content:flex-start!important;gap:5px!important;flex-wrap:wrap!important}.up-member-top>b{flex:0 1 auto!important;width:auto!important;min-width:0!important;max-width:100%!important}.up-member-version{flex:0 0 auto!important;margin-left:0!important}.up-voice-actions .up-voice-leave{align-items:center!important;justify-content:center!important;line-height:0!important;padding:0!important}.up-voice-actions .up-voice-leave .up-icon{width:17px!important;height:17px!important;display:block!important;flex:0 0 17px!important;margin:0!important;transform:none!important}';
  style.textContent += '.up-voice-room.is-empty{padding:12px!important;margin:7px 0 9px!important;min-height:0!important;border-color:#246e60!important;background:radial-gradient(ellipse at 100% 0%,rgba(20,184,116,.13),transparent 55%),linear-gradient(135deg,#172b36,#141d2a)!important;box-shadow:inset 0 0 0 1px rgba(45,212,191,.035)!important}.up-voice-room.is-empty:hover{border-color:#2b9b77!important;box-shadow:0 0 0 1px rgba(34,197,94,.10),0 7px 22px rgba(16,185,129,.08)!important}.up-voice-room.is-empty .up-voice-head{gap:8px!important}.up-voice-room.is-empty .up-voice-state{margin-left:auto!important}.up-voice-room.is-empty .up-voice-participants{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:3px!important;margin-top:7px!important;padding:0!important}.up-voice-empty{display:flex!important;flex-direction:column!important;gap:3px!important;font-size:11px!important;color:#d3e1ef!important}.up-voice-empty b{font-weight:750!important}.up-voice-empty small{font-size:10px!important;color:#8fa5bb!important}.up-voice-room.is-empty .up-voice-message{display:none!important}.up-voice-room.is-empty .up-voice-actions{display:flex!important;position:static!important;transform:none!important;justify-content:flex-end!important;margin-top:9px!important}.up-voice-room.is-empty .up-voice-actions .up-voice-join{width:auto!important;min-width:132px!important;min-height:35px!important;padding:8px 14px!important;border:1px solid #16a66a!important;border-radius:10px!important;background:linear-gradient(135deg,#0d9b65,#08784f)!important;color:#fff!important;box-shadow:0 4px 13px rgba(16,185,129,.18)!important;font-size:11px!important;font-weight:800!important}.up-voice-room.is-empty .up-voice-actions .up-voice-join:before{content:"";display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:#8af3bc;box-shadow:0 0 8px #6ee7b7;vertical-align:1px}.up-voice-room.is-empty .up-voice-actions .up-voice-join:disabled{opacity:.75!important}.up-voice-room.is-empty .up-voice-actions .up-voice-mute,.up-voice-room.is-empty .up-voice-actions .up-voice-leave{display:none!important}.up-voice-room.is-joining .up-voice-connection svg{animation:upVoiceConnecting 1s linear infinite}.up-voice-connection{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.up-voice-connection svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}.up-voice-connection.is-connecting{color:#fbbf24}.up-voice-connection.is-connected{color:#34d399}.up-voice-connection.is-connecting svg circle{stroke-dasharray:22 12;transform-origin:center;stroke:#fbbf24}.up-voice-ping{color:#8fa5bb;font-variant-numeric:tabular-nums}.up-voice-participants{flex-wrap:nowrap!important;gap:5px!important;width:100%!important;box-sizing:border-box!important;padding-right:0!important}.up-voice-room.is-joined .up-voice-participants{padding-right:0!important}.up-voice-person{flex:1 1 0!important;min-width:0!important;max-width:calc(33.333% - 4px)!important;overflow:hidden!important;gap:5px!important;padding:4px 6px!important;box-sizing:border-box!important}.up-voice-person b{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}.up-voice-person .up-voice-avatar{width:21px!important;height:21px!important;flex:0 0 21px!important}.up-voice-message:empty{display:none!important;min-height:0!important;margin:0!important;padding:0!important}.up-voice-message{min-height:0!important}.up-voice-actions .up-voice-join:disabled{cursor:wait!important}#upstatus-root.up-theme-light .up-voice-room.is-empty{background:linear-gradient(135deg,#e7f9f0,#f3f7ff)!important;border-color:#8bd7b2!important}#upstatus-root.up-theme-light .up-voice-empty{color:#233047!important}#upstatus-root.up-theme-light .up-voice-empty small{color:#52647c!important}';
  var root=node('div',{id:'upstatus-root'});
  var bubble=node('button',{id:'upstatus-bubble',title:'Abrir UpStatus'});
  var quickChatBubble=node('button',{className:'up-quick-chat-bubble',title:'Abrir Chat da equipe',type:'button','aria-label':'Abrir Chat da equipe'});
  var card=node('section',{id:'upstatus-card',className:'hidden'});
  var history=node('section',{id:'upstatus-history',className:'hidden'});
  var chat=node('section',{id:'upstatus-chat',className:'hidden'});
  var toastStack=node('div',{className:'up-toast-stack'});  var toastCountBadge=node('span',{className:'up-toast-count',textContent:'0',title:'Notificações pendentes'});  var remoteOverlay=node('div',{className:'up-remote-overlay hidden'});
  var chatProfileHover=node('div',{className:'up-chat-profile-hover'});
  var readTooltip=node('div',{className:'up-chat-read-tooltip'});
  var profileModal=node('div',{className:'up-chat-profile-modal hidden'});
  var health=node('section',{id:'upstatus-health',className:'up-health hidden'});
  var agenda=node('section',{id:'upstatus-agenda',className:'up-agenda hidden'});
  profileModal.innerHTML='<div class="up-chat-profile-dialog"><img class="up-chat-profile-preview" alt="Sua foto"><div class="up-label">Foto de perfil</div><input class="up-chat-profile-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><div class="up-chat-profile-message"></div><div class="up-chat-profile-actions"><button type="button" class="up-chat-profile-cancel">Cancelar</button><button type="button" class="up-chat-profile-save">Salvar foto</button></div></div>';
  root.appendChild(profileModal);
  var img=node('img',{className:'up-bubble-avatar',src:'',alt:'Foto de perfil'});
  img.src=profileFallback();
  root.style.right=GM_getValue(key+'right','24px');
  root.style.bottom=GM_getValue(key+'bottom','24px');
  bubble.innerHTML='<span class="up-notify-dot"></span><span class="up-update-dot" role="button" tabindex="0" aria-label="Instalar atualização"></span>';
  quickChatBubble.innerHTML='<span class="up-quick-chat-content up-quick-chat-symbol" aria-hidden="true"><svg class="up-quick-chat-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="up-chat-icon-bubble" d="M12 2.5C6.35 2.5 1.8 6.45 1.8 11.35c0 2.28.98 4.35 2.63 5.92-.4 1.72-1.38 3.15-2.55 4.3 3.1.14 5.68-.63 7.63-1.77.8.2 1.65.3 2.49.3 5.65 0 10.2-3.95 10.2-8.75S17.65 2.5 12 2.5Z" fill="currentColor"/><circle cx="7.7" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="12" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="16.3" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/></svg></span>';
  bubble.appendChild(img);
  voiceControlBubble=node('div',{className:'up-voice-control-bubble','aria-hidden':'true'});
  voiceControlBubble.innerHTML='<button type="button" class="up-voice-control-screen hidden" title="Abrir compartilhamento de tela" aria-label="Abrir compartilhamento de tela"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></button><span class="up-voice-control-speaker" title="Quem está falando"><svg class="up-voice-control-wave" viewBox="0 0 52 52" aria-hidden="true"><path d="M26 3 C38 3 49 14 49 26 S38 49 26 49 S3 38 3 26 S14 3 26 3Z"/><path d="M26 7 C36 7 45 16 45 26 S36 45 26 45 S7 36 7 26 S16 7 26 7Z"/><path class="up-voice-wave-bars" d="M7 26v-4m5 9v-12m5 16v-20m18 20v-20m5 16v-12m5 9v-4"/></svg><img class="up-voice-control-avatar" alt=""></span><button type="button" class="up-voice-control-mute" title="Silenciar microfone" aria-label="Silenciar microfone">'+iconSvg('mic')+'</button><button type="button" class="up-voice-control-speakers" title="Silenciar ᵤio da chamada" aria-label="Silenciar ᵤio da chamada">'+iconSvg('volume-2')+'</button><button type="button" class="up-voice-control-settings" title="Configurações de áudio" aria-label="Configurações de áudio">'+iconSvg('gear')+'</button><button type="button" class="up-voice-control-leave" title="Sair da chamada" aria-label="Sair da chamada">'+iconSvg('hangup')+'</button>';
  voiceControlAvatar=voiceControlBubble.querySelector('.up-voice-control-avatar');voiceControlWave=voiceControlBubble.querySelector('.up-voice-control-wave');
  voiceControlBubble.querySelector('.up-voice-control-mute').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();voiceRoomMute();});
  voiceControlBubble.querySelector('.up-voice-control-speakers').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();voiceRoomToggleSpeakers();});
  voiceControlBubble.querySelector('.up-voice-control-settings').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();voiceDeviceSettingsTogglePanel();});
  var miniScreenButton=voiceControlBubble.querySelector('.up-voice-control-screen');miniScreenButton.addEventListener('pointerdown',function(e){e.stopPropagation();});miniScreenButton.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(!card)return;stopHealthMonitor();history.classList.add('hidden');chat.classList.add('hidden');health.classList.add('hidden');card.classList.remove('hidden');voiceControlSyncVisibility();});
  voiceControlBubble.querySelector('.up-voice-control-leave').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();voiceRoomLeave();});
  style.textContent += '.up-voice-person{flex:0 1 auto!important;width:auto!important;max-width:calc(33.333% - 4px)!important;min-width:0!important}.up-voice-person b{max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}.up-voice-room{transition:padding .28s cubic-bezier(.2,.75,.25,1),margin .28s cubic-bezier(.2,.75,.25,1),background .22s ease,border-color .22s ease,box-shadow .22s ease}.up-voice-room .up-voice-head,.up-voice-room .up-voice-state,.up-voice-room .up-voice-participants,.up-voice-room .up-voice-message{transition:opacity .2s ease,transform .25s cubic-bezier(.2,.75,.25,1)}.up-voice-room.is-joining .up-voice-state{animation:upVoiceConnectingIn .22s ease-out both}.up-voice-room.is-joined .up-voice-person{animation:upVoiceChipIn .24s cubic-bezier(.2,.75,.25,1) both}.up-voice-room.is-joined .up-voice-actions button:not(.hidden){animation:upVoiceChipIn .24s cubic-bezier(.2,.75,.25,1) both}@keyframes upVoiceConnectingIn{from{opacity:.3;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}@keyframes upVoiceChipIn{from{opacity:0;transform:translateY(4px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}.up-voice-control-bubble{position:absolute;right:50px;bottom:0;display:flex;align-items:center;gap:6px;padding:5px 7px;border:1px solid #344b60;border-radius:17px;background:rgba(20,30,44,.96);box-shadow:0 7px 20px rgba(0,0,0,.38);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;visibility:hidden;pointer-events:none;transform:translateX(10px) scale(.96);transform-origin:right center;transition:opacity .18s ease,transform .24s cubic-bezier(.2,.75,.25,1),visibility .18s ease;z-index:8;box-sizing:border-box;min-height:48px}.up-voice-control-bubble.show{opacity:1;visibility:visible;pointer-events:auto;transform:translateX(0) scale(1)}.up-voice-control-speaker{position:relative;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;flex:0 0 38px;border-radius:50%;isolation:isolate}.up-voice-control-avatar{position:relative;z-index:2;width:30px;height:30px;border-radius:50%;object-fit:cover;border:2px solid #344b60;box-sizing:border-box;background:#202c3d;transition:border-color .18s ease,box-shadow .18s ease}.up-voice-control-bubble.is-speaking .up-voice-control-avatar{border-color:#34d399;box-shadow:0 0 8px rgba(52,211,153,.45)}.up-voice-control-bubble.is-muted .up-voice-control-avatar{border-color:#ef5269;box-shadow:0 0 7px rgba(239,82,105,.25)}.up-voice-control-wave{position:absolute;inset:-5px;width:48px;height:48px;z-index:1;fill:none;stroke:#34d399;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 3px rgba(52,211,153,.55));transition:opacity .15s ease,filter .15s ease;pointer-events:none}.up-voice-control-wave path:first-child{stroke-dasharray:2 3}.up-voice-control-wave path:nth-child(2){stroke-dasharray:1 3;opacity:.75}.up-voice-control-wave .up-voice-wave-bars{stroke-width:2.1;opacity:.7}.up-voice-control-bubble.is-speaking .up-voice-control-wave{animation:upVoiceOrganicWave .58s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px rgba(52,211,153,.8))}.up-voice-control-bubble.is-muted .up-voice-control-wave{stroke:#ef5269;filter:drop-shadow(0 0 3px rgba(239,82,105,.45));animation:none!important;opacity:.12!important}@keyframes upVoiceOrganicWave{from{transform:scale(.94);filter:drop-shadow(0 0 2px rgba(52,211,153,.4))}to{transform:scale(1.08);filter:drop-shadow(0 0 6px rgba(52,211,153,.85))}}.up-voice-control-bubble>button{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 34px;border:0;border-radius:10px;background:#2b3d54;color:#e5edf8;padding:0;cursor:pointer;transition:background .16s ease,transform .16s ease}.up-voice-control-bubble>button:hover{transform:translateY(-1px)}.up-voice-control-bubble .up-voice-control-mute.is-muted{background:#8d2537}.up-voice-control-bubble .up-voice-control-leave{background:#a92e43;color:#fff}.up-voice-control-bubble .up-icon{width:16px;height:16px;display:block}.up-voice-control-bubble .hidden{display:none!important}#upstatus-root.up-theme-light .up-voice-control-bubble{background:rgba(246,249,253,.97);border-color:#c7d5e5;box-shadow:0 7px 20px rgba(25,40,60,.18)}#upstatus-root.up-theme-light .up-voice-control-bubble>button:not(.up-voice-control-leave){background:#dbe6f4;color:#233047}@media(prefers-reduced-motion:reduce){.up-voice-control-bubble,.up-voice-control-wave,.up-voice-room,.up-voice-room .up-voice-head,.up-voice-room .up-voice-state,.up-voice-room .up-voice-participants,.up-voice-room .up-voice-message{animation:none!important;transition:none!important}}';
  style.textContent += '#upstatus-root .up-voice-room.is-empty{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:auto auto auto!important;column-gap:10px!important;row-gap:3px!important;align-items:center!important;padding:7px 8px!important;margin:7px 0 9px!important;min-height:0!important;box-sizing:border-box!important}#upstatus-root .up-voice-room.is-empty .up-voice-head{grid-column:1/-1!important;grid-row:1!important;gap:7px!important;min-height:18px!important}#upstatus-root .up-voice-room.is-empty .up-voice-title{display:flex!important;align-items:center!important;gap:6px!important;font-size:12px!important;line-height:18px!important}#upstatus-root .up-voice-room.is-empty .up-voice-title .up-icon{width:16px!important;height:16px!important}#upstatus-root .up-voice-room.is-empty .up-voice-state{margin:0 0 0 auto!important;font-size:10px!important;line-height:18px!important}#upstatus-root .up-voice-room.is-empty .up-voice-participants{display:flex!important;grid-column:1!important;grid-row:2!important;align-items:center!important;min-width:0!important;margin:0!important;padding:0!important;gap:0!important}#upstatus-root .up-voice-room.is-empty .up-voice-empty{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;text-align:left!important;gap:2px!important;min-width:0!important;width:100%!important;font-size:10px!important;font-weight:400!important;line-height:14px!important;color:#9aabba!important}#upstatus-root .up-voice-room.is-empty .up-voice-empty b{font-size:10px!important;font-weight:400!important;line-height:14px!important;color:#9aabba!important;text-align:left!important}#upstatus-root .up-voice-room.is-empty .up-voice-empty small{font-size:10px!important;font-weight:400!important;line-height:13px!important;color:#9aabba!important;text-align:left!important}#upstatus-root .up-voice-room.is-empty .up-voice-actions{display:flex!important;position:static!important;grid-column:2!important;grid-row:2!important;align-self:center!important;justify-content:flex-end!important;gap:0!important;margin:0!important;padding:0!important}#upstatus-root .up-voice-room.is-empty .up-voice-actions .up-voice-join{min-width:0!important;width:auto!important;min-height:32px!important;height:32px!important;padding:6px 12px!important;border:1px solid #16885f!important;border-radius:10px!important;background:#087f56!important;color:#fff!important;box-shadow:none!important;font-size:11px!important;font-weight:800!important;line-height:18px!important}#upstatus-root .up-voice-room.is-empty .up-voice-actions .up-voice-join:before{content:none!important}#upstatus-root .up-voice-room.is-empty .up-voice-message{display:block!important;grid-column:1/-1!important;grid-row:3!important;min-height:0!important;margin:0!important;padding:0!important;font-size:10px!important;line-height:13px!important;color:#aabcc9!important}#upstatus-root .up-voice-room.is-empty .up-voice-mute,#upstatus-root .up-voice-room.is-empty .up-voice-leave{display:none!important}#upstatus-root .up-voice-control-bubble{right:52px!important;bottom:1px!important;transform-origin:right center!important}#upstatus-root .up-voice-control-bubble .up-voice-control-leave{background:#b4233c!important;border:1px solid #e34a61!important;color:#fff!important}#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave{background:#fff!important;border:1px solid #dc3545!important;color:#c82333!important}#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave:hover{background:#fee2e2!important}#upstatus-root .up-voice-actions .up-voice-leave{background:#b4233c!important;border:1px solid #e34a61!important;color:#fff!important}#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave{background:#fff!important;border:1px solid #dc3545!important;color:#c82333!important}#upstatus-root .up-voice-person{flex:0 1 auto!important;width:max-content!important;max-width:calc(33.333% - 4px)!important;min-width:0!important}';
  style.textContent += '#upstatus-root,#upstatus-root *{-webkit-user-select:none!important;user-select:none!important;-webkit-tap-highlight-color:transparent}#upstatus-root input,#upstatus-root textarea,#upstatus-root select,#upstatus-root [contenteditable="true"],#upstatus-root .up-chat-text,#upstatus-root .up-chat-text *{-webkit-user-select:text!important;user-select:text!important}#upstatus-root .up-voice-control-bubble{right:52px!important;bottom:-3px!important}#upstatus-root .up-voice-control-bubble:before{content:"";position:absolute;right:-9px;top:50%;transform:translateY(-50%);border-top:8px solid transparent;border-bottom:8px solid transparent;border-left:9px solid #344b60;pointer-events:none}#upstatus-root .up-voice-control-bubble:after{content:"";position:absolute;right:-7px;top:50%;transform:translateY(-50%);border-top:7px solid transparent;border-bottom:7px solid transparent;border-left:8px solid rgba(20,30,44,.96);pointer-events:none}#upstatus-root.up-theme-light .up-voice-control-bubble:before{border-left-color:#c8d5e5}#upstatus-root.up-theme-light .up-voice-control-bubble:after{border-left-color:#f7faff}#upstatus-root .up-voice-control-bubble .up-voice-control-leave{position:relative;z-index:1}';
  style.textContent += '.up-chat-item:not(.own){align-items:flex-start!important}'+
    '.up-chat-item.group-start:not(.own) .up-chat-bubble:before{top:8px!important;left:-6px!important}'+
    '.up-chat-item.group-start:not(.own) .up-chat-bubble{border-radius:13px 13px 13px 4px!important}'+
    '.up-chat-item.group-middle:not(.own) .up-chat-bubble,.up-chat-item.group-end:not(.own) .up-chat-bubble{border-radius:4px 13px 13px 4px!important}'+
    '.up-chat-item.own.group-start .up-chat-bubble{border-radius:13px 13px 4px 13px!important}'+
    '.up-chat-item.own.group-middle .up-chat-bubble,.up-chat-item.own.group-end .up-chat-bubble{border-radius:13px 4px 4px 13px!important}'+
    '.up-chat-bubble:has(.up-chat-link-card){padding:4px!important;border-width:1px!important;box-shadow:none!important}'+
    '.up-chat-link-card{padding:7px!important;gap:8px!important;border-width:1px!important;border-radius:9px!important}'+
    '.up-chat-link-icon{width:32px!important;height:32px!important;flex-basis:32px!important}'+
    '.up-chat-bubble:has(.up-chat-photo){padding:4px!important;border-width:1px!important;box-shadow:none!important}'+
    '.up-chat-photo{display:block;max-width:100%;border-radius:7px}'+
    '.up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;width:auto!important}'+
    '.up-chat-bubble:has(.up-chat-text) .up-chat-incoming-time{display:inline-block!important;margin:0 0 0 8px!important;white-space:nowrap;vertical-align:baseline;line-height:1.2}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text){display:block!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;width:auto!important}'+
    '.up-chat-item.own .up-chat-own-meta{display:inline-flex!important;justify-content:flex-end!important;align-items:baseline!important;gap:3px!important;margin:0 0 0 8px!important;width:auto!important;max-width:100%;vertical-align:baseline;min-height:0}'+
    '.up-chat-item.own .up-chat-own-time{white-space:nowrap}'+
    '.up-update-dot{top:-5px!important}';
  style.textContent += '.up-chat-item{padding:2px 0!important}'+
    '.up-chat-item.group-start{padding-top:5px!important}'+
    '.up-chat-item.group-end{padding-bottom:5px!important}'+
    '.up-chat-item.group-middle{padding-top:0!important;padding-bottom:0!important}'+
    '.up-chat-bubble:has(.up-chat-text){padding:6px 9px!important;box-shadow:0 2px 7px rgba(0,0,0,.13),inset 0 1px 0 rgba(255,255,255,.025)!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text){display:flex!important;flex-flow:row wrap!important;align-items:baseline!important;column-gap:0!important;row-gap:2px!important;padding-bottom:6px!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-meta{display:flex!important;flex:0 0 100%!important;width:100%!important;margin:0 0 1px!important;line-height:1.15!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;flex:0 1 auto!important;width:auto!important;min-width:0!important;max-width:100%!important;margin:0!important;line-height:1.25!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-incoming-time{position:static!important;inset:auto!important;display:inline-block!important;flex:0 0 auto!important;width:auto!important;margin:0 0 0 7px!important;align-self:baseline!important;white-space:nowrap!important;line-height:1.15!important;font-size:10px!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text){display:flex!important;flex-flow:row wrap!important;align-items:baseline!important;justify-content:flex-start!important;padding:6px 9px!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;flex:0 1 auto!important;width:auto!important;min-width:0!important;max-width:100%!important;margin:0!important;line-height:1.25!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-own-meta{position:static!important;inset:auto!important;display:inline-flex!important;flex:0 0 auto!important;align-self:baseline!important;justify-content:flex-end!important;align-items:baseline!important;gap:2px!important;clear:none!important;float:none!important;margin:0 0 0 7px!important;width:auto!important;max-width:100%!important;min-height:0!important;line-height:1!important;vertical-align:baseline!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-own-time{white-space:nowrap!important;font-size:10px!important}'+
    '.up-chat-bubble:has(.up-chat-text) .up-chat-reactions{flex:0 0 100%!important;width:100%!important}';
  style.textContent += '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text),.up-chat-item.own .up-chat-bubble:has(.up-chat-text){width:fit-content!important;min-width:0!important;max-width:min(78%,430px)!important;box-sizing:border-box!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text){align-self:flex-start!important}'+
    '.up-chat-item.own .up-chat-bubble:has(.up-chat-text){align-self:flex-end!important;margin-left:auto!important;margin-right:0!important}'+
    '.up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-text,.up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-text{flex:0 1 auto!important;min-width:0!important;max-width:100%!important;overflow-wrap:anywhere!important}'+
    '.up-chat-item{row-gap:0!important}'+
    '.up-chat-item.group-start{margin-top:2px!important}'+
    '.up-chat-item.group-middle,.up-chat-item.group-end{margin-top:2px!important}'+
    '.up-chat-item.own+.up-chat-item.own{margin-top:4px!important}'+
    '.up-chat-item.group-start:not(.own) .up-chat-bubble{border-radius:13px 13px 13px 6px!important}'+
    '.up-chat-item.group-middle:not(.own) .up-chat-bubble{border-radius:6px 13px 13px 6px!important}'+
    '.up-chat-item.group-end:not(.own) .up-chat-bubble{border-radius:6px 13px 13px 13px!important}'+
    '.up-chat-item.own.group-start .up-chat-bubble{border-radius:13px 13px 6px 13px!important}'+
    '.up-chat-item.own.group-middle .up-chat-bubble{border-radius:13px 6px 6px 13px!important}'+
    '.up-chat-item.own.group-end .up-chat-bubble{border-radius:13px 6px 13px 13px!important}';
  style.textContent += '#upstatus-root.up-theme-light .up-chat-date-divider span{background:#e8eef7!important;border-color:#c8d5e6!important;color:#36516f!important}'+
    '#upstatus-root.up-theme-light .up-chat-date-divider:before,#upstatus-root.up-theme-light .up-chat-date-divider:after{background:#cbd6e5!important}'+
    '#upstatus-root.up-theme-light .up-chat-link-icon{background:#e2eaf5!important;border:1px solid #cbd8e8!important;box-sizing:border-box!important}';
  style.textContent += '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text){display:block!important;width:fit-content!important;max-width:min(86%,520px)!important;box-sizing:border-box!important;white-space:normal!important;padding:6px 9px!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-meta{display:block!important;width:auto!important;margin:0 0 2px!important;line-height:1.15!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;width:auto!important;max-width:100%!important;min-width:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;line-height:1.25!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble:has(.up-chat-text) .up-chat-incoming-time{display:inline!important;position:static!important;inset:auto!important;width:auto!important;margin:0 0 0 7px!important;white-space:nowrap!important;vertical-align:baseline!important;font-size:10px!important;line-height:1.15!important}'+
    '#upstatus-root .up-chat-item.own .up-chat-bubble:has(.up-chat-text){display:block!important;width:fit-content!important;max-width:min(86%,520px)!important;box-sizing:border-box!important;white-space:normal!important;padding:6px 9px!important}'+
    '#upstatus-root .up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-text{display:inline!important;width:auto!important;max-width:100%!important;min-width:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;line-height:1.25!important}'+
    '#upstatus-root .up-chat-item.own .up-chat-bubble:has(.up-chat-text) .up-chat-own-meta{display:inline-flex!important;position:static!important;inset:auto!important;width:auto!important;max-width:100%!important;margin:0 0 0 7px!important;vertical-align:baseline!important;white-space:nowrap!important}'+
    '#upstatus-root .up-chat-list{scrollbar-width:thin!important;scrollbar-color:transparent transparent!important}'+
    '#upstatus-root .up-chat-list::-webkit-scrollbar{width:5px!important;height:5px!important}'+
    '#upstatus-root .up-chat-list::-webkit-scrollbar-track{background:transparent!important}'+
    '#upstatus-root .up-chat-list::-webkit-scrollbar-thumb{background:transparent!important;border-radius:999px!important}'+
    '#upstatus-root .up-chat-list:hover{scrollbar-color:rgba(148,163,184,.72) transparent!important}'+
    '#upstatus-root .up-chat-list:hover::-webkit-scrollbar-thumb,#upstatus-root .up-chat-list.up-scrollbar-visible::-webkit-scrollbar-thumb{background:rgba(148,163,184,.72)!important}'+
    '#upstatus-root .up-chat-list.up-scrollbar-visible{scrollbar-color:rgba(148,163,184,.72) transparent!important}';
  root.append(style,bubble,voiceControlBubble,quickChatBubble,card,history,chat,toastStack,remoteOverlay,chatProfileHover,health,agenda); toastStack.appendChild(toastCountBadge);
  setBubbleStatus('offline');
  root.appendChild(readTooltip);
  document.documentElement.appendChild(root);
  voiceControlSyncVisibility();
  if(typeof MutationObserver!=='undefined'){var voiceControlObserver=new MutationObserver(function(){voiceControlSyncVisibility();});[card,history,chat,health,agenda].forEach(function(el){if(el)voiceControlObserver.observe(el,{attributes:true,attributeFilter:['class']});});}
  var updateDot=bubble.querySelector('.up-update-dot');
  if(updateDot){updateDot.addEventListener('pointerdown',function(e){e.stopPropagation();});updateDot.addEventListener('pointerup',function(e){e.preventDefault();e.stopPropagation();openUpdate();});updateDot.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openUpdate();}});}
  function panelBounds(panel){
    var availableW=Math.max(1,window.innerWidth-32),availableH=Math.max(1,window.innerHeight-79);
    var minW=Math.min(320,availableW),minH=Math.min(420,availableH);
    var maxW=Math.max(minW,Math.min(620,availableW));
    var maxH=Math.max(minH,Math.min(680,availableH));
    return {minW:minW,minH:minH,maxW:maxW,maxH:maxH};
  }
  function clampPanelSize(panel,w,h){
    var b=panelBounds(panel);
    w=Math.max(b.minW,Math.min(b.maxW,Math.round(w)));
    h=Math.max(b.minH,Math.min(b.maxH,Math.round(h)));
    panel.style.minWidth=b.minW+'px';panel.style.minHeight=b.minH+'px';
    panel.style.maxWidth=b.maxW+'px';panel.style.maxHeight=b.maxH+'px';
    panel.style.width=w+'px';panel.style.height=h+'px';
  }
  function setupPanelResize(panel,storageKey,defaultW,defaultH){
    var savedW=parseInt(GM_getValue(key+'width_'+storageKey,''),10),savedH=parseInt(GM_getValue(key+'height_'+storageKey,''),10);
    var w=(savedW>=320?savedW:Math.min(defaultW,Math.max(1,window.innerWidth-32)));
    var h=(savedH>=420?savedH:Math.min(defaultH,Math.max(1,window.innerHeight-79)));
    clampPanelSize(panel,w,h);
    var resizing=null;
    function edgeAt(e){
      var r=panel.getBoundingClientRect(),edge=9;
      var left=e.clientX-r.left<=edge,right=r.right-e.clientX<=edge,top=e.clientY-r.top<=edge,bottom=r.bottom-e.clientY<=edge;
      if(top&&left)return 'nw';if(top&&right)return 'ne';if(bottom&&left)return 'sw';if(bottom&&right)return 'se';
      if(top)return 'n';if(bottom)return 's';if(left)return 'w';if(right)return 'e';return '';
    }
    panel.addEventListener('pointermove',function(e){
      if(resizing)return;
      var dir=edgeAt(e),cursor={n:'ns-resize',s:'ns-resize',e:'ew-resize',w:'ew-resize',ne:'nesw-resize',sw:'nesw-resize',nw:'nwse-resize',se:'nwse-resize'}[dir]||'';
      panel.style.cursor=cursor;
    },true);
    panel.addEventListener('pointerleave',function(){if(!resizing)panel.style.cursor='';},true);
    panel.addEventListener('pointerdown',function(e){
      if(e.button!==undefined&&e.button!==0)return;
      var dir=edgeAt(e);if(!dir)return;
      e.preventDefault();e.stopPropagation();
      resizing={dir:dir,startW:panel.offsetWidth,startH:panel.offsetHeight,startX:e.clientX,startY:e.clientY};
      panel.style.cursor={n:'ns-resize',s:'ns-resize',e:'ew-resize',w:'ew-resize',ne:'nesw-resize',sw:'nesw-resize',nw:'nwse-resize',se:'nwse-resize'}[dir]||'';
      function move(ev){
        if(!resizing)return;
        var dx=ev.clientX-resizing.startX,dy=ev.clientY-resizing.startY,nextW=resizing.startW,nextH=resizing.startH;
        if(dir.indexOf('e')>=0)nextW=resizing.startW+dx;
        if(dir.indexOf('w')>=0)nextW=resizing.startW-dx;
        if(dir.indexOf('s')>=0)nextH=resizing.startH+dy;
        if(dir.indexOf('n')>=0)nextH=resizing.startH-dy;
        clampPanelSize(panel,nextW,nextH);
        ev.preventDefault();
      }
      function done(){
        document.removeEventListener('pointermove',move,true);
        document.removeEventListener('pointerup',done,true);
        document.removeEventListener('pointercancel',done,true);
        if(resizing){
          GM_setValue(key+'width_'+storageKey,panel.offsetWidth);
          GM_setValue(key+'height_'+storageKey,panel.offsetHeight);
        }
        resizing=null;panel.style.cursor='';
      }
      document.addEventListener('pointermove',move,true);
      document.addEventListener('pointerup',done,true);
      document.addEventListener('pointercancel',done,true);
    },true);
  }
  function setupResizePersistence(){
    setupPanelResize(card,'card',365,520);
    setupPanelResize(history,'history',365,520);
    setupPanelResize(chat,'chat',365,520);
    setupPanelResize(health,'health',365,520);
    window.addEventListener('resize',function(){
      [card,history,chat,health].forEach(function(panel){
        var w=panel.offsetWidth||365,h=panel.offsetHeight||520;
        clampPanelSize(panel,w,h);
      });
    });
  }
  setupResizePersistence();

  function setBubbleStatus(status){
    currentStatus=status||'offline';
    var colors={online:'#2e9b62',busy:'#b4233c',away:'#667085',offline:'#5b6574'};
    var borders={online:'#79e3a8',busy:'#ff6b7a',away:'#aeb8c7',offline:'#8b95a4'};
    bubble.style.background=colors[currentStatus]||colors.offline;
    bubble.style.borderColor=borders[currentStatus]||borders.offline;
    card.querySelectorAll('.up-status').forEach(function(btn){btn.classList.toggle('active',btn.classList.contains(currentStatus));});
  }
  function unlockAudio(){
    try{
      if(audioUnlocked)return;
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      audioCtx=audioCtx||new AC();
      if(audioCtx.state==='suspended')audioCtx.resume();
      var osc=audioCtx.createOscillator();
      var gain=audioCtx.createGain();
      osc.frequency.value=1;
      gain.gain.value=0.0001;
      osc.connect(gain);gain.connect(audioCtx.destination);
      osc.start();osc.stop(audioCtx.currentTime+0.01);
      audioUnlocked=true;
    }catch(e){}
  }
  function playMentionAlert(){
    try{
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      audioCtx=audioCtx||new AC();
      if(audioCtx.state==='suspended')audioCtx.resume();
      var now=audioCtx.currentTime;
      var gain=audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001,now);
      gain.gain.exponentialRampToValueAtTime(0.5,now+0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001,now+0.48);
      gain.connect(audioCtx.destination);
      [880,1174,1568].forEach(function(freq,i){
        var osc=audioCtx.createOscillator();
        osc.type='square';
        osc.frequency.setValueAtTime(freq,now+i*0.045);
        osc.connect(gain);
        osc.start(now+i*0.045);
        osc.stop(now+0.5);
      });
    }catch(e){}
  }
  ['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,unlockAudio,{passive:true,capture:true});});

  function setUnread(n){
    chatUnread=Number(n)||0;
    var unreadNow=Math.max(0,Math.floor(chatUnread));
    updateFaviconNotification(unreadNow);
    if(bubble){
      bubble.classList.toggle('has-unread-notification',unreadNow>0);
      bubble.title=unreadNow>0?('UpStatus: '+(unreadNow>99?'99+':unreadNow)+' mensagem(ns) não lida(s)'):'Abrir UpStatus';
    }
    var chatDot=card.querySelector('.up-chat-btn .up-chat-notify-dot');
    if(chatDot){chatDot.classList.toggle('show',chatUnread>0);chatDot.textContent='';chatDot.title=chatUnread>0?'Há mensagens novas no chat':'Sem mensagens novas';}
    var bubbleDot=bubble.querySelector('.up-notify-dot');
    if(bubbleDot){bubbleDot.classList.remove('show');bubbleDot.textContent='';bubbleDot.title='';}
    if(quickChatBubble){
      quickChatBubble.classList.toggle('has-unread',unreadNow>0);
      quickChatBubble.setAttribute('aria-label',unreadNow>0?('Abrir Chat da equipe, '+unreadNow+' mensagem(ns) não lida(s)'):'Abrir Chat da equipe');
      quickChatBubble.title=unreadNow>0?(unreadNow+' mensagem(ns) não lida(s)'):'Abrir Chat da equipe';
      var nextMarkup=unreadNow>0?'<span class="up-quick-chat-content up-quick-chat-count" aria-hidden="true">'+(unreadNow>99?'99+':unreadNow)+'</span>':'<span class="up-quick-chat-content up-quick-chat-symbol" aria-hidden="true"><svg class="up-quick-chat-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="up-chat-icon-bubble" d="M12 2.5C6.35 2.5 1.8 6.45 1.8 11.35c0 2.28.98 4.35 2.63 5.92-.4 1.72-1.38 3.15-2.55 4.3 3.1.14 5.68-.63 7.63-1.77.8.2 1.65.3 2.49.3 5.65 0 10.2-3.95 10.2-8.75S17.65 2.5 12 2.5Z" fill="currentColor"/><circle cx="7.7" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="12" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="16.3" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/></svg></span>';
      if(quickChatBubble.innerHTML!==nextMarkup){
        quickChatBubble.classList.add('content-transition');
        quickChatBubble.innerHTML=nextMarkup;
        void quickChatBubble.offsetWidth;
        setTimeout(function(){quickChatBubble.classList.remove('content-transition');},240);
      }
    }
  }
  function setUpdateAvailable(show,version){
    var dot=bubble.querySelector('.up-update-dot');
    if(!dot)return;
    dot.textContent='';dot.innerHTML=show?iconSvg('update'):'';
    dot.title=show?('Nova versão disponível: v'+version):'Sem atualização';
    dot.classList.toggle('show',!!show);
  }
  function openUpdate(url){
    var target=String(url||UPDATE_URL).trim();
    if(!/^https:\/\/(?:mvjqunhjxkbfcrxkjtgf|akbgmmpnnpwcwgcfrltw)\.supabase\.co\/functions\/v1\/(?:upstatus|upstatus-test|upstatus-351-test|upstatus-353-beta2|upstatus-354-beta1|upstatus-354-beta2|upstatus-354-beta3|upstatus-354-beta5|upstatus-354-beta6|upstatus-354-beta7|upstatus-355-beta1|upstatus-355-beta2|upstatus-356-beta1|upstatus-359-beta1|upstatus-361-beta1|upstatus-362-beta1|upstatus-362-beta2|upstatus-362-beta3)\/upstatus\.user\.js$/.test(target))target=UPDATE_URL;
    try{
      if(typeof GM_openInTab==='function'){
        var updateTab=GM_openInTab(target,{active:true,insert:true,setParent:true});
        if(updateTab){
          updateTab.onclose=function(){
            setTimeout(function(){try{location.reload()}catch(e){}},250);
          };
        }
        return;
      }
    }catch(e){}
    window.open(target,'_blank','noopener');
  }
  function closePopupAnimated(el,finish){if(!el||el.classList.contains('up-popup-closing'))return;var reduced=false;try{reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(reduced){if(finish)finish();return;}var style=document.getElementById('up-popup-exit-style');if(!style){style=document.createElement('style');style.id='up-popup-exit-style';style.textContent='.up-popup-closing{animation:upPopupExit .18s cubic-bezier(.4,0,1,1) both!important;pointer-events:none!important}@keyframes upPopupExit{to{opacity:0;transform:translateY(7px) scale(.97);filter:blur(1px)}}';document.head.appendChild(style);
}el.classList.add('up-popup-closing');var done=false;function finishOnce(){if(done)return;done=true;el.removeEventListener('animationend',onEnd);if(finish)finish();}function onEnd(e){if(e.target===el)finishOnce();}el.addEventListener('animationend',onEnd);setTimeout(finishOnce,240);}

  // beta8 regression guard: keep the main bubble visible and the joined voice room compact.
  (function(){var st=document.createElement('style');st.id='upstatus-beta9-3-room-layout';st.textContent='#upstatus-root{position:fixed!important;z-index:2147483647!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important}#upstatus-bubble{visibility:visible!important;opacity:1!important;pointer-events:auto!important}.up-voice-room.is-joined{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;column-gap:8px!important;padding:7px 9px!important;margin:5px 0 8px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}.up-voice-room.is-joined .up-voice-head{display:none!important}.up-voice-room.is-joined .up-voice-participants{grid-column:1;grid-row:1;display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:7px!important;min-width:0!important;overflow:hidden!important;margin:0!important;padding:0!important}.up-voice-room.is-joined .up-voice-person{width:34px!important;height:34px!important;flex:0 0 34px!important;border:0!important;border-radius:50%!important;background:transparent!important}.up-voice-room.is-joined .up-voice-avatar{width:30px!important;height:30px!important;border:0!important;border-radius:50%!important;object-fit:cover!important}.up-voice-room.is-joined .up-voice-actions{position:static!important;grid-column:2;grid-row:1;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:4px!important;max-width:100%!important;margin:0!important;padding:0!important}.up-voice-room.is-joined .up-voice-actions button{width:34px!important;height:34px!important;min-width:34px!important;max-width:34px!important;padding:0!important;border-radius:9px!important;flex:0 0 34px!important}.up-voice-room.is-joined .up-voice-state,.up-voice-room.is-joined .up-voice-message,.up-voice-room.is-joined .up-screen-share-status{display:none!important}.up-voice-room.is-joined .up-screen-share-panel{grid-column:1/-1;min-width:0!important}.up-screen-viewer-overlay{position:fixed!important;inset:0!important;z-index:2147483647!important;backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important}.up-screen-viewer-stage{width:min(94vw,1400px)!important;height:min(90vh,900px)!important;max-width:94vw!important;max-height:90vh!important}.up-screen-viewer-stage video{object-fit:contain!important}';(document.head||document.documentElement).appendChild(st);})();
  (function(){var st=document.createElement('style');st.id='upstatus-beta9-3-room-layout-fix';st.textContent=
'#upstatus-root .up-voice-room.is-joined{display:block!important;position:relative!important;grid-template-columns:none!important;grid-template-rows:none!important;align-items:initial!important;column-gap:normal!important;row-gap:normal!important;padding:12px!important;margin:12px 0 14px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-head{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:3px!important;grid-column:auto!important;grid-row:auto!important;min-height:38px!important;padding-right:142px!important;box-sizing:border-box!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-title{display:flex!important;align-items:center!important;gap:7px!important;font-size:13px!important;line-height:18px!important;color:#edf2fb!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-state{display:block!important;grid-column:auto!important;grid-row:auto!important;margin:0!important;font-size:10px!important;line-height:15px!important;color:#91a4bd!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-participants{display:flex!important;flex-wrap:wrap!important;grid-column:auto!important;grid-row:auto!important;align-items:center!important;gap:8px!important;min-width:0!important;overflow:visible!important;margin:10px 0 0!important;padding:0!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-person{position:relative!important;display:inline-flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;width:auto!important;height:auto!important;min-width:0!important;max-width:100%!important;flex:0 1 auto!important;padding:4px 10px 4px 4px!important;border:1px solid #344b60!important;border-radius:999px!important;background:#202c3d!important;box-sizing:border-box!important;overflow:visible!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-avatar{display:block!important;width:34px!important;height:34px!important;min-width:34px!important;min-height:34px!important;flex:0 0 34px!important;aspect-ratio:1/1!important;border:2px solid #526783!important;border-radius:50%!important;object-fit:cover!important;box-sizing:border-box!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-person b{display:block!important;max-width:160px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;color:#e5edf8!important;font-size:11px!important;font-weight:700!important;line-height:16px!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-person.is-speaking{border-color:#344b60!important;box-shadow:none!important;animation:none!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-person.is-speaking .up-voice-avatar{border-color:#4ade80!important;box-shadow:0 0 0 3px rgba(74,222,128,.24),0 0 14px rgba(74,222,128,.55)!important;animation:upBeta92Speaking .85s ease-in-out infinite!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-actions{position:absolute!important;top:10px!important;right:10px!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:4px!important;max-width:100%!important;margin:0!important;padding:0!important;grid-column:auto!important;grid-row:auto!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-actions button:not(.hidden){display:inline-flex!important;align-items:center!important;justify-content:center!important;width:34px!important;height:34px!important;min-width:34px!important;max-width:34px!important;padding:0!important;border-radius:9px!important;flex:0 0 34px!important;box-sizing:border-box!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-message{display:block!important;min-height:0!important;margin-top:8px!important;color:#91a4bd!important}'+
'#upstatus-root .up-voice-room.is-joined .up-screen-share-panel{display:block!important;grid-column:auto!important;min-width:0!important}'+
'#upstatus-root .up-voice-room.is-joined .up-screen-share-status{display:none!important}'+
'#upstatus-root .up-voice-room.is-joined .up-screen-share-grid{margin-top:0!important}'+
'#upstatus-root .up-voice-room.is-joined .up-voice-mic-muted{z-index:5!important}';
(document.head||document.documentElement).appendChild(st);})();

  function openPatchNotes(){
    var existing=root.querySelector('.up-patch-modal');
    if(existing)existing.remove();
    var modal=node('div',{className:'up-patch-modal'});
    modal.innerHTML='<div class="up-patch-dialog" role="dialog" aria-modal="true" aria-label="O que há de novo?"><div class="up-patch-head"><div class="up-patch-title">O que há de novo?</div><button type="button" class="up-patch-close" aria-label="Fechar">×</button></div><div class="up-patch-version"><div class="up-patch-version-title">v3.3.1</div><ul class="up-patch-list"><li>Balões de texto redimensionados pelo conteúdo; horário e ticks ficam na mesma linha sempre que houver espaço.</li><li>Barra de rolagem do chat padronizada com visual fino e ocultação automática após a rolagem.</li><li>Modo claro refinado: etiqueta de data e fundo dos ícones dos cartões de links adaptados ao tema.</li><li>Menções com @ agora ocultam o próprio usuário da lista de sugestões.</li><li>Administradores podem excluir mensagens de qualquer participante pelo menu do botão direito; demais usuários continuam limitados às próprias mensagens.</li><li>Mensagens pr&oacute;prias sem avatar ou nome repetido; hor&aacute;rio alinhado aos indicadores de leitura.</li><li>Ticks de leitura mais vis&iacute;veis: um tique ap&oacute;s a primeira leitura, dois quando dois colegas lerem, em verde-&aacute;gua de alto contraste.</li><li>Links do chat apresentados em cart&otilde;es clic&aacute;veis com dom&iacute;nio, endere&ccedil;o e favicon quando dispon&iacute;vel.</li><li>Home simplificada, sem controles individuais de telefone e power nos cartões.</li><li>Controle de status com feedback visual e fluxo de confirmação do Sale Smartly.</li><li>Painel permanente da sala de voz da equipe, com entrada manual, microfone e saída.</li><li>Áudio em grupo WebRTC mesh em teste.</li><li>Arquivos no chat e na Biblioteca agora têm degradês mais marcantes no modo claro, mantendo contraste e cores por tipo de arquivo.</li><li>Preservadas as cores intensas dos documentos no modo escuro e corrigidos detalhes visuais da Biblioteca.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.48</div><ul class="up-patch-list"><li>Personalização da tela vazia do Sale Smartly com imagem JPEG ou GIF local, preservando animação e transparência.</li><li>Chat mais confiável: carregamento e sincronização do histórico, rolagem, novas mensagens, notificações e recuperação do atalho flutuante.</li><li>Melhorias nos menus de emoji, nas imagens ampliadas e na experiência de mensagens de áudio.</li><li>Biblioteca de mídias com tamanho dos arquivos, remetente e data de envio, layout responsivo e suporte aos temas claro e escuro.</li><li>Fotos e vídeos da biblioteca abrem em visualização centralizada; ao fechar a mídia, a biblioteca continua aberta. Esc e clique fora fecham apenas a mídia.</li><li>Botão de fechar da biblioteca sempre acessível e ícone do bate-papo redesenhado para combinar com os demais controles.</li><li>Corrigidos problemas de inicialização do userscript e preservados os recursos existentes de chat, chamadas e sessão de atendimento.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.26</div><ul class="up-patch-list"><li>Corrigida a compatibilidade dos áudios gravados no Firefox com a reprodução no Chrome.</li><li>O gravador agora prioriza Ogg/Opus quando disponível e mantém WebM/Opus como fallback.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.25</div><ul class="up-patch-list"><li>Corrigido o clique direito nas mensagens do chat, restaurando as opções de responder, reagir e excluir a própria mensagem.</li><li>Corrigida a captura do menu de contexto para impedir que o menu nativo do navegador seja aberto sobre as mensagens do UpStatus.</li><li>Emojis do chat corrigidos para manter a renderização correta mesmo em ambientes com problemas de codificação.</li><li>Botão de gravação de áudio restaurado com o ícone 🎙️.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.24</div><ul class="up-patch-list"><li>Correções de renderização dos emojis do chat.</li><li>Restaurado o ícone do botão de gravação de áudio.</li><li>Melhorias leves no menu de contexto do chat.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.21</div><ul class="up-patch-list"><li>Atualizados os toques padrão de chamada e renovado o cache do áudio antigo para garantir que todos os usuários recebam a nova versão.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.19</div><ul class="up-patch-list"><li>Corrigido o ringtone órfão em chamadas recebidas, incluindo instâncias duplicadas do userscript e carregamentos assíncronos pendentes.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.18</div><ul class="up-patch-list"><li>Corrigido o toque de chamada no usuário que recebe a ligação: o ringtone agora é encerrado de forma determinística ao atender.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.17</div><ul class="up-patch-list"><li>Chat mais fluido ao enviar mensagens, com redução do flicker causado por redesenhos completos.</li><li>Mensagens enviadas agora são reconciliadas com o servidor sem reconstruir o chat inteiro quando não é necessário.</li><li>Corrigido o envio duplicado ao manter a tecla Enter pressionada.</li><li>Corrigido o reaparecimento do texto na caixa de mensagem após um envio já aceito pelo servidor.</li><li>Permite enviar mensagens consecutivas sem bloquear o envio enquanto a anterior é processada.</li><li>Melhorada a estabilidade do chat, incluindo preservação da posição de leitura e comportamento do scroll durante novas mensagens.</li><li>O chat agora evita acumular listeners de menu de contexto e seletor de emojis ao ser reaberto.</li><li>Chamadas de áudio consolidadas com WebRTC e Supabase Realtime para sinalização entre os usuários.</li><li>Mini-player de chamadas com mute, cronômetro, estados de conexão, controles de áudio e encerramento da ligação.</li><li>Melhorias no áudio e nos toques de chamada, com distribuição automática dos toques padrão e preservação de toques personalizados.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.16</div><ul class="up-patch-list"><li>Toques padrão de chamada agora são distribuídos automaticamente pelo GitHub.</li><li>Toques são armazenados localmente e personalizados continuam preservados.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.15</div><ul class="up-patch-list"><li>Corrigido o redesenho excessivo do chat que causava flicker.</li><li>Melhorado o controle de mensagens não lidas.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.14</div><ul class="up-patch-list"><li>Adicionado o sistema de chamadas WebRTC com áudio.</li><li>Adicionado mini-player de chamadas, mute, timer e controles de ligação.</li><li>Melhorado o áudio e os toques de chamada.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.8</div><ul class="up-patch-list"><li>Notificações do chat agora respeitam o estado do chat e da aba.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.7</div><ul class="up-patch-list"><li>Corrigido o botão "← Voltar" do chat.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.6</div><ul class="up-patch-list"><li>Adicionado o Patch Notes do UpStatus.</li><li>Novidades das versões reunidas em um só lugar.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.5</div><ul class="up-patch-list"><li>Chat corrigido e mais estável.</li><li>Correção de mensagens duplicadas.</li></ul></div><div class="up-patch-version"><div class="up-patch-version-title">v3.0.4</div><ul class="up-patch-list"><li>Correção da identificação do autor das mensagens.</li><li>Melhorias na sincronização do chat.</li></ul></div></div>';
    root.appendChild(modal);
    var close=modal.querySelector('.up-patch-close');
    function closePatch(){closePopupAnimated(modal,function(){modal.remove();});}
    close.onclick=closePatch;
    modal.addEventListener('click',function(e){if(e.target===modal)closePatch();});
    document.addEventListener('keydown',function escPatch(e){if(e.key==='Escape'){closePatch();document.removeEventListener('keydown',escPatch);}});
  }

  function versionParts(v){
    return String(v||'0').replace(/^v/i,'').split('.').map(function(n){
      var x=parseInt(n,10);
      return isNaN(x)?0:x;
    });
  }
  function compareVersions(a,b){
    var A=versionParts(a),B=versionParts(b),i;
    for(i=0;i<Math.max(A.length,B.length);i++){
      var av=A[i]||0,bv=B[i]||0;
      if(av>bv)return 1;
      if(av<bv)return -1;
    }
    return 0;
  }
  var updatePromptShown=false;
  function requestUpdateText(url){
    return new Promise(function(resolve,reject){
      if(typeof GM_xmlhttpRequest!=='function'){
        reject(new Error('Tampermonkey não disponibilizou GM_xmlhttpRequest.'));
        return;
      }
      var parsed;
      try{parsed=new URL(String(url||''));}
      catch(_){reject(new Error('Endereço de atualização inválido.'));return;}
      var host=String(parsed.hostname||'').toLowerCase();
      if(parsed.protocol!=='https:'||(host!=='raw.githubusercontent.com'&&host!=='mvjqunhjxkbfcrxkjtgf.supabase.co'&&host!=='akbgmmpnnpwcwgcfrltw.supabase.co')){
        reject(new Error('Origem não autorizada para atualização.'));
        return;
      }
      parsed.searchParams.set('upstatus_cb',String(Date.now()));
      try{
        GM_xmlhttpRequest({
          method:'GET',
          url:parsed.href,
          anonymous:true,
          timeout:20000,
          headers:{'Cache-Control':'no-cache','Pragma':'no-cache'},
          onload:function(r){
            var status=Number(r&&r.status||0);
            if(status<200||status>=300){
              reject(new Error('Consulta de atualização respondeu HTTP '+(status||'desconhecido')+'.'));
              return;
            }
            resolve(String(r.responseText||''));
          },
          onerror:function(){reject(new Error('Falha de rede ao consultar '+host+'.'));},
          ontimeout:function(){reject(new Error('Tempo limite ao consultar '+host+'.'));},
          onabort:function(){reject(new Error('Consulta de atualização cancelada.'));}
        });
      }catch(error){reject(error);}
    });
  }
  function showUpdatePrompt(version,url){
    if(updatePromptShown||!version)return;
    updatePromptShown=true;
    var existing=root.querySelector('.up-update-prompt');
    if(existing)existing.remove();
    var modal=node('div',{className:'up-update-prompt'});
    modal.innerHTML='<div class="up-update-prompt-box"><div class="up-update-prompt-title">Nova versão disponível</div><div class="up-update-prompt-text">O UpStatus <b>v'+esc(version)+'</b> já está disponível.</div><div class="up-update-prompt-actions"><button type="button" class="up-update-prompt-later">Depois</button><button type="button" class="up-update-prompt-now">Atualizar agora</button></div></div>';
    root.appendChild(modal);
    modal.querySelector('.up-update-prompt-later').onclick=function(){closePopupAnimated(modal,function(){modal.remove();});};
    modal.querySelector('.up-update-prompt-now').onclick=function(){closePopupAnimated(modal,function(){modal.remove();openUpdate(url);});};
  }
  function checkUpdate(){
    var statuses=card.querySelectorAll('.up-update-status'),manuals=card.querySelectorAll('.up-update-now');
    var installed=String(CURRENT_VERSION||'').trim();
    statuses.forEach(function(s){s.textContent=' • Verificando versão oficial…';});
    manuals.forEach(function(x){x.disabled=true;x.title='Verificando versão oficial';x.onclick=function(){};});
    requestUpdateText('__UPSTATUS_UPDATE_MANIFEST_URL__')
      .then(function(rawManifest){
        var manifest;
        try{manifest=JSON.parse(rawManifest);}
        catch(_){throw new Error('Manifesto oficial não é um JSON válido.');}
        if(!manifest||!Object.prototype.hasOwnProperty.call(manifest,'version'))throw new Error('Manifesto inválido para este canal.');
        var remoteBase=String(manifest.version||'').trim();
        var remotePreRelease=String(manifest.preRelease||'').trim();
        var remote=remotePreRelease?remoteBase+"-"+remotePreRelease:remoteBase;
        var url=String(manifest.scriptUrl||'__UPSTATUS_UPDATE_URL__').trim();
        if(!remote||!/^[0-9]+(?:\.[0-9]+){1,3}(?:-[0-9A-Za-z.-]+)?$/.test(remote))throw new Error('Versão do manifesto inválida.');
        if(url!=='__UPSTATUS_UPDATE_URL__')throw new Error('Link do script não corresponde ao canal oficial.');
        return requestUpdateText(url)
          .then(function(text){
            var mt=text.match(/^\/\/ @version\s+([^\r\n]+)$/m),served=mt?String(mt[1]).trim():'';
            if(!served)throw new Error('O script oficial não contém @version válido.');
            if(served!==remote)throw new Error('Versões divergentes: manifesto '+remote+'; script servido '+served+'. Atualização bloqueada.');
            var cmp=compareVersions(served,installed);
            manuals.forEach(function(x){
              x.disabled=cmp<=0;
              x.title=cmp>0?'Atualizar para v'+served:'Você já está na versão mais recente';
              x.onclick=cmp>0?function(){openUpdate(url)}:function(){};
            });
            if(cmp>0){
              setUpdateAvailable(true,served);
              statuses.forEach(function(x){x.innerHTML=' • Nova versão: <b>v'+esc(served)+'</b> (instalada: v'+esc(installed)+')';});
              showUpdatePrompt(served,url);
            }else if(cmp<0){
              setUpdateAvailable(false,'');
              statuses.forEach(function(x){x.textContent=' • Servidor em v'+served+'; instalada v'+installed+'. Atualização bloqueada para evitar downgrade.';});
            }else{
              setUpdateAvailable(false,'');
              statuses.forEach(function(x){x.textContent=' • Atualizado: v'+served;});
            }
          });
      })
      .catch(function(e){
        setUpdateAvailable(false,'');
        statuses.forEach(function(x){x.textContent=' • Atualizador bloqueado: '+String(e&&e.message||'não foi possível verificar a versão oficial.');});
        manuals.forEach(function(x){x.disabled=true;x.title='Atualização bloqueada por inconsistência';x.onclick=function(){};});
      });
  }
  function mentionNames(text){
    var found=[];
    (text.match(/@[\p{L}\p{N}_-]+/gu)||[]).forEach(function(tag){
      var raw=tag.slice(1).toLowerCase();
      var name=(window.__upstatusMembers||[]).find(function(n){return n.toLowerCase()===raw});
      if(name&&found.indexOf(name)<0)found.push(name);
    });
    return found;
  }
  var chatLinkTitleCache=Object.create(null),chatLinkTitlePending=Object.create(null);
function chatLinkFallbackTitle(rawUrl){
  var parsed;try{parsed=new URL(rawUrl);}catch(_){return 'Link compartilhado';}
  var host=parsed.hostname.toLowerCase().replace(/^www\./,'');
  var path=parsed.pathname.toLowerCase();
  if(host==='docs.google.com'){
    if(path.indexOf('/spreadsheets/d/')>=0)return 'Planilha Google';
    if(path.indexOf('/document/d/')>=0)return 'Documento Google';
    if(path.indexOf('/presentation/d/')>=0)return 'Apresentação Google';
    return 'Google Drive';
  }
  if(host==='google.com'||host.endsWith('.google.com'))return 'Google';
  if(host==='alidocs.dingtalk.com'||host.endsWith('.alidocs.dingtalk.com'))return 'Planilha DingTalk';
  if(host==='dingtalk.com'||host.endsWith('.dingtalk.com'))return 'DingTalk';
  var labels=host.split('.').filter(Boolean),brand=labels.length>1?labels[labels.length-2]:labels[0]||host;
  if(/^(co|com|net|org|gov|edu)$/i.test(brand)&&labels.length>2)brand=labels[labels.length-3];
  return brand.charAt(0).toUpperCase()+brand.slice(1);
}
function chatLinkCompactDisplay(rawUrl){
  try{
    var parsed=new URL(rawUrl),host=parsed.hostname.replace(/^www\./i,'');
    var path=(parsed.pathname||'').replace(/\/+$/,'');
    var display=host+(path&&path!=='/'?' · '+path:'');
    return display.length>76?display.slice(0,72)+'…':display;
  }catch(_){return String(rawUrl||'').slice(0,76);}
}
function requestPublicChatLinkTitle(url,callback){
  var parsed;try{parsed=new URL(url);}catch(_){callback('');return;}
  if(parsed.protocol!=='https:'&&parsed.protocol!=='http:'){callback('');return;}
  var host=parsed.hostname.toLowerCase().replace(/\.$/,'');
  if(parsed.username||parsed.password||!host.includes('.')||host==='localhost'||host.endsWith('.localhost')||host.endsWith('.local')||host.endsWith('.internal')||host.endsWith('.test')||host.endsWith('.invalid')||host.endsWith('.example')||/^[0-9.]+$/.test(host)||host.includes(':')){
    callback(chatLinkFallbackTitle(parsed.href));return;
  }
  var preview=new URL(parsed.href);preview.search='';preview.hash='';
  var key=preview.href;
  if(Object.prototype.hasOwnProperty.call(chatLinkTitleCache,key)){callback(chatLinkTitleCache[key]);return;}
  if(chatLinkTitlePending[key]){chatLinkTitlePending[key].push(callback);return;}
  chatLinkTitlePending[key]=[callback];
  function finish(title){
    var finalTitle=String(title||'').replace(/\s+/g,' ').trim();
    chatLinkTitleCache[key]=finalTitle;
    var callbacks=chatLinkTitlePending[key]||[];delete chatLinkTitlePending[key];
    callbacks.forEach(function(fn){try{fn(finalTitle);}catch(_){}});
  }
  if(typeof GM_xmlhttpRequest!=='function'){finish(chatLinkFallbackTitle(url));return;}
  GM_xmlhttpRequest({method:'GET',url:key,anonymous:true,timeout:5000,headers:{Accept:'text/html,application/xhtml+xml;q=0.9'},onload:function(resp){
    var title='';try{
      if(resp.status>=200&&resp.status<300&&resp.responseText){
        var html=String(resp.responseText).slice(0,350000),parsedDoc=new DOMParser().parseFromString(html,'text/html');
        var og=parsedDoc.querySelector('meta[property="og:title"],meta[name="og:title"],meta[name="twitter:title"]');
        title=(og&&og.getAttribute('content'))||parsedDoc.title||'';
        title=title.replace(/\s*[-|·]\s*Google (Sheets|Docs|Slides|Drive).*$/i,'').replace(/\s+/g,' ').trim();
        if(/^(sign in|log in|login|google accounts|google drive|google sheets|google docs|google slides|dingtalk|loading)$/i.test(title))title='';
        if(title.length>110)title=title.slice(0,107)+'…';
      }
    }catch(_){}
    finish(title||chatLinkFallbackTitle(url));
  },onerror:function(){finish(chatLinkFallbackTitle(url));},ontimeout:function(){finish(chatLinkFallbackTitle(url));}});
}
function hydrateChatLinkTitles(list){
  if(!list||typeof GM_xmlhttpRequest!=='function')return;
  list.querySelectorAll('.up-chat-link-card[data-preview-url]').forEach(function(card){var url=card.getAttribute('data-preview-url')||'',titleNode=card.querySelector('.up-chat-link-copy strong');if(!url||!titleNode)return;requestPublicChatLinkTitle(url,function(title){if(title&&card.isConnected&&titleNode.isConnected)titleNode.textContent=title;});});
}
function renderChatText(text){
    var safe=esc(text);
    (window.__upstatusMembers||[]).forEach(function(name){
      var re=new RegExp('(^|[^\\w])(@'+name.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&')+')(?![\\w])','gi');
      safe=safe.replace(re,'$1<span class=\"up-chat-mention\">$2</span>');
    });
    safe=safe.replace(/https?:\/\/[^\s<]+/gi,function(raw){
      var url=raw,trailing='';
      while(/[),.!?;:]$/.test(url)){trailing=url.slice(-1)+trailing;url=url.slice(0,-1);}
      var decoded=url.replace(/&amp;/g,'&');
      var match=decoded.match(/^https?:\/\/([^\/?#]+)/i);
      if(!match)return raw;
      var host=match[1].replace(/^www\./i,'');
      var linkPath='';try{linkPath=new URL(decoded).pathname;}catch(_){}
      var linkType='';
      if(host==='docs.google.com'&&linkPath.indexOf('/spreadsheets/d/')>=0)linkType='sheets';
      else if(host==='docs.google.com'&&linkPath.indexOf('/document/d/')>=0)linkType='docs';
      else if(host==='docs.google.com'&&linkPath.indexOf('/presentation/d/')>=0)linkType='slides';
      var linkTitle=chatLinkFallbackTitle(decoded);
      var favicon=linkType==='sheets'?'https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico':linkType==='docs'?'https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico':linkType==='slides'?'https://ssl.gstatic.com/docs/presentations/images/favicon5.ico':'https://www.google.com/s2/favicons?domain='+encodeURIComponent(host)+'&sz=64';
      var card='<a class="up-chat-link-card" data-preview-url="'+esc(decoded)+'" href="'+esc(decoded)+'" target="_blank" rel="noopener noreferrer"><span class="up-chat-link-icon"><img src="'+esc(favicon)+'" alt="" loading="lazy" referrerpolicy="no-referrer"></span><span class="up-chat-link-copy"><strong>'+esc(linkTitle)+'</strong><span>'+esc(chatLinkCompactDisplay(decoded))+'</span></span><span class="up-chat-link-open" aria-hidden="true">&#8599;</span></a>';
      return card+esc(trailing);
    });
    return safe;
  }
  var toastItems=[];
  var toastQueuedItems=[];
  var toastNotificationCount=0;
  var pendingChatToast=null;
  var pendingChatToasts=[];
  var typingHeartbeat=null;
  var typingStopTimer=null;
  var chatLastRenderKey="";
  var chatScrollbarHideTimer=null;
  chat.addEventListener('scroll',function(e){
    var target=e.target;
    if(!target||!target.classList||!target.classList.contains('up-chat-list'))return;
    target.classList.add('up-scrollbar-visible');
    if(chatScrollbarHideTimer)clearTimeout(chatScrollbarHideTimer);
    chatScrollbarHideTimer=setTimeout(function(){
      target.classList.remove('up-scrollbar-visible');
      chatScrollbarHideTimer=null;
    },1200);
  },true);
  var chatDocumentClickBound=false;
  var chatEmojiDocumentClickBound=false;
  var chatContextMenuDocumentBound=false;

  function updateToastNotificationCount(){
    var total=toastItems.length+toastQueuedItems.length+pendingChatToasts.length;
    toastNotificationCount=total;
    var countBadge=toastStack&&toastStack.querySelector('.up-toast-count');
    if(countBadge){
      countBadge.textContent='';
      countBadge.classList.remove('show');
    }
  }

  function removeToast(id){
    var item=toastItems.find(function(x){return x.id===id});
    if(!item)return;
    if(item.timer)clearTimeout(item.timer);
    if(item.removing)return;
    item.removing=true;
    if(item.el){
      item.el.classList.remove('up-toast-enter');
      item.el.classList.add('up-toast-leave');
    }
    setTimeout(function(){
      if(item.el&&item.el.parentNode)item.el.parentNode.removeChild(item.el);
      toastItems=toastItems.filter(function(x){return x.id!==id});
      if(toastItems.length<3&&toastQueuedItems.length)renderToastItem(toastQueuedItems.shift());
      updateToastNotificationCount();
    },220);
  }

  function renderToastItem(m){
    if(!m||!m.id)return;
    var el=node('div',{className:'up-toast up-toast-enter'});
    var toastText=(m.type==='image'||m.imageUrl)?'foto':(m.message||'');
    el.innerHTML='<button type="button" class="up-toast-close" aria-label="Fechar">×</button><div class="up-toast-name">'+esc(m.user)+'</div><div class="up-toast-text">'+esc(toastText)+'</div>';
    el.querySelector('.up-toast-close').onclick=function(e){e.stopPropagation();removeToast(m.id)};
    el.addEventListener('click',function(e){
      if(e.target&&e.target.closest&&e.target.closest('.up-toast-close'))return;
      openChat();
    });
    toastStack.insertBefore(el,toastCountBadge||null);
    var item={id:m.id,el:el,timer:null,removing:false};
    item.timer=setTimeout(function(){removeToast(m.id)},3000);
    toastItems.push(item);
    requestAnimationFrame(function(){if(el)el.classList.remove('up-toast-enter');});
  }

  function flushPendingChatToasts(){
    if(!pendingChatToasts.length)return;
    var pending=pendingChatToasts.splice(0,pendingChatToasts.length);
    pending.forEach(function(m){
      if(toastItems.length<3)renderToastItem(m);
      else toastQueuedItems.push(m);
    });
    updateToastNotificationCount();
  }

  function showChatToast(m){return; /* Internal message popups removed; unread count remains. */
    if(!m||!m.id||m.type==='system'||m.user===member||!shouldNotifyForChat())return;
    if(upCall&&upCall.active){pendingChatToast=m;return;}
    if(!shouldNotifyForChat())return;
    pendingChatToast=null;
    if(quickChatBubble)quickChatBubble.classList.add('has-unread');
    toastItems.slice().forEach(function(x){removeToast(x.id);});
    if(bubble){bubble.classList.remove('up-main-alert');void bubble.offsetWidth;bubble.classList.add('up-main-alert');setTimeout(function(){bubble.classList.remove('up-main-alert')},700);}
    var el=node('div',{className:'up-toast'});
    var toastText=(m.type==='image'||m.imageUrl)?'foto':(m.message||'');
    el.innerHTML='<button type="button" class="up-toast-close" aria-label="Fechar">×</button><div class="up-toast-name">'+esc(m.user)+'</div><div class="up-toast-text">'+esc(toastText)+'</div>';
    el.querySelector('.up-toast-close').onclick=function(e){e.stopPropagation();removeToast(m.id)};
    el.addEventListener('click',function(e){
      if(e.target&&e.target.closest&&e.target.closest('.up-toast-close'))return;
      openChat();
    });
    toastStack.appendChild(el);
    var item={id:m.id,el:el,timer:null};
    item.timer=setTimeout(function(){removeToast(m.id)},3000);
    toastItems.push(item);
  }

  function externalNotificationsSupported(){
    return !!UpNativeNotification;
  }
  var notificationsEnabled=GM_getValue(key+'notifications_enabled',true)!==false;
  function updateNotificationPermissionUI(){
    var btn=null; /* Notification settings removed. */
    if(!btn)return;
    var p=externalNotificationsSupported()?UpNativeNotification.permission:'unsupported';
    externalNotifPermission=p;btn.classList.remove('enabled','denied');
    if(!notificationsEnabled){btn.classList.add('denied');btn.innerHTML=iconSvg('bell')+'<span>Notificações desligadas</span>';return;}
    if(p==='granted'){btn.classList.add('enabled');btn.innerHTML=iconSvg('bell')+'<span>Notificações ligadas</span>';}
    else if(p==='denied'){btn.classList.add('denied');btn.innerHTML=iconSvg('bell')+'<span>Notificações bloqueadas</span>';}
    else btn.innerHTML=iconSvg('bell')+'<span>Ligar notificações</span>';
  }
  function toggleNotifications(){
    if(notificationsEnabled){notificationsEnabled=false;GM_setValue(key+'notifications_enabled',false);updateNotificationPermissionUI();message('Notificações desligadas.');return;}
    notificationsEnabled=true;GM_setValue(key+'notifications_enabled',true);
    if(externalNotificationsSupported()&&UpNativeNotification.permission==='default'){requestExternalNotifications();return;}
    updateNotificationPermissionUI();
  }
  async function requestExternalNotifications(){
    if(!externalNotificationsSupported()){
      message('Este navegador não oferece notificações externas.',true);
      return;
    }
    try{
      var p=UpNativeNotification.permission;
      if(p==='default')p=await UpNativeNotification.requestPermission();
      externalNotifPermission=p;
      updateNotificationPermissionUI();
      if(p==='granted')message('Notificações externas ativadas.');
      else if(p==='denied')message('Notificações foram bloqueadas pelo navegador.',true);
    }catch(e){message('Não foi possível ativar as notificações.',true)}
  }
  function shouldNotifyForChat(){
    return chat.classList.contains('hidden') || document.visibilityState!=='visible';
  }
  function shouldShowDesktopNotification(){
    return document.visibilityState!=='visible'||!document.hasFocus();
  }
  function closePendingChatExternalNotifications(){
    try{
      var list=window.__upstatusActiveExternalNotifications||[];
      for(var i=list.length-1;i>=0;i--){try{list[i].close();}catch(e){}}
    }catch(e){}
  }
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='visible'&&!chat.classList.contains('hidden')){
      closePendingChatExternalNotifications();
      markVisibleChatRead();
    }
  });
  function shouldShowExternalNotification(){
    return notificationsEnabled && !!UpNativeNotification && UpNativeNotification.permission==='granted';
  }
  function externalNotificationKey(type,id){
    return 'upstatus_external_'+type+'_'+String(id||'');
  }
  function wasExternalNotificationShown(type,id){
    var k=externalNotificationKey(type,id);
    if(externalNotifSeen[k])return true;
    try{if(GM_getValue(k,false))return true}catch(e){}
    return false;
  }
  function markExternalNotificationShown(type,id){
    var k=externalNotificationKey(type,id);
    externalNotifSeen[k]=true;
    try{GM_setValue(k,true)}catch(e){}
  }
  function isTeamChatMessage(data){
    if(!data||!data.user||data.type==='system')return false;
    var names=upFilterMembers(window.__upstatusMembers||UP_ALLOWED_MEMBERS).map(function(item){return typeof item==='string'?item:item.name;});
    
    var sender=String(data.user).trim().toLowerCase();
    return names.some(function(name){return String(name).trim().toLowerCase()===sender;});
  }
  function upStatusNotificationIcon(){
    return server+'/upstatus-icon.svg';
  }
  function showExternalNotification(type,data){return; /* Native Windows/browser notifications removed. */
    if(type!=='chat')return;
    if(!isTeamChatMessage(data)||!shouldShowDesktopNotification())return;
    if(!shouldShowExternalNotification())return;
    var id=data&&data.id||Date.now();
    if(wasExternalNotificationShown(type,id))return;
    markExternalNotificationShown(type,id);
    try{
      var title='UpStatus - Chat da equipe';
      var body=String(data.user||'Alguém')+' enviou uma mensagem no chat.';
      var n=new UpNativeNotification(title,{body:body,icon:upStatusNotificationIcon(),badge:upStatusNotificationIcon(),tag:'upstatus-'+type+'-'+String(id),renotify:true});
      n.onclick=function(){try{window.focus()}catch(e){};try{openChat();}catch(e){};try{n.close();}catch(e){}};
    }catch(e){
      try{
        var n2=new UpNativeNotification('UpStatus - Chat da equipe',{body:String(data.user||'Alguém')+' enviou uma mensagem no chat.',tag:'upstatus-'+type+'-'+String(id),renotify:true});
        n2.onclick=function(){try{window.focus()}catch(e){};try{openChat()}catch(e){};try{n2.close()}catch(e){}};
      }catch(ignore){}
    }
  }

  function processChatNotifications(messages){
    var mentions=(messages||[]).filter(function(m){return m.user!==member&&m.mentions&&m.mentions.indexOf(member)>=0;});
    if(!chatInitialized){
      (messages||[]).forEach(function(m){seenMentionIds[m.id]=true;});
      mentions.forEach(function(m){seenMentionIds['mention:'+m.id]=true;});
      chatInitialized=true;
      return;
    }
    var newMention=false;
    (messages||[]).forEach(function(m){
      if(m.type==='system')return;
      if(!seenMentionIds[m.id]){
        seenMentionIds[m.id]=true;
        if(m.user!==member&&shouldNotifyForChat()){
          showChatToast(m);
          /* External notifications intentionally disabled. */
        }
      }
    });
    mentions.forEach(function(m){
      if(!seenMentionIds['mention:'+m.id]){
        seenMentionIds['mention:'+m.id]=true;
        newMention=true;
      }
    });
    if(newMention)playMentionAlert();
  }

  document.addEventListener('UPSTATUS_EXTERNAL_NOTIFICATION_CLICK',function(e){
    try{window.focus()}catch(err){}
    try{var d=e.detail||{};if(d.type==='chat')openChat();}catch(err){}
  });

  function absoluteServerUrl(route){return /^https?:\/\//i.test(route||'')?route:server+String(route||'');}
  function loadBlobUrl(route,cacheKey){
    var key=cacheKey||route;if(mediaBlobCache[key])return Promise.resolve(mediaBlobCache[key]);
    return new Promise(function(resolve,reject){GM_xmlhttpRequest({method:'GET',url:absoluteServerUrl(route),responseType:'blob',onload:function(r){if(r.status>=400){reject(new Error('Arquivo não encontrado.'));return;}try{var blob=r.response;mediaBlobSizeCache[key]=blob&&typeof blob.size==='number'?blob.size:null;var u=URL.createObjectURL(blob);mediaBlobCache[key]=u;resolve(u);}catch(e){reject(e);}},onerror:function(){reject(new Error('Não foi possível carregar o arquivo.'));}});});
  }
  var profilesLoadedAt=0;
  function loadProfiles(force){
    if(!token)return Promise.resolve();
    if(!force && Date.now()-profilesLoadedAt<30000)return Promise.resolve();
    return api('GET','/api/profiles').then(function(d){profileCache=d.profiles||{};profilesLoadedAt=Date.now();}).catch(function(){});
  }
  function updateBubbleAvatar(force){
    if(!img)return;
    if(!member){img.src=profileFallback();return;}
    hydrateAvatar(img,member);
    if(token)loadProfiles(!!force).then(function(){hydrateAvatar(img,member);});
  }
  function profileFallback(){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="32" fill="#273247"/><circle cx="32" cy="24" r="11" fill="#9aa8bc"/><path d="M12 56c3-13 11-19 20-19s17 6 20 19" fill="#9aa8bc"/></svg>');}
  function hydrateAvatar(img,name){var cacheKey='profile:'+name;var route=profileCache[name]||GM_getValue(key+cacheKey,'');if(!route){img.src=profileFallback();return;}var cachedRoute=GM_getValue(key+cacheKey,'');if(cachedRoute!==route){if(mediaBlobCache[cacheKey]){try{URL.revokeObjectURL(mediaBlobCache[cacheKey]);}catch(e){}delete mediaBlobCache[cacheKey];}GM_setValue(key+cacheKey,route);}loadBlobUrl(route,cacheKey).then(function(url){img.src=url;}).catch(function(){img.src=profileFallback();});}

  function chatDataKey(messages){return (messages||[]).map(function(m){return [m.id,m.user||'',m.createdAt,m.message,m.type,m.systemType||'',m.imageUrl,m.fileName||'',JSON.stringify(m.replyTo||null),JSON.stringify(m.reactions||{}),JSON.stringify(m.readBy||[])].join('~');}).join('|');}
  function normalizeChatMessage(record){
    if(!record||!record.id)return null;
    var rawUser=record.user_name!=null?record.user_name:record.user;
    return {
      id:String(record.id),user:String(rawUser||''),message:String(record.message||''),type:String(record.type||'text'),
      systemType:String(record.system_type!=null?record.system_type:(record.systemType||'')),createdAt:record.created_at||record.createdAt||new Date().toISOString(),
      imageUrl:String(record.image_url!=null?record.image_url:(record.imageUrl||'')),fileName:String(record.file_name!=null?record.file_name:(record.fileName||'')),mentions:Array.isArray(record.mentions)?record.mentions:[],
      replyTo:record.reply_to!=null?record.reply_to:(record.replyTo||null),reactions:record.reactions||{},readBy:Array.isArray(record.readBy)?record.readBy:[]
    };
  }
  function mergeChatMessage(existing,incoming){
    if(!incoming)return existing||null;
    var merged=Object.assign({},existing||{},incoming);
    if(!incoming.user&&existing&&existing.user)merged.user=existing.user;
    if(existing&&existing.readBy&&(!incoming.readBy||!incoming.readBy.length))merged.readBy=existing.readBy;
    if(existing&&existing.optimistic&&!incoming.optimistic)delete merged.optimistic;
    return merged;
  }
  function realtimeMessage(record){return normalizeChatMessage(record);}
  function limitChatCache(list){
    var all=Array.isArray(list)?list:[];
    var pending=all.filter(function(m){return m&&(m.pendingUpload||m.optimistic);});
    var persisted=all.filter(function(m){return m&&!m.pendingUpload&&!m.optimistic;}).slice(-1000);
    var seen={},out=[];
    persisted.concat(pending).forEach(function(m){
      var id=String(m&&m.id!=null?m.id:'');
      if(!id||seen[id])return;
      seen[id]=true;out.push(m);
    });
    out.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
    return out;
  }
  function upsertRealtimeMessage(record){
    var m=realtimeMessage(record);if(!m)return;
    var idx=chatCache.findIndex(function(x){return String(x.id)===m.id;});
    if(idx<0){
      idx=chatCache.findIndex(function(x){
        if(!x.optimistic)return false;
        if(m.user&&x.user!==m.user)return false;
        if(x.message!==m.message||x.type!==m.type)return false;
        if(JSON.stringify(x.replyTo||null)!==JSON.stringify(m.replyTo||null))return false;
        if(String(x.imageUrl||'')!==String(m.imageUrl||''))return false;
        var t1=Date.parse(x.createdAt)||0,t2=Date.parse(m.createdAt)||0;
        return Math.abs(t2-t1)<15000;
      });
    }
    if(idx>=0){
      chatCache[idx]=mergeChatMessage(chatCache[idx],m);
      delete chatCache[idx].optimistic;
    }else{
      chatCache.push(m);
      chatCache.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
    }
    
    
    chatCache=limitChatCache(chatCache);
    if(idx<0)processChatNotifications([m]);
    if(!chat.classList.contains('hidden')&&!document.hidden&&document.visibilityState!=='hidden'){var listBeforeRender=chat.querySelector('.up-chat-list'),wasNearBottom=!!listBeforeRender&&(listBeforeRender.scrollHeight-listBeforeRender.scrollTop-listBeforeRender.clientHeight)<90;renderChat();if(idx<0&&m.user!==member&&!wasNearBottom)showChatNewBelow();else if(wasNearBottom){setChatNewMessageIndicator(false);scrollChatToBottom(true);}markVisibleChatRead();}
    else if(idx<0&&m.user!==member&&m.type!=='system')setUnread(chatUnread+1);
    var newest=chatCache[chatCache.length-1];if(newest&&newest.createdAt)chatFastSince=newest.createdAt;
  }
  function handleRealtimeDelete(record){
    var id=record&&record.id!=null?String(record.id):'';if(!id)return;
    var before=chatCache.length;chatCache=chatCache.filter(function(m){return String(m.id)!==id;});
    if(chatCache.length!==before&&!chat.classList.contains('hidden'))renderChat();
  }
  function sendRealtimeEvent(event,payload){
    if(!realtimeActive||!realtimeChannel)return false;
    try{realtimeChannel.send({type:'broadcast',event:event,payload:payload||{}});return true;}catch(e){return false;}
  }
  function applySaleSmartlyVisualOnPage(name,status){
    var allowed=['Ricardo','Lohan','Guilherme'],map={online:'1',busy:'2',away:'0'};
    if(allowed.indexOf(String(name||''))<0||!map[status])return false;
    try{document.dispatchEvent(new CustomEvent('UPSTATUS_APPLY_VISUAL',{detail:{member:String(name),status:map[status]}}));return true;}catch(e){return false;}
  }
  function callEnsureOverlay(){
    if(upCall.overlay&&upCall.overlay.isConnected)return upCall.overlay;
    var o=document.createElement('div');
    o.id='upstatus-call-overlay';
    o.style.cssText='position:absolute;left:auto;right:48px;bottom:-2px;z-index:2147483647;width:310px;min-height:46px;box-sizing:border-box;background:linear-gradient(135deg,rgba(27,36,51,.98),rgba(18,25,37,.98));border:1px solid rgba(105,125,155,.32);border-radius:14px;padding:6px 8px 6px 10px;color:#edf2fb;font:12px Segoe UI,Arial,sans-serif;cursor:default;box-shadow:0 12px 30px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.04);display:none;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);overflow:visible;';
    o.innerHTML='<div style="display:flex;align-items:center;gap:8px;min-height:34px">'+
      '<div style="min-width:0;flex:1;overflow:hidden">'+
        '<div style="display:flex;align-items:center;gap:6px;min-width:0">'+
          '<span style="width:7px;height:7px;border-radius:50%;background:#5fd38b;box-shadow:0 0 8px rgba(95,211,139,.45);flex:0 0 auto" data-call-dot></span>'+
          '<div style="font-size:11px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" data-call-title>Chamada</div>'+
        '</div>'+
        '<div style="font-size:9px;color:#8797ae;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" data-call-status></div>'+
      '</div>'+
      '<div style="display:none;align-items:center;justify-content:center;min-width:54px" data-call-time></div>'+
      '<div style="display:flex;align-items:center;gap:6px;flex:0 0 auto" data-call-actions></div>'+
      '<div data-call-audios style="display:none"></div>'+
    '</div>';
    root.appendChild(o);
    upCall.overlay=o;
    return o;
  }
  function callEnsureAudioContext(){
    try{
      var C=window.AudioContext||window.webkitAudioContext;
      if(!C)return null;
      if(!upCall.audioCtx||upCall.audioCtx.state==='closed'){
        upCall.audioCtx=new C();
        upCall.audioGain=upCall.audioCtx.createGain();
        upCall.audioGain.gain.value=1;
        upCall.audioGain.connect(upCall.audioCtx.destination);
      }
      if(upCall.audioCtx.state==='suspended'){
        var p=upCall.audioCtx.resume();
        if(p&&p.catch)p.catch(function(){});
      }
      return upCall.audioCtx;
    }catch(e){return null;}
  }
  function callUnlockAudio(){
    var ctx=callEnsureAudioContext();
    if(ctx&&ctx.state==='suspended'){try{ctx.resume();}catch(e){}}
  }
  function callPrimeAudio(){
    var ctx=callEnsureAudioContext();
    if(ctx&&ctx.state==='suspended'){try{ctx.resume();}catch(e){}}
  }
  function callAttachRemoteAudio(peerName,stream){
    if(!stream||!peerName)return;
    var p=upCall.peers[peerName];
    if(!p)return;
    var ctx=callEnsureAudioContext();
    if(ctx){
      try{
        if(p.audioSource){try{p.audioSource.disconnect();}catch(e){}}
        if(p.audioGain){try{p.audioGain.disconnect();}catch(e){}}
        p.audioSource=ctx.createMediaStreamSource(stream);
        p.audioGain=ctx.createGain();
        p.audioGain.gain.value=1;
        p.audioSource.connect(p.audioGain);
        p.audioGain.connect(ctx.destination);
        return;
      }catch(e){}
    }
    var o=callEnsureOverlay(),box=o.querySelector('[data-call-audios]');
    if(!box)return;
    if(p.audio){try{p.audio.pause();}catch(e){}try{p.audio.remove();}catch(e){}p.audio=null;}
    var audio=document.createElement('audio');
    audio.autoplay=true;audio.playsInline=true;audio.volume=1;audio.srcObject=stream;audio.style.display='none';
    box.appendChild(audio);p.audio=audio;
    try{var play=audio.play();if(play&&play.catch)play.catch(function(){});}catch(e){}
  }
  function callStopRingtone(broadcast){
    var callId=upCall.callId;
    upCall.ringtoneAllowed=false;
    if(upCall.ringtoneTimer){clearInterval(upCall.ringtoneTimer);upCall.ringtoneTimer=null;}
    upCall.ringtoneLoadId=(upCall.ringtoneLoadId||0)+1;
    try{upRingtoneGlobal.generation=(upRingtoneGlobal.generation||0)+1;}catch(e){}
    var source=upCall.ringtoneSource,gain=upCall.ringtoneGain;
    upCall.ringtoneSource=null;upCall.ringtoneGain=null;
    try{if(gain)gain.gain.setValueAtTime(0,gain.context.currentTime);}catch(e){}
    if(source){try{source.stop(0);}catch(e){}try{source.disconnect();}catch(e){}}
    if(gain){try{gain.disconnect();}catch(e){}}
    try{
      (upRingtoneGlobal.sources||[]).slice().forEach(function(src){try{src.stop(0);}catch(e){}try{src.disconnect();}catch(e){}});
      (upRingtoneGlobal.gains||[]).slice().forEach(function(g){try{g.gain.setValueAtTime(0,g.context.currentTime);}catch(e){}try{g.disconnect();}catch(e){}});
      upRingtoneGlobal.sources=[];upRingtoneGlobal.gains=[];
    }catch(e){}
    upCall.ringtoneCtx=null;
    if(broadcast!==false&&callId)callBroadcastRingtoneStop(callId,'local-stop');
  }
  function callConfigureRingtones(){
    var roles=[{key:'caller',label:'CHAMANDO: selecione chamando.mp3'},{key:'callee',label:'RECEBENDO: selecione recebendo.mp3'}];
    function pick(index){
      if(index>=roles.length){try{message('Toques de chamada configurados.');}catch(e){}return;}
      var item=roles[index],input=document.createElement('input');
      input.type='file';input.accept='audio/mpeg,audio/*';input.style.display='none';
      input.onchange=function(){
        var file=input.files&&input.files[0];
        if(!file){document.body.removeChild(input);pick(index);return;}
        var fr=new FileReader();
        fr.onload=function(){
          try{localStorage.setItem('upstatus_call_ringtone_'+item.key,String(fr.result||''));}catch(e){}
          try{document.body.removeChild(input);}catch(e){}
          pick(index+1);
        };
        fr.readAsDataURL(file);
      };
      document.body.appendChild(input);
      try{input.click();}catch(e){}
    }
    pick(0);
  }
  document.addEventListener('keydown',function(e){
    if(e.ctrlKey&&e.shiftKey&&(e.key==='R'||e.key==='r')){
      e.preventDefault();callConfigureRingtones();
    }
  });
  var CALL_RINGTONE_CACHE_VERSION='3.0.22';
  var CALL_RINGTONE_LEGACY_B64_LENGTHS={caller:351271,callee:419262};
  function callRefreshLegacyDefaultRingtoneCache(){
    try{
      var current=localStorage.getItem('upstatus_call_ringtone_cache_version')||'';
      if(current!==CALL_RINGTONE_CACHE_VERSION){
        ['caller','callee'].forEach(function(roleKey){try{localStorage.removeItem('upstatus_call_ringtone_'+roleKey);}catch(e){}});
        localStorage.setItem('upstatus_call_ringtone_cache_version',CALL_RINGTONE_CACHE_VERSION);
      }
    }catch(e){}
  }
  callRefreshLegacyDefaultRingtoneCache();
  var CALL_RINGTONE_URLS={caller:'https://raw.githubusercontent.com/Reekyi/UpStatus/master/assets/ringtones/chamando.mp3?v=3.0.22',callee:'https://raw.githubusercontent.com/Reekyi/UpStatus/master/assets/ringtones/recebendo.mp3?v=3.0.22'};
  var callRingtoneFetches={caller:null,callee:null};
  function callGetRingtoneData(roleKey){
    var storageKey='upstatus_call_ringtone_'+roleKey;
    try{var existing=localStorage.getItem(storageKey)||'';if(existing)return Promise.resolve(existing);}catch(e){}
    if(callRingtoneFetches[roleKey])return callRingtoneFetches[roleKey];
    var url=CALL_RINGTONE_URLS[roleKey];
    if(!url||typeof GM_xmlhttpRequest!=='function')return Promise.resolve('');
    callRingtoneFetches[roleKey]=new Promise(function(resolve,reject){
      GM_xmlhttpRequest({method:'GET',url:url,responseType:'blob',timeout:15000,
        onload:function(r){
          if(r.status<200||r.status>=300)return reject(new Error('Ringtone HTTP '+r.status));
          var fr=new FileReader();
          fr.onload=function(){
            var data=String(fr.result||'');
            if(data){try{localStorage.setItem(storageKey,data);}catch(e){}}
            resolve(data);
          };
          fr.onerror=reject;fr.readAsDataURL(r.response);
        },
        onerror:reject,onabort:reject,ontimeout:reject
      });
    }).catch(function(){callRingtoneFetches[roleKey]=null;return '';});
    return callRingtoneFetches[roleKey];
  }
  function callStartRingtone(){
    callStopRingtone(false);
    upCall.ringtoneAllowed=true;
    try{
      var ctx=callEnsureAudioContext();if(!ctx)return;
      var roleKey=upCall.role==='caller'?'caller':'callee',data=null;
      try{data=localStorage.getItem('upstatus_call_ringtone_'+roleKey)||'';}catch(e){}
      upCall.ringtoneCtx=ctx;
      var loadId=(upCall.ringtoneLoadId||0)+1;upCall.ringtoneLoadId=loadId;
      var globalGeneration=(upRingtoneGlobal.generation||0)+1;upRingtoneGlobal.generation=globalGeneration;
      var dataPromise=data?Promise.resolve(data):callGetRingtoneData(roleKey);
      dataPromise.then(function(value){
        if(upCall.ringtoneLoadId!==loadId||globalGeneration!==upRingtoneGlobal.generation||!upCall.active||upCall.connected||!upCall.ringtoneAllowed)return null;
        if(!value)return null;
        return fetch(value).then(function(r){return r.arrayBuffer();});
      }).then(function(buf){
        if(!buf)return null;return ctx.decodeAudioData(buf);
      }).then(function(decoded){
        if(!upCall.active||upCall.connected||upCall.ringtoneLoadId!==loadId||globalGeneration!==upRingtoneGlobal.generation||!upCall.ringtoneAllowed)return;
        var source=ctx.createBufferSource(),gain=ctx.createGain();
        source.buffer=decoded;source.loop=true;gain.gain.value=1;source.connect(gain);gain.connect(ctx.destination);
        upCall.ringtoneSource=source;upCall.ringtoneGain=gain;
        try{upRingtoneGlobal.sources.push(source);upRingtoneGlobal.gains.push(gain);}catch(e){}
        source.start(0);
      }).catch(function(){});
    }catch(e){}
  }
  function callPositionOverlay(){
    var o=callEnsureOverlay();o.style.left='auto';o.style.right='48px';o.style.bottom='-2px';
  }
  function callStartCounter(){
    if(upCall.counterTimer)clearInterval(upCall.counterTimer);
    upCall.startedAt=Date.now();
    function tick(){
      if(!upCall.startedAt)return;
      var s=Math.max(0,Math.floor((Date.now()-upCall.startedAt)/1000));
      var el=upCall.overlay&&upCall.overlay.querySelector('[data-call-time]');
      if(el)el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
    }
    upCall.counterTimer=setInterval(tick,1000);tick();
  }
  function callIcon(type){
    var paths={
      phone:'<path d="M7.7 3.8l2.1 2.1c.45.45.45 1.18.02 1.64l-1.2 1.3c1.02 2.02 2.63 3.63 4.65 4.65l1.3-1.2c.46-.43 1.19-.43 1.64.02l2.1 2.1c.46.46.46 1.2-.01 1.66l-.92.92c-.64.64-1.56.91-2.45.71-5.98-1.35-10.8-6.17-12.15-12.15-.2-.89.07-1.81.71-2.45l.92-.92c.46-.47 1.2-.47 1.66-.01z"/>',
      hangup:'<path d="M3.5 10.8c5.2-4.05 11.8-4.05 17 0l-2.35 3.15a1.15 1.15 0 0 1-1.55.28l-2.1-1.42a4.55 4.55 0 0 0-5 0l-2.1 1.42a1.15 1.15 0 0 1-1.55-.28z"/>',
      mic:'<rect x="8" y="3.5" width="8" height="10.5" rx="4"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0"/><path d="M12 17v3.5M8.5 20.5h7"/>',
      micOff:'<path d="M8 4v7.5a4 4 0 0 0 6.35 3.23M16 10.5V4a4 4 0 0 0-7.22-2.4"/><path d="M5.5 10.5a6.5 6.5 0 0 0 11.07 4.6M12 17v3.5M8.5 20.5h7M4 4l16 16"/>',
      personAdd:'<path d="M9.2 11.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="M3.8 19c.55-3.15 2.4-4.8 5.4-4.8s4.85 1.65 5.4 4.8"/><path d="M18 11v6M15 14h6"/>',
      close:'<path d="M6 6l12 12M18 6L6 18"/>'
    };
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[type]||paths.close)+'</svg>';
  }
  function callNames(separator){
    var list=Array.isArray(upCall.participants)?upCall.participants.filter(function(n){return upIsAllowedMember(n);}).slice():[];
    if(!list.length&&upCall.peer)list=[member,upCall.peer].filter(function(n){return upIsAllowedMember(n);});
    return list.join(separator||' + ');
  }
  function callConnectedLabel(){
    var n=Array.isArray(upCall.participants)?upCall.participants.length:0;
    var label=String(n||2)+' '+((n||2)===1?'participante':'participantes');
    if(upCall.notice)label+=' \u2022 '+upCall.notice;
    return label;
  }
  function callCloseParticipantPicker(){
    var o=upCall.overlay;if(!o)return;
    var box=o.querySelector('[data-call-picker]');if(box)box.remove();
  }
  function callAvailableParticipants(){
    var names=[],team=window.__upstatusTeam||{};
    Object.keys(team).forEach(function(n){if(n)names.push(n);});
    if(!names.length&&Array.isArray(window.__upstatusMembers))names=window.__upstatusMembers.slice();
    names=upFilterMembers(names).map(function(item){return typeof item==='string'?item:item.name;}).filter(function(n){return n!==member&&upCall.participants.indexOf(n)<0&&!upCall.pendingInvites[n];});
    names.sort(function(a,b){return String(a).localeCompare(String(b),'pt-BR');});
    return names;
  }
  function callOpenParticipantPicker(){
    var o=callEnsureOverlay(),current=o.querySelector('[data-call-picker]');
    if(current){current.remove();return;}
    var box=document.createElement('div');
    box.setAttribute('data-call-picker','');
    box.style.cssText='position:absolute;right:8px;bottom:50px;width:228px;max-width:calc(100vw - 30px);box-sizing:border-box;padding:9px;border:1px solid #40506a;border-radius:12px;background:linear-gradient(145deg,#192435,#111925);box-shadow:0 16px 36px rgba(0,0,0,.44);';
    var title=document.createElement('div');
    title.textContent='Adicionar participante';
    title.style.cssText='font-size:11px;font-weight:800;color:#dbe5f5;margin-bottom:7px;';
    box.appendChild(title);
    var names=callAvailableParticipants();
    if(!names.length){
      var empty=document.createElement('div');
      empty.textContent='Todos os membros j\u00e1 est\u00e3o na chamada.';
      empty.style.cssText='font-size:10px;color:#8fa0b8;padding:6px 2px;';
      box.appendChild(empty);
    }else{
      names.forEach(function(name){
        var btn=document.createElement('button');
        btn.type='button';btn.textContent=name;
        btn.style.cssText='display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;padding:7px 8px;margin:3px 0;border:1px solid #33445c;border-radius:8px;background:#202d40;color:#dbe5f5;cursor:pointer;font:700 11px Segoe UI,Arial,sans-serif;text-align:left;';
        btn.onmouseenter=function(){btn.style.background='#2b3b55';};
        btn.onmouseleave=function(){btn.style.background='#202d40';};
        btn.onclick=function(e){e.preventDefault();e.stopPropagation();callInviteParticipant(name);};
        box.appendChild(btn);
      });
    }
    o.appendChild(box);
  }
  function callInviteParticipant(target){
    if(!upCall.active||!upCall.connected||!target||target===member||upCall.participants.indexOf(target)>=0||upCall.pendingInvites[target])return;
    upCall.pendingInvites[target]=Date.now();
    var sent=callSendTo(target,'invite',{participants:upCall.participants.slice(),initiator:upCall.initiator||member});
    callCloseParticipantPicker();
    if(!sent){delete upCall.pendingInvites[target];upCall.notice='N\u00e3o foi poss\u00edvel enviar o convite.';}
    else upCall.notice='Convidando '+target+'...';
    callRenderConnected();
    if(upCall.notice)setTimeout(function(){if(upCall.active){upCall.notice='';callRenderConnected();}},3500);
  }
  function callRender(title,status,buttons){
    if(toastStack)toastStack.style.display='none';
    var o=callEnsureOverlay();callCloseParticipantPicker();callPositionOverlay();
    o.querySelector('[data-call-title]').textContent=title||callNames(' + ')||'Chamada';
    o.querySelector('[data-call-status]').textContent=status||'';
    var dot=o.querySelector('[data-call-dot]'),time=o.querySelector('[data-call-time]'),a=o.querySelector('[data-call-actions]');
    a.innerHTML='';
    time.style.cssText='display:'+(upCall.connected?'flex':'none')+';align-items:center;justify-content:center;min-width:54px;color:#f3f7fd;font:800 17px/1 Segoe UI,Arial,sans-serif;letter-spacing:.3px;text-shadow:0 1px 10px rgba(255,255,255,.08);';
    if(dot)dot.style.background=upCall.connected?'#5fd38b':(status==='Chamada recebida'?'#70a7ff':'#e7b75a');
    var added=false;
    (buttons||[]).forEach(function(b){
      if(upCall.connected&&!upTestMode&&b.danger&&!added){
        var add=document.createElement('button');
        add.type='button';add.setAttribute('aria-label','Adicionar participante');add.title='Adicionar participante';add.innerHTML=callIcon('personAdd');
        add.onclick=function(e){e.preventDefault();e.stopPropagation();callOpenParticipantPicker();};
        add.style.cssText='width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(118,142,174,.28);border-radius:10px;padding:0;background:rgba(45,60,82,.9);color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.22);transition:transform .12s ease,filter .12s ease,background .12s ease;';
        add.onmouseenter=function(){add.style.filter='brightness(1.12)';add.style.transform='translateY(-1px)';};
        add.onmouseleave=function(){add.style.filter='';add.style.transform='';};
        a.appendChild(add);added=true;
      }
      var x=document.createElement('button');
      x.type='button';x.setAttribute('aria-label',b.label||'A\u00e7\u00e3o');x.title=b.label||'A\u00e7\u00e3o';x.innerHTML=callIcon(b.icon||(b.danger?'hangup':'close'));x.onclick=b.onClick;
      x.style.cssText='width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid '+(b.danger?'rgba(255,103,124,.34)':'rgba(118,142,174,.28)')+';border-radius:10px;padding:0;background:'+(b.danger?'linear-gradient(145deg,#b33b52,#8f2e42)':'rgba(45,60,82,.9)')+';color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.22);transition:transform .12s ease,filter .12s ease,background .12s ease;';
      if(b.icon==='phone')x.style.background='linear-gradient(145deg,#2fae6a,#238754)';
      if(b.muted)x.style.background='linear-gradient(145deg,#55677f,#3d4c61)';
      x.onmouseenter=function(){x.style.filter='brightness(1.12)';x.style.transform='translateY(-1px)';};
      x.onmouseleave=function(){x.style.filter='';x.style.transform='';};
      a.appendChild(x);
    });
    if(upCall.connected&&!upCall.startedAt)callStartCounter();
    o.style.display='block';
  }
  function callHideOverlay(){
    if(upCall.overlay)upCall.overlay.style.display='none';
    if(upCall.overlay)callCloseParticipantPicker();
    if(toastStack)toastStack.style.display='';
    if(pendingChatToast){
      var pending=pendingChatToast;pendingChatToast=null;
      setTimeout(function(){if(!upCall.active)showChatToast(pending);},0);
    }
  }
  function callNewId(){return String(member||'user')+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);}
  function callConnectionId(remote){
    return String(upCall.callId)+'::'+[String(member||''),String(remote||'')].sort().join('::');
  }
  function callPublishPresence(){
    if(!upCall.active||!upCall.callId)return;
    sendRealtimeEvent('call_signal',{type:'presence',callId:upCall.callId,from:member,participants:upCall.participants.slice(),initiator:upCall.initiator||member,updatedAt:Date.now(),sharing:false});
  }
  function callStartPresence(){
    if(upCall.presenceTimer)clearInterval(upCall.presenceTimer);
    callPublishPresence();upCall.presenceTimer=setInterval(callPublishPresence,5000);
  }
  function callReceivePresence(p){
    if(!p||!p.callId||!p.from||!Array.isArray(p.participants))return;
    var old=upCallDirectory[p.callId]||{callId:p.callId,participants:[]};
    old.callId=p.callId;old.participants=p.participants.slice();if(old.participants.indexOf(p.from)<0)old.participants.push(p.from);
    old.initiator=p.initiator||old.initiator||p.from;old.updatedAt=Date.now();old.sharing=!!p.sharing;old.screenSharer=p.screenSharer||'';upCallDirectory[p.callId]=old;
  }
  function callSendTo(to,type,extra){
    if(!to||!upCall.callId)return false;
    var p=Object.assign({type:type,callId:upCall.callId,from:member,to:to,connectionId:callConnectionId(to),participants:upCall.participants.slice()},extra||{});
    return sendRealtimeEvent('call_signal',p);
  }
  function callSend(type,extra){return callSendTo(upCall.peer,type,extra);}
  function callSendAll(type,extra){
    var sent=false;
    upCall.participants.forEach(function(name){if(name&&name!==member)sent=callSendTo(name,type,extra)||sent;});
    return sent;
  }
  function callStopStream(){
    if(upCall.localStream){try{upCall.localStream.getTracks().forEach(function(t){t.stop();});}catch(e){}upCall.localStream=null;}
  }
  function callRemovePeer(name,forgetParticipant){
    var p=upCall.peers[name];if(!p)return;
    if(p.disconnectTimer){clearTimeout(p.disconnectTimer);p.disconnectTimer=null;}
    if(p.pc){try{p.pc.onicecandidate=null;p.pc.ontrack=null;p.pc.onconnectionstatechange=null;p.pc.close();}catch(e){}p.pc=null;}
    if(p.audioSource){try{p.audioSource.disconnect();}catch(e){}p.audioSource=null;}
    if(p.audioGain){try{p.audioGain.disconnect();}catch(e){}p.audioGain=null;}
    if(p.audio){try{p.audio.pause();}catch(e){}try{p.audio.srcObject=null;}catch(e){}try{p.audio.remove();}catch(e){}p.audio=null;}
    delete upCall.peers[name];
    if(forgetParticipant){
      upCall.participants=upCall.participants.filter(function(n){return n!==name;});
      if(upCall.pendingInvites)delete upCall.pendingInvites[name];
    }
    upCall.connected=Object.keys(upCall.peers).some(function(n){return !!(upCall.peers[n]&&upCall.peers[n].connected);});
    if(!upCall.connected&&upCall.startedAt){upCall.startedAt=0;if(upCall.counterTimer){clearInterval(upCall.counterTimer);upCall.counterTimer=null;}}
  }
  function callCleanup(sendSignal,signalType){
    var callId=upCall.callId;
    if(callId&&upCall.active)sendRealtimeEvent('call_signal',{type:'ended',callId:callId,from:member,participants:upCall.participants.slice(),updatedAt:Date.now()});
    if(upCall.presenceTimer){clearInterval(upCall.presenceTimer);upCall.presenceTimer=null;}
    if(sendSignal&&callId){
      try{
        if(signalType==='hangup'&&upCall.peer)callSend('hangup');
        else if(signalType)callSendAll(signalType);
        else if(upCall.connected||upCall.participants.length>2)callSendAll('leave');
        else if(upCall.peer)callSend('hangup');
      }catch(e){}
    }
    if(upCall.timer){clearTimeout(upCall.timer);upCall.timer=null;}
    if(upCall.counterTimer){clearInterval(upCall.counterTimer);upCall.counterTimer=null;}
    callStopRingtone();
    Object.keys(upCall.peers).slice().forEach(function(name){callRemovePeer(name,false);});
    callStopStream();
    upCall.callId='';upCall.peer='';upCall.role='';upCall.initiator='';upCall.participants=[];upCall.pendingInvites={};upCall.pendingOffers={};upCall.pendingInvite=null;upCall.peers={};upCall.localStream=null;upCall.remoteStream=null;upCall.audio=null;upCall.active=false;upCall.connected=false;upCall.muted=false;upCall.startedAt=0;upCall.waitingForConnection=false;upCall.notice='';
    callHideOverlay();
  }
  function callFail(msg){
    if(upCall.timer){clearTimeout(upCall.timer);upCall.timer=null;}
    if(upCall.counterTimer){clearInterval(upCall.counterTimer);upCall.counterTimer=null;}
    callStopRingtone();
    callRender('Chamada',msg,[{label:'Fechar',onClick:function(){callCleanup(false);}}]);
  }
  async function callGetMicrophone(){
    if(upCall.localStream)return upCall.localStream;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('O navegador n\u00e3o liberou acesso ao microfone.');
    upCall.localStream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    return upCall.localStream;
  }
  function callGetPeer(name){
    if(!name||name===member)return null;
    var p=upCall.peers[name];
    if(!p){p={name:name,pc:null,remoteStream:null,audio:null,audioSource:null,audioGain:null,pendingCandidates:[],connected:false,offerSent:false,disconnectTimer:null};upCall.peers[name]=p;}
    return p;
  }
  async function callCreatePeer(name){
    var p=callGetPeer(name);if(!p)return null;
    if(p.pc&&p.pc.signalingState!=='closed')return p;
    if(typeof RTCPeerConnection==='undefined')throw new Error('WebRTC n\u00e3o est\u00e1 dispon\u00edvel neste navegador.');
    await callGetMicrophone();
    var pc=new RTCPeerConnection();p.pc=pc;p.connected=false;p.offerSent=false;
    if(upCall.localStream)upCall.localStream.getTracks().forEach(function(t){pc.addTrack(t,upCall.localStream);});
    pc.onicecandidate=function(e){if(e.candidate&&upCall.active)callSendTo(name,'ice',{candidate:e.candidate,connectionId:callConnectionId(name)});};
    pc.ontrack=function(e){p.remoteStream=e.streams&&e.streams[0]?e.streams[0]:null;if(p.remoteStream)callAttachRemoteAudio(name,p.remoteStream);callPrimeAudio();};
    pc.onconnectionstatechange=function(){
      var st=pc.connectionState;
      if(st==='connected'){
        p.connected=true;upCall.connected=true;upCall.waitingForConnection=false;callStopRingtone();callPrimeAudio();
        if(!upCall.startedAt)callStartCounter();callRenderConnected();
      }else if(st==='failed'||st==='disconnected'){
        if(p.disconnectTimer)clearTimeout(p.disconnectTimer);
        p.disconnectTimer=setTimeout(function(){
          if(!upCall.active||p.pc!==pc)return;
          if(pc.connectionState==='failed'||pc.connectionState==='disconnected'||pc.connectionState==='closed'){
            callRemovePeer(name,true);
            if(upCall.participants.length<=1)callCleanup(false);
            else if(upCall.active)callRenderConnected();
          }
        },1200);
      }else if(st==='closed'){
        callRemovePeer(name,true);
        if(upCall.participants.length<=1&&upCall.active)callCleanup(false);
      }
    };
    return p;
  }
  async function callStartOffer(name){
    if(!upCall.active||!name||name===member)return;
    var p=await callCreatePeer(name);if(!p||!p.pc||p.offerSent)return;
    var offer=await p.pc.createOffer();await p.pc.setLocalDescription(offer);p.offerSent=true;
    callSendTo(name,'offer',{sdp:p.pc.localDescription,phase:'mesh'});
  }
  async function callAddQueuedCandidates(p){
    if(!p||!p.pc||!p.pc.remoteDescription)return;
    var q=p.pendingCandidates.splice(0);
    for(var i=0;i<q.length;i++){try{await p.pc.addIceCandidate(q[i]);}catch(e){}}
  }
  function callMergeParticipants(list){
    var next=Array.isArray(list)?list.slice():[];if(member)next.push(member);
    next=next.filter(function(n){return upIsAllowedMember(n);});
    var out=[];next.forEach(function(n){if(out.indexOf(n)<0)out.push(n);});
    if(member&&out.indexOf(member)<0)out.push(member);upCall.participants=out;
  }
  function callRenderConnected(){
    if(!upCall.active)return;
    callRender(callNames(' + ')||'Chamada',callConnectedLabel(),[
      {label:upCall.muted?'Ativar mic':'Mutar',icon:upCall.muted?'micOff':'mic',muted:upCall.muted,onClick:toggleCallMute},
      {label:'Desligar',icon:'hangup',danger:true,onClick:function(){callCleanup(true);}}
    ]);
  }
  async function callJoinActiveCall(callId){
    var entry=upCallDirectory[callId];
    if(upCall.active){message('Você já está em uma chamada.',true);return;}
    if(!entry||!entry.participants||entry.participants.length<2){message('Esta chamada não está mais disponível. Atualize a lista e tente novamente.',true);return;}
    upCall.callId=callId;upCall.peer=entry.participants.find(function(n){return n!==member;})||'';upCall.role='member';upCall.initiator=entry.initiator||upCall.peer;upCall.participants=entry.participants.slice();if(upCall.participants.indexOf(member)<0)upCall.participants.push(member);
    upCall.pendingInvites={};upCall.pendingOffers={};upCall.pendingInvite=null;upCall.peers={};upCall.active=true;upCall.connected=false;upCall.startedAt=0;upCall.waitingForConnection=true;
    try{
      await callGetMicrophone();
      callRender(callNames(' + '),'Entrando na chamada…',[{label:'Desligar',icon:'hangup',danger:true,onClick:function(){callCleanup(true,'leave');}}]);
      var others=upCall.participants.filter(function(n){return n&&n!==member;});
      others.forEach(function(n){callSendTo(n,'join',{phase:'mesh',joinExisting:true});});
      callStartPresence();
    }catch(e){callCleanup(false);message(e.message||'Não foi possível entrar na chamada.',true);}
  }
  async function startOutgoingCall(target){
    if(!target||target===member)return;
    if(upCall.active){message('Voc\u00ea j\u00e1 est\u00e1 em uma chamada.',true);return;}
    upCall.callId=callNewId();upCall.peer=target;upCall.role='caller';upCall.initiator=member;upCall.participants=[member,target];
    upCall.pendingInvites={};upCall.pendingOffers={};upCall.active=true;upCall.connected=false;upCall.startedAt=0;upCall.waitingForConnection=true;
    callStartPresence();callPrimeAudio();callStartRingtone();callRender(target,'Chamando\u2026',[{label:'Cancelar',danger:true,onClick:function(){callCleanup(true,'hangup');}}]);
    upCall.timer=setTimeout(function(){if(upCall.active&&!upCall.connected){callFail('Sem resposta.');try{callSend('hangup');}catch(e){}}},30000);
    try{
      await callGetMicrophone();var p=await callCreatePeer(target);var offer=await p.pc.createOffer();await p.pc.setLocalDescription(offer);p.offerSent=true;
      callSendTo(target,'offer',{sdp:p.pc.localDescription,phase:'initial'});
    }catch(e){callFail(e.message||'N\u00e3o foi poss\u00edvel iniciar a chamada.');}
  }
  async function callAcceptIncomingOffer(remoteName){
    var p=callGetPeer(remoteName),sdp=upCall.pendingOffers[remoteName];if(!p||!sdp)return;
    callStartPresence();
    try{
      upCall.waitingForConnection=true;await callGetMicrophone();await callCreatePeer(remoteName);
      await p.pc.setRemoteDescription(new RTCSessionDescription(sdp));await callAddQueuedCandidates(p);
      var answer=await p.pc.createAnswer();await p.pc.setLocalDescription(answer);delete upCall.pendingOffers[remoteName];
      callSendTo(remoteName,'answer',{sdp:p.pc.localDescription,phase:'initial'});
      callRender(remoteName,'Conectando\u2026',[{label:upCall.muted?'Ativar mic':'Mutar',icon:upCall.muted?'micOff':'mic',muted:upCall.muted,onClick:toggleCallMute},{label:'Desligar',icon:'hangup',danger:true,onClick:function(){callCleanup(true);}}]);
    }catch(e){
      try{callSendTo(remoteName,'reject',{reason:'\u00c1udio n\u00e3o autorizado'});}catch(_){}
      callFail(e.message||'N\u00e3o foi poss\u00edvel atender a chamada.');
    }
  }
  async function callAcceptGroupInvite(){
    var invite=upCall.pendingInvite;if(!invite||!upCall.active)return;
    upCall.pendingInvite=null;upCall.role='member';callMergeParticipants(invite.participants||[invite.from]);callStartPresence();
    try{
      await callGetMicrophone();upCall.waitingForConnection=true;
      upCall.participants.filter(function(n){return n!==member;}).forEach(function(n){callSendTo(n,'join',{phase:'mesh'});});
      callRender(callNames(' + '),'Conectando\u2026',[{label:upCall.muted?'Ativar mic':'Mutar',icon:upCall.muted?'micOff':'mic',muted:upCall.muted,onClick:toggleCallMute},{label:'Desligar',icon:'hangup',danger:true,onClick:function(){callCleanup(true);}}]);
    }catch(e){
      try{callSendTo(invite.from,'reject',{reason:'\u00c1udio n\u00e3o autorizado'});}catch(_){}
      callCleanup(false);message(e.message||'N\u00e3o foi poss\u00edvel entrar na chamada.',true);
    }
  }
  async function callAcceptIncomingCall(){
    if(upCall.pendingInvite)return callAcceptGroupInvite();
    var names=Object.keys(upCall.pendingOffers||{});if(names.length)return callAcceptIncomingOffer(names[0]);
  }
  function callRequestToJoin(callId,target){
    var entry=upCallDirectory[callId];
    if(upCall.active){message('Você já está em uma chamada.',true);return;}
    if(!entry||!entry.participants||entry.participants.indexOf(target)<0){message('A chamada não está mais disponível. Atualize a equipe.',true);return;}
    var sent=sendRealtimeEvent('call_signal',{type:'join_request',callId:callId,from:member,to:target,target:target,participants:entry.participants.slice(),updatedAt:Date.now()});
    if(sent)message('Pedido para entrar enviado a '+target+'. Aguarde a confirmação.',false);
    else message('Não foi possível enviar o pedido de entrada.',true);
  }
  async function receiveCallSignal(p){
    if(!p||!p.type||!p.callId||!p.from||p.from===member||!upIsAllowedMember(p.from))return;
    if(p.to&&p.to!==member)return;
    if(p.type==='presence'){callReceivePresence(p);return;}
    if(p.type==='ended'){delete upCallDirectory[p.callId];return;}
    if(p.type==='join_request'){
      if(!upCall.active||p.callId!==upCall.callId||upCall.participants.indexOf(member)<0)return;
      var requester=String(p.from);
      var accepted=false;
      try{accepted=window.confirm(requester+' quer entrar na sua chamada em grupo.\n\nPermitir a entrada?');}catch(e){}
      sendRealtimeEvent('call_signal',{type:accepted?'join_approved':'join_declined',callId:p.callId,from:member,to:requester,participants:upCall.participants.slice(),updatedAt:Date.now()});
      if(accepted)message('Você aceitou o pedido de '+requester+'. Conectando à sala…',false);
      return;
    }
    if(p.type==='join_approved'){callJoinActiveCall(p.callId);return;}
    if(p.type==='join_declined'){message(p.from+' recusou seu pedido para entrar na chamada.',true);return;}
    if(p.type==='offer'){
      if(!upCall.active){
        upCall.callId=p.callId;upCall.peer=p.from;upCall.role='callee';upCall.initiator=p.from;
        upCall.participants=(Array.isArray(p.participants)&&p.participants.length?p.participants:[member,p.from]).slice();
        if(upCall.participants.indexOf(member)<0)upCall.participants.push(member);
        upCall.pendingOffers={};upCall.pendingOffers[p.from]=p.sdp;upCall.pendingInvite=null;upCall.peers={};
        upCall.active=true;upCall.connected=false;upCall.startedAt=0;upCall.waitingForConnection=false;
        callStartRingtone();
        callRender(p.from,'Chamada recebida',[{label:'Atender',icon:'phone',onClick:function(){callAcceptIncomingCall();}},{label:'Recusar',icon:'hangup',danger:true,onClick:function(){callSendTo(p.from,'reject',{reason:'Recusado'});callCleanup(false);}}]);
        return;
      }
      if(p.callId!==upCall.callId){
        sendRealtimeEvent('call_signal',{type:'busy',callId:p.callId,from:member,to:p.from,connectionId:String(p.callId)+'::busy'});return;
      }
      callMergeParticipants(p.participants||[]);
      if(!upCall.peers[p.from]||!upCall.peers[p.from].pc){
        upCall.pendingOffers[p.from]=p.sdp;
        if(p.phase==='mesh'){try{await callAcceptIncomingOffer(p.from);}catch(e){}}
      }
      return;
    }
    if(p.type==='invite'){
      if(upCall.active){
        if(p.callId===upCall.callId)return;
        sendRealtimeEvent('call_signal',{type:'busy',callId:p.callId,from:member,to:p.from,connectionId:String(p.callId)+'::busy'});return;
      }
      upCall.callId=p.callId;upCall.peer=p.from;upCall.role='callee';upCall.initiator=p.initiator||p.from;
      callMergeParticipants(p.participants||[p.from]);
      upCall.pendingInvite={callId:p.callId,from:p.from,participants:upCall.participants.slice()};
      upCall.pendingOffers={};upCall.peers={};upCall.active=true;upCall.connected=false;upCall.startedAt=0;
      callStartRingtone();
      var inviteNames=Array.isArray(p.participants)?p.participants.filter(function(n){return upIsAllowedMember(n)&&n!==member;}).join(', '):p.from;
      callRender('Convite para chamada em grupo','Participantes: '+inviteNames,[
        {label:'Atender',icon:'phone',onClick:function(){callAcceptIncomingCall();}},
        {label:'Recusar',icon:'hangup',danger:true,onClick:function(){callSendTo(p.from,'reject',{reason:'Recusado'});callCleanup(false);}}
      ]);
      return;
    }
    if(!upCall.active||p.callId!==upCall.callId)return;
    if(p.from===member)return;
    if(p.type==='join'){
      callMergeParticipants(p.participants||[]);
      if(upCall.participants.indexOf(p.from)<0)upCall.participants.push(p.from);
      try{await callStartOffer(p.from);callRenderConnected();}
      catch(e){upCall.notice='Falha ao conectar '+p.from+'.';callRenderConnected();}
      return;
    }
    if(p.type==='answer'){
      var answerPeer=callGetPeer(p.from);
      if(answerPeer&&answerPeer.pc&&p.sdp){
        try{await answerPeer.pc.setRemoteDescription(new RTCSessionDescription(p.sdp));await callAddQueuedCandidates(answerPeer);}
        catch(e){callRemovePeer(p.from,false);upCall.notice='Resposta de '+p.from+' inv\u00e1lida.';callRenderConnected();}
      }
      return;
    }
    if(p.type==='ice'&&p.candidate){
      var icePeer=callGetPeer(p.from);if(!icePeer)return;
      if(icePeer.pc&&icePeer.pc.remoteDescription){try{await icePeer.pc.addIceCandidate(p.candidate);}catch(e){}}
      else icePeer.pendingCandidates.push(p.candidate);
      return;
    }
    if(p.type==='ringtone_stop'){callStopRingtone(false);return;}
    if(p.type==='reject'||p.type==='busy'){
      if(upCall.pendingInvites[p.from]){
        delete upCall.pendingInvites[p.from];upCall.notice=p.from+(p.type==='busy'?' est\u00e1 em outra chamada.':' recusou o convite.');callRenderConnected();return;
      }
      if(upCall.peer===p.from&&!upCall.connected){callFail(p.type==='busy'?'O usu\u00e1rio est\u00e1 em outra chamada.':'Chamada recusada.');return;}
      return;
    }
    if(p.type==='hangup'){
      if(upCall.peer===p.from&&!upCall.connected&&upCall.participants.length<=2){callCleanup(false);return;}
      callRemovePeer(p.from,true);
      if(upCall.active){if(upCall.participants.length<=1)callCleanup(false);else callRenderConnected();}
      return;
    }
    if(p.type==='leave'){
      callRemovePeer(p.from,true);
      if(upCall.active){if(upCall.participants.length<=1)callCleanup(false);else callRenderConnected();}
      return;
    }
  }
  function toggleCallMute(){
    if(!upCall.localStream)return;
    upCall.muted=!upCall.muted;upCall.localStream.getAudioTracks().forEach(function(t){t.enabled=!upCall.muted;});callRenderConnected();
  }

  function handleRealtimeChatRead(payload){
    var p=payload||{},reader=String(p.reader||''),ids=Array.isArray(p.messageIds)?p.messageIds.map(String):[];
    if(!reader||reader===member||!ids.length)return;
    var changed=false;
    ids.forEach(function(id){var m=chatCache.find(function(x){return String(x.id)===id;});if(!m||m.user!==member)return;m.readBy=Array.isArray(m.readBy)?m.readBy.slice():[];if(m.readBy.indexOf(reader)<0){m.readBy.push(reader);changed=true;}});
    if(changed&&!chat.classList.contains('hidden'))renderChat();
  }

  function handleRealtimeChatTyping(payload){
    var p=payload||{},name=String(p.name||'');
    if(!upIsAllowedMember(name)||name===member)return;
    if(p.active===false)delete chatTypingPeers[name];
    else chatTypingPeers[name]=Date.now()+4500;
    updateRealtimeTypingIndicator();
  }
  function updateRealtimeTypingIndicator(){
    var now=Date.now(),names=[];
    Object.keys(chatTypingPeers).forEach(function(name){
      if(chatTypingPeers[name]>now)names.push(name);
      else delete chatTypingPeers[name];
    });
    updateTypingIndicator(names);
  }
  function handleRealtimeChatFast(payload){
    var m=payload&&payload.message;
    if(!m||!m.id)return;
    upsertRealtimeMessage(m);
  }
  function startRealtime(){
    if(!token||realtimeClient||typeof supabase==='undefined'||!supabase.createClient)return;
    try{
      realtimeClient=supabase.createClient(UP_REALTIME_URL,UP_REALTIME_KEY,{auth:{persistSession:false}});
      realtimeChannel=realtimeClient.channel(UP_REALTIME_TOPIC);
      realtimeChannel
        .on('broadcast',{event:'db_change'},function(payload){
          var p=payload&&payload.payload||{};
          var record=p.record;
          if(!record)return;
          if(p.op==='DELETE')handleRealtimeDelete(record);
          else upsertRealtimeMessage(record);
        })
        .on('broadcast',{event:'chat_fast'},function(payload){handleRealtimeChatFast(payload&&payload.payload||{});})
        .on('broadcast',{event:'chat_read'},function(payload){handleRealtimeChatRead(payload&&payload.payload||{});})
        .on('broadcast',{event:'chat_typing'},function(payload){handleRealtimeChatTyping(payload&&payload.payload||{});})
        .on('broadcast',{event:'user_status'},function(payload){var p=payload&&payload.payload||{};if(p.name&&p.status)applySaleSmartlyVisualOnPage(p.name,p.status);refresh();})
        .on('broadcast',{event:'agenda_changed'},function(){loadAgenda();agendaReconcile();})
        .on('broadcast',{event:'agenda_failure'},function(payload){var p=payload&&payload.payload||{};if(!p.name)return;if(p.failure)agendaFailures[p.name]=p.failure;else delete agendaFailures[p.name];refresh();})
        .on('broadcast',{event:'chat_presence'},function(payload){var p=payload&&payload.payload||{};if(!p.name)return;chatPresence[p.name]=p.open?Date.now()+25000:0;updateChatHeaderPresence();})
        .on('broadcast',{event:'health_ping'},function(payload){handleHealthPing(payload&&payload.payload||{});})
        .on('broadcast',{event:'health_pong'},function(payload){handleHealthPong(payload&&payload.payload||{});})
        .on('broadcast',{event:'remote_command'},function(payload){
          var c=payload&&payload.payload&&payload.payload.command;
          if(c&&c.target===member)executeRemoteCommand(c);
        })
        .on('broadcast',{event:'call_signal'},function(payload){receiveCallSignal(payload&&payload.payload||{});})
        .on('broadcast',{event:VOICE_ROOM_EVENT},function(payload){voiceRoomReceive(payload&&payload.payload||{});})
        .on('broadcast',{event:SCREEN_ROOM_EVENT},function(payload){screenShareReceive(payload&&payload.payload||{});})
        .on('broadcast',{event:'remote_result'},function(payload){
          var r=payload&&payload.payload&&payload.payload.result;
          if(r&&r.commandId&&r.sender===member){
            remoteResultCache[String(r.commandId)]=r;
            var waiter=remoteResultWaiters[String(r.commandId)];
            if(waiter)waiter(r);
          }
        })
        .subscribe(function(status){
          if(status==='SUBSCRIBED'){realtimeActive=true;if(realtimeRetryTimer){clearTimeout(realtimeRetryTimer);realtimeRetryTimer=null;}broadcastChatPresence(!chat.classList.contains('hidden'));loadChat(true);pollRemoteStatus();loadAgendaFailures(false);return;}
          if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED'){
            realtimeActive=false;
            try{if(realtimeChannel)realtimeChannel.unsubscribe();}catch(e){}
            realtimeChannel=null;realtimeClient=null;
            if(!realtimeRetryTimer)realtimeRetryTimer=setTimeout(function(){realtimeRetryTimer=null;startRealtime();},3000);
          }
        });
    }catch(e){
      realtimeActive=false;realtimeChannel=null;realtimeClient=null;
      if(!realtimeRetryTimer)realtimeRetryTimer=setTimeout(function(){realtimeRetryTimer=null;startRealtime();},5000);
    }
  }
  function broadcastChatPresence(open){
    if(!member)return;
    chatPresence[member]=open?Date.now()+25000:0;
    if(!realtimeActive||!realtimeChannel)return;
    try{realtimeChannel.send({type:'broadcast',event:'chat_presence',payload:{name:member,open:!!open}});}catch(e){}
  }
  function stopRealtime(){
    realtimeActive=false;
    if(realtimeRetryTimer){clearTimeout(realtimeRetryTimer);realtimeRetryTimer=null;}
    try{if(realtimeChannel)realtimeChannel.unsubscribe();}catch(e){}
    try{if(realtimeClient)realtimeClient.removeAllChannels();}catch(e){}
    realtimeChannel=null;realtimeClient=null;
  }
  function loadChat(forceFull){
    if(!token)return;
    if(chatLoading){if(forceFull)chatForceFullQueued=true;return;}
    chatLoading=true;
    var useFast=!forceFull&&chatInitialized&&chatCache.length>0&&chatFastSince;
    var route='/api/chat';
    if(useFast)route='/api/chat?fast=1&since='+encodeURIComponent(new Date(new Date(chatFastSince).getTime()-2000).toISOString());
    api('GET',route).then(function(d){
      if(chatReconnectTimer){clearTimeout(chatReconnectTimer);chatReconnectTimer=null;}
      var previousLoadError=chat.querySelector('.up-chat-load-error');if(previousLoadError)previousLoadError.remove();
      var incoming=d.messages||[],nextMessages;
      if(useFast){
        var byId={};
        chatCache.forEach(function(m){byId[m.id]=m;});
        incoming.forEach(function(m){
          var id=String(m.id);
          byId[id]=mergeChatMessage(byId[id],m);
        });
        nextMessages=Object.keys(byId).map(function(k){return byId[k];}).sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
      }else{
        nextMessages=incoming.map(function(m){
          var existing=chatCache.find(function(x){return String(x.id)===String(m.id);});
          return mergeChatMessage(existing,m);
        });
      }
      var pendingUploads=chatCache.filter(function(m){return m&&m.pendingUpload;});
      if(pendingUploads.length){var nextIds={};nextMessages.forEach(function(m){nextIds[String(m.id)]=true;});pendingUploads.forEach(function(m){if(!nextIds[String(m.id)])nextMessages.push(m);});nextMessages.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});}
      var listBeforeLoad=chat.querySelector('.up-chat-list');
      var wasNearBottomBeforeLoad=!!listBeforeLoad&&(listBeforeLoad.scrollHeight-listBeforeLoad.scrollTop-listBeforeLoad.clientHeight)<90;
      var previousMessageIds={};chatCache.forEach(function(m){previousMessageIds[String(m.id)]=true;});
      var hasNewExternalMessage=nextMessages.some(function(raw){var m=normalizeChatMessage(raw);return m&&m.id!=null&&!previousMessageIds[String(m.id)]&&m.user!==member&&m.type!=='system';});
      nextMessages=limitChatCache(nextMessages);
      var beforeKey=chatDataKey(chatCache);
      chatCache=nextMessages;
      chatDomInitialized=true;chatDomMember=member;
      if(d.profiles)profileCache=d.profiles;
      processChatNotifications(incoming,!useFast);
      var newest=chatCache[chatCache.length-1];
      if(newest&&newest.createdAt)chatFastSince=newest.createdAt;
      var chatVisible=!chat.classList.contains('hidden')&&!document.hidden;
      if(chatVisible)setUnread(0);
      else if(typeof d.unreadCount==='number')setUnread(d.unreadCount);
      if(!chat.classList.contains('hidden')){
        var nextKey=chatDataKey(chatCache);
        var list=chat.querySelector('.up-chat-list');
        if(chatPendingInitialScroll)chatForceScrollBottom=true;
        if(nextKey!==beforeKey||!list||list.getAttribute('data-render-key')!==nextKey)renderChat();
        if(hasNewExternalMessage){if(wasNearBottomBeforeLoad){setChatNewMessageIndicator(false);scrollChatToBottom(true);}else showChatNewBelow();}
        if(chatPendingInitialScroll){scrollChatToBottom(true);chatPendingInitialScroll=false;}
        if(Date.now()<chatOpenScrollUntil)scrollChatToBottom(true);
        var completedOpeningLoader=chat.querySelector('.up-chat-opening-loader');
        if(completedOpeningLoader){requestAnimationFrame(function(){scrollChatToBottom(true);requestAnimationFrame(function(){var loaderNow=chat.querySelector('.up-chat-opening-loader');if(loaderNow)loaderNow.remove();});});}
        markVisibleChatRead();
        updateTypingIndicator(d.typing||[]);
      }
    }).catch(function(error){
      var list=chat.querySelector('.up-chat-list');
      var failedOpeningLoader=chat.querySelector('.up-chat-opening-loader');if(failedOpeningLoader)failedOpeningLoader.remove();
      if(list){
        var retryBox=list.querySelector('.up-chat-load-error');
        if(!retryBox){retryBox=document.createElement('div');retryBox.className='up-history-empty up-chat-load-error';retryBox.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px"><i style="display:inline-block;width:12px;height:12px;border:2px solid #52627b;border-top-color:#8db4ff;border-radius:50%;animation:upChatUploadSpin .7s linear infinite"></i>Reconectando…</span>';list.appendChild(retryBox);}
        else retryBox.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px"><i style="display:inline-block;width:12px;height:12px;border:2px solid #52627b;border-top-color:#8db4ff;border-radius:50%;animation:upChatUploadSpin .7s linear infinite"></i>Reconectando…</span>';
        if(!chatReconnectTimer)chatReconnectTimer=setTimeout(function(){chatReconnectTimer=null;loadChat(true);},3000);
      }
      try{console.warn('[UpStatus Chat] Falha ao carregar mensagens:',error&&error.message||error);}catch(e){}
    }).finally(function(){chatLoading=false;if(chatForceFullQueued){chatForceFullQueued=false;if(chatReconnectTimer){clearTimeout(chatReconnectTimer);chatReconnectTimer=null;}loadChat(true);}});
  }
  function updateTypingIndicator(names){
    var box=chat.querySelector('.up-chat-typing');if(!box)return;
    var active=(Array.isArray(names)?names:[]).filter(function(n){return n&&n!==member;});
    if(!active.length){box.classList.add('hidden');box.innerHTML='';return;}
    var shown=active.slice(0,2),label=shown.join(' e ')+(active.length>2?' e mais alguém':'');
    var first=shown[0];
    box.innerHTML='<img class="up-chat-typing-avatar" data-typing-avatar="'+esc(first)+'" alt="'+esc(first)+'"><div class="up-chat-typing-dots"><i></i><i></i><i></i></div><span>'+esc(label)+' digitando</span>';
    box.classList.remove('hidden');
    var img=box.querySelector('[data-typing-avatar]');if(img)hydrateAvatar(img,first);
  }
  function sendTypingState(active){
    if(!token||!member)return Promise.resolve();
    if(realtimeActive)sendRealtimeEvent('chat_typing',{name:member,active:!!active});
    return api('POST','/api/chat/typing',{typing:!!active}).catch(function(){});
  }
  function pollChatTyping(){
    if(!token||chat.classList.contains('hidden')||typingPolling)return;
    var now=Date.now(),minimumInterval=realtimeActive?10000:2500;
    if(now-lastChatTypingPollAt<minimumInterval){
      if(realtimeActive)updateRealtimeTypingIndicator();
      return;
    }
    lastChatTypingPollAt=now;typingPolling=true;
    api('GET','/api/chat/typing').then(function(d){
      var names=Array.isArray(d.typing)?d.typing.slice():[];
      if(realtimeActive){
        Object.keys(chatTypingPeers).forEach(function(name){
          if(chatTypingPeers[name]>Date.now()&&names.indexOf(name)<0)names.push(name);
        });
      }
      updateTypingIndicator(names);
    }).catch(function(){}).finally(function(){typingPolling=false;});
  }
  function stopTypingHeartbeat(){if(typingHeartbeat){clearInterval(typingHeartbeat);typingHeartbeat=null;}if(typingStopTimer){clearTimeout(typingStopTimer);typingStopTimer=null;}sendTypingState(false);}
  function startTypingHeartbeat(){if(typingHeartbeat)return;sendTypingState(true);typingHeartbeat=setInterval(function(){var input=chat.querySelector('.up-chat-input');if(!input||chat.classList.contains('hidden')||!String(input.value||'').trim()){stopTypingHeartbeat();return;}sendTypingState(true);},1500);}
  function chatDraftKey(){return key+'chat_draft_'+String(member||'').toLowerCase();}
  function saveChatDraft(input){input=input||chat.querySelector('.up-chat-input');if(!input||!member)return;try{GM_setValue(chatDraftKey(),String(input.value||''));}catch(e){}}
  function restoreChatDraft(input){if(!input||!member)return;try{var draft=String(GM_getValue(chatDraftKey(),'')||'');if(draft&&!String(input.value||'')){input.value=draft;input.setSelectionRange(input.value.length,input.value.length);}}catch(e){}}
  function clearChatDraft(){if(!member)return;try{GM_setValue(chatDraftKey(),'');}catch(e){}}
  function handleTypingInput(){var input=chat.querySelector('.up-chat-input');if(!input)return;saveChatDraft(input);if(String(input.value||'').trim()){startTypingHeartbeat();if(typingStopTimer)clearTimeout(typingStopTimer);typingStopTimer=setTimeout(function(){stopTypingHeartbeat();},4500);}else stopTypingHeartbeat();}
  function markVisibleChatRead(){
    if(!token||chat.classList.contains('hidden')||document.hidden||document.visibilityState==='hidden')return;
    var ids=chatCache.filter(function(m){return m.user!==member&&m.type!=='system';}).map(function(m){return m.id;});
    if(!ids.length){setUnread(0);return;}
    var k=ids.join(',');
    if(k===readSentKey){setUnread(0);return;}
    api('POST','/api/chat/read',{messageIds:ids}).then(function(){
      readSentKey=k;setUnread(0);
      if(realtimeActive&&realtimeChannel){try{realtimeChannel.send({type:'broadcast',event:'chat_read',payload:{reader:member,messageIds:ids}});}catch(e){}}
    }).catch(function(){});
  }


  function positionReadTooltip(e){if(!readTooltip)return;var x=e&&Number.isFinite(e.clientX)?e.clientX:0,y=e&&Number.isFinite(e.clientY)?e.clientY:0;readTooltip.style.left=Math.max(8,Math.min(window.innerWidth-220,x+12))+'px';readTooltip.style.top=Math.max(8,Math.min(window.innerHeight-70,y+14))+'px';}
  function replyPreview(m){
    if(!m||!m.replyTo)return '';
    var r=m.replyTo;
    var text=r.message||((r.type==='image'||r.type==='video'||r.type==='audio')?'Anexo':'');
    return '<div class="up-chat-quoted"><b>'+esc(r.user||'')+'</b><span>'+esc(text.slice(0,120))+'</span></div>';
  }
  function renderReactions(m){
    var reactions=m&&m.reactions&&typeof m.reactions==='object'?m.reactions:{};
    return Object.keys(reactions).map(function(em){var users=Array.isArray(reactions[em])?reactions[em]:[];if(!users.length)return '';var mine=users.indexOf(member)>=0;return '<button type="button" class="up-chat-reaction '+(mine?'mine':'')+'" data-reaction="'+esc(em)+'" title="'+esc(users.join(', '))+'">'+em+' '+users.length+'</button>';}).join('');
  }
  function showChatProfileHover(img,name,e){
    var route=profileCache[name]||'';
    var src=route?mediaBlobCache['profile:'+name]:'';
     var person=profilePresencePerson(name);
     var presence=profilePresenceState(name,person);
     var presenceLabel=presence==='chat'?'No bate-papo':presence==='active'?'UpStatus Ativo':'Offline';
     var offlineSince=presence==='offline'&&person&&person.seenAt?fmtTime(person.seenAt):'';
     chatProfileHover.innerHTML='<img alt=""><div class="up-chat-profile-hover-name">'+esc(name)+'</div><div class="up-chat-profile-hover-role">'+presenceLabel+'</div>'+(offlineSince?'<div class="up-chat-profile-hover-since">desde '+esc(offlineSince)+'</div>':'');
    var previewImg=chatProfileHover.querySelector('img');
    previewImg.className=chatAvatarPresence(name);
    previewImg.src=src||profileFallback();
    chatProfileHover.classList.add('show');
    positionChatProfileHover(e);
    if(route&&!src){loadBlobUrl(route,'profile:'+name).then(function(url){if(chatProfileHover.classList.contains('show'))previewImg.src=url;}).catch(function(){});}
  }
  function positionChatProfileHover(e){
    if(!chatProfileHover.classList.contains('show'))return;
    var pad=12,w=chatProfileHover.offsetWidth||148,h=chatProfileHover.offsetHeight||130;
    var x=(e.clientX||0)+14,y=(e.clientY||0)+14;
    if(x+w>window.innerWidth-pad)x=(e.clientX||0)-w-14;
    if(y+h>window.innerHeight-pad)y=(e.clientY||0)-h-14;
    x=Math.max(pad,Math.min(window.innerWidth-w-pad,x));
    y=Math.max(pad,Math.min(window.innerHeight-h-pad,y));
    chatProfileHover.style.left=x+'px';chatProfileHover.style.top=y+'px';
  }
  function hideChatProfileHover(){chatProfileHover.classList.remove('show');chatProfileHover.innerHTML='';}

   function profilePresenceState(name,person){
     var team=window.__upstatusTeam||{};
     person=person||team[name]||Object.keys(team).map(function(k){return team[k];}).find(function(x){return x&&x.name===name;});
     if(person&&person.connected===false)return 'offline';
     if(chatPresence[name]&&chatPresence[name]>Date.now())return 'chat';
     if(person&&person.connected===true)return 'active';
     return 'offline';
   }
   function profilePresencePerson(name){
     var team=window.__upstatusTeam||{};
     return team[name]||Object.keys(team).map(function(k){return team[k];}).find(function(x){return x&&x.name===name;})||null;
   }
   var chatSenderPalette=[
  {dark:'#9bdcf0',light:'#28677a'},{dark:'#a8e6cf',light:'#2d7858'},{dark:'#d8b4f8',light:'#7450a0'},{dark:'#f7b7d2',light:'#9a4265'},
  {dark:'#f5d08a',light:'#91651c'},{dark:'#b9d2ff',light:'#3b5fa1'},{dark:'#a8e6e0',light:'#287a76'},{dark:'#f4bfa8',light:'#99543b'},
  {dark:'#d3e6a0',light:'#5e762a'},{dark:'#c4c7ff',light:'#5056a2'},{dark:'#f0b6a9',light:'#a14e3e'},{dark:'#a5e0c8',light:'#27795d'},
  {dark:'#f3c1a6',light:'#96502e'},{dark:'#b9e0f6',light:'#2e6e98'},{dark:'#d9c3a8',light:'#735a37'},{dark:'#f0c4ee',light:'#8b4186'}
];
for(var cp=chatSenderPalette.length-1;cp>0;cp--){var cj=Math.floor(Math.random()*(cp+1)),ct=chatSenderPalette[cp];chatSenderPalette[cp]=chatSenderPalette[cj];chatSenderPalette[cj]=ct;}
var chatSenderColorMap=Object.create(null),chatSenderColorCount=0;
function chatSenderColors(name){
  name=String(name||'');
  if(Object.prototype.hasOwnProperty.call(chatSenderColorMap,name))return chatSenderColorMap[name];
  var idx=chatSenderColorCount++,pair;
  if(idx<chatSenderPalette.length)pair=chatSenderPalette[idx];
  else {var hue=Math.round((idx*137.508)%360);pair={dark:'hsl('+hue+' 65% 78%)',light:'hsl('+hue+' 55% 34%)'};}
  chatSenderColorMap[name]=pair;return pair;
}
function chatAvatarPresence(name){
     var state=profilePresenceState(name);
     return state==='chat'?'up-chat-presence-active':state==='active'?'up-chat-presence-idle':'up-chat-presence-offline';
   }
  function chatDateKey(iso){var d=new Date(iso);return isNaN(d.getTime())?'':d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();}
  function chatDateLabel(iso){var d=new Date(iso);if(isNaN(d.getTime()))return '';var now=new Date();var yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);if(d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()&&d.getDate()===now.getDate())return 'Hoje, '+d.toLocaleDateString('pt-BR',{day:'2-digit',month:'long'});if(d.getFullYear()===yesterday.getFullYear()&&d.getMonth()===yesterday.getMonth()&&d.getDate()===yesterday.getDate())return 'Ontem, '+d.toLocaleDateString('pt-BR',{day:'2-digit',month:'long'});return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});}
  function updateChatHeaderPresence(){var el=chat.querySelector('.up-chat-header-info');if(!el)return;var team=window.__upstatusTeam||{};var names=Object.keys(team);var online=names.filter(function(n){return team[n]&&team[n].connected!==false;}).length;var inChat=names.filter(function(n){return chatPresence[n]&&chatPresence[n]>Date.now();}).length;el.innerHTML='<span class="chat-online-dot">●</span> '+online+' online · '+inChat+' no bate-papo';}
  function setupChatAudioPlayer(el,url){if(!el||!url)return;var audio=new Audio(url);audio.preload='metadata';audio.volume=.85;var play=el.querySelector('.up-chat-audio-play'),time=el.querySelector('.up-chat-audio-time'),wave=el.querySelector('.up-chat-audio-wave'),duration=0,waveformPromise=null,waveformRequested=false;function fmt(s){s=Number(s);if(!isFinite(s)||s<0)return'--:--';s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}function setDuration(v){v=Number(v);if(isFinite(v)&&v>0){duration=v;time.textContent=fmt(audio.currentTime)+' / '+fmt(duration);return true}return false}function drawFallback(){if(!wave)return;wave.innerHTML='';var count=52,seed=2166136261;for(var c=0;c<String(url).length;c++){seed^=String(url).charCodeAt(c);seed=Math.imul(seed,16777619)}function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}var anchors=[];for(var a=0;a<Math.ceil(count/4)+2;a++)anchors.push(.12+rnd()*.88);for(var i=0;i<count;i++){var t=i/4,idx=Math.floor(t),mix=t-idx,smoothed=anchors[idx]+(anchors[idx+1]-anchors[idx])*mix;var envelope=Math.max(.12,Math.min(1,smoothed*.72+rnd()*.42));var bar=document.createElement('span');bar.style.height=Math.round(3+envelope*24)+'px';bar.style.fontWeight='normal';bar.style.opacity='.46';wave.appendChild(bar)}}function drawFromAudio(channel){if(!wave||!channel||!channel.length)return;var count=52,length=channel.length,levels=[],max=0;for(var i=0;i<count;i++){var from=Math.floor(i*length/count),to=Math.max(from+1,Math.floor((i+1)*length/count)),sum=0;to=Math.min(to,length);for(var j=from;j<to;j++){var sample=channel[j];sum+=sample*sample}var rms=Math.sqrt(sum/Math.max(1,to-from));levels.push(rms);if(rms>max)max=rms}if(max<=0)return;wave.innerHTML='';for(var k=0;k<count;k++){var normalized=Math.max(0,Math.min(1,levels[k]/max));var height=Math.round(3+Math.pow(normalized,.68)*24);var bar=document.createElement('span');bar.style.height=height+'px';bar.style.fontWeight='normal';bar.style.opacity='.46';wave.appendChild(bar)}}function loadWaveformAudio(){if(waveformPromise)return waveformPromise;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return Promise.resolve(null);waveformPromise=fetch(url).then(function(r){if(!r.ok)throw new Error('Audio waveform request failed');return r.arrayBuffer()}).then(function(buf){var ctx=new AC();return ctx.decodeAudioData(buf).then(function(decoded){setDuration(decoded.duration);drawFromAudio(decoded.getChannelData(0));try{ctx.close()}catch(e){}return decoded.duration},function(err){try{ctx.close()}catch(e){}throw err})}).catch(function(){return null});return waveformPromise}function requestWaveform(){if(waveformRequested)return;waveformRequested=true;if(typeof IntersectionObserver==='function'){var observer=new IntersectionObserver(function(entries){for(var i=0;i<entries.length;i++){if(entries[i].isIntersecting){observer.disconnect();loadWaveformAudio();break}}},{rootMargin:'100px'});observer.observe(el)}else loadWaveformAudio()}function resolveDuration(){setDuration(audio.duration);requestWaveform()}drawFallback();play.onclick=function(e){e.preventDefault();if(audio.paused){audio.play().then(function(){play.textContent='❚❚';}).catch(function(){})}else{audio.pause();play.textContent='▶'}};audio.addEventListener('loadedmetadata',resolveDuration);audio.addEventListener('durationchange',resolveDuration);audio.addEventListener('timeupdate',function(){var d=duration||audio.duration;time.textContent=fmt(audio.currentTime)+(isFinite(d)&&d>0?' / '+fmt(d):'');var spans=wave?wave.querySelectorAll('span'):[];var pct=isFinite(d)&&d>0?Math.min(1,audio.currentTime/d):0;spans.forEach(function(s,i){s.style.opacity=i/spans.length<=pct?'.95':'.32';s.style.fontWeight='normal';s.style.transform='none';});});audio.addEventListener('ended',function(){play.textContent='▶';time.textContent=fmt(duration||audio.duration);});el._upAudio=audio;resolveDuration();}
  function dedupeChatCache(){
    var byId={};
    (chatCache||[]).forEach(function(m){if(!m||m.id==null)return;var id=String(m.id);byId[id]=mergeChatMessage(byId[id],m);});
    chatCache=Object.keys(byId).map(function(id){return byId[id];}).sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
  }
  function ensureChatNewBelowButton(){
    var list=chat.querySelector('.up-chat-list');if(!list)return null;
    var button=chat.querySelector('.up-chat-new-below');
    if(!button){
      button=document.createElement('button');button.type='button';button.className='up-chat-new-below';
      button.textContent='↓ Novas mensagens';button.style.cssText='position:absolute;z-index:30;left:50%;bottom:76px;transform:translateX(-50%);display:none;border:1px solid #5676c8;border-radius:999px;background:#3159bd;color:#fff;padding:8px 13px;font:700 11px Segoe UI,Arial,sans-serif;box-shadow:0 5px 18px #0007;cursor:pointer;white-space:nowrap';
      button.onclick=function(){button.style.display='none';scrollChatToBottom(true);};
      chat.appendChild(button);
      list.addEventListener('scroll',function(){if(list.scrollHeight-list.scrollTop-list.clientHeight<70)button.style.display='none';},{passive:true});
    }
    return button;
  }
  function setChatNewMessageIndicator(show){
    chatHasUnreadBelow=!!show;
    var btn=chat.querySelector('.up-chat-scroll-latest');if(!btn)return;
    var dot=btn.querySelector('.up-chat-new-dot');
    if(chatHasUnreadBelow&&!dot){dot=document.createElement('span');dot.className='up-chat-new-dot';dot.setAttribute('aria-label','Novas mensagens');dot.style.cssText='position:absolute;right:-3px;top:-3px;width:10px;height:10px;border-radius:50%;background:#ff405c;border:2px solid #19212e;box-sizing:content-box;z-index:20;pointer-events:none;animation:upChatNewDotPulse 1s infinite';btn.appendChild(dot);}
    if(!chatHasUnreadBelow&&dot)dot.remove();
    btn.classList.toggle('has-new-message',chatHasUnreadBelow);
    btn.setAttribute('data-has-new-message',chatHasUnreadBelow?'true':'false');
  }
  function showChatNewBelow(){
    if(chat.classList.contains('hidden'))return;
    var list=chat.querySelector('.up-chat-list');if(!list||list.scrollHeight-list.scrollTop-list.clientHeight<70)return;
    setChatNewMessageIndicator(true);
  }
  function renderChat(){
    var list=chat.querySelector('.up-chat-list');if(!list)return;
    dedupeChatCache();
    var forceScrollBottom=chatForceScrollBottom||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil);
    chatForceScrollBottom=false;
    var renderKey=chatDataKey(chatCache);
    if(renderKey===chatLastRenderKey&&list.getAttribute('data-render-key')===renderKey){
      if(forceScrollBottom)scrollChatToBottom(true);
      return;
    }
    // Keep the bottom sticky through layout changes caused by media and ticket updates.
    var wasAtBottom=(list.scrollHeight-list.scrollTop-list.clientHeight)<80;var previousScrollTop=list.scrollTop;
    ensureChatNewBelowButton();
    updateChatHeaderPresence();
    if(!chatCache.length){list.innerHTML='<div class="up-history-empty">Nenhuma mensagem nas últimas 48 horas.</div>';list.setAttribute('data-render-key',renderKey);chatLastRenderKey=renderKey;return;}
    var html='',lastDate='';
    chatCache.forEach(function(m,idx){
      var day=chatDateKey(m.createdAt);if(day&&day!==lastDate){html+='<div class="up-chat-date-divider"><span>'+esc(chatDateLabel(m.createdAt))+'</span></div>';lastDate=day;}
      if(m.type==='system'){var eventMessage=m.message||'';html+='<div class="up-chat-system-event '+(m.systemType==='chat_clear'?'clear':'leave')+'"><span>'+esc(eventMessage)+'</span></div>';return;}
      var own=m.user===member,prev=idx>0?chatCache[idx-1]:null,next=idx<chatCache.length-1?chatCache[idx+1]:null;
      var samePrev=!!prev&&prev.type!=='system'&&prev.user===m.user&&chatDateKey(prev.createdAt)===day,sameNext=!!next&&next.type!=='system'&&next.user===m.user&&chatDateKey(next.createdAt)===day;
      var groupStart=!samePrev,groupEnd=!sameNext;
      var avatar=own?'':'<img class="up-chat-avatar '+chatAvatarPresence(m.user)+(groupStart?'':' avatar-hidden')+'" data-avatar-name="'+esc(m.user)+'" alt="'+esc(m.user)+'">',body='';
      if(m.pendingUpload)body='<div class="up-chat-uploading"><span class="up-chat-upload-spinner"></span><span>'+esc(m.uploadLabel||'Enviando anexo…')+'</span></div>';
      else if(m.imageUrl){if(m.type==='document'){var docName=String(m.fileName||m.message||'Documento'),docExt=(docName.split('.').pop()||'').toLowerCase(),docKind=/^(doc|docx|txt|rtf|odt)$/.test(docExt)?'blue':/^(xls|xlsx|csv|ods)$/.test(docExt)?'green':/^(pdf|html?|ppt|pptx|odp)$/.test(docExt)?'red':'blue',docIcon=/^(pdf)$/.test(docExt)?'PDF':/^(doc|docx|odt)$/.test(docExt)?'W':/^(xls|xlsx|ods)$/.test(docExt)?'XLS':/^csv$/.test(docExt)?'CSV':/^(ppt|pptx|odp)$/.test(docExt)?'PPT':/^(html?)$/.test(docExt)?'WEB':/^(txt|rtf)$/.test(docExt)?'TXT':'FILE';body='<a class="up-chat-document up-chat-document-'+docKind+'" data-document-route="'+esc(m.imageUrl)+'" data-file-name="'+esc(docName)+'" href="#"><span class="up-chat-document-icon">'+docIcon+'</span><span class="up-chat-document-name">'+esc(docName)+'</span><span class="up-chat-document-download">Baixar</span></a>';}else if(m.type==='video')body='<video class="up-chat-media up-chat-media-video" data-media-route="'+esc(m.imageUrl)+'" controls preload="metadata"></video>';else if(m.type==='audio')body='<div class="up-chat-audio-player" data-media-route="'+esc(m.imageUrl)+'"><button type="button" class="up-chat-audio-play" aria-label="Reproduzir áudio">▶</button><div class="up-chat-audio-wave"></div><span class="up-chat-audio-time">0:00</span></div>';else body='<img class="up-chat-photo loading" data-media-route="'+esc(m.imageUrl)+'" alt="" loading="lazy">';}
      else if(m.message)body='<div class="up-chat-text">'+renderChatText(m.message)+'</div>';
      var readers=Array.isArray(m.readBy)?m.readBy.filter(function(n){return n!==member;}):[],title=readers.length?'Lido por: '+readers.join(', '):'N㯠lido ainda';
      var tick=own?'<span class="up-chat-read '+(readers.length?'read':'')+(readers.length>=2?' read-all':'')+'" data-readers="'+esc(title)+'" aria-label="'+esc(readers.length?'Mensagem visualizada':'Mensagem ainda não visualizada')+'">'+(readers.length>=2?'&#10003;&#10003;':'&#10003;')+'</span>':'';
      var meta=!own&&groupStart?'<div class="up-chat-meta"><b>'+esc(m.user)+'</b></div>':'';
      var ownMeta=own?'<div class="up-chat-own-meta"><span class="up-chat-own-time">'+fmtTime(m.createdAt)+'</span>'+tick+'</div>':'';
      var incomingTime=!own?'<span class="up-chat-incoming-time">'+fmtTime(m.createdAt)+'</span>':'';
      var bubbleKind=m.imageUrl?'has-media':(m.message?'has-text':'has-link');var bubble='<div class="up-chat-bubble '+bubbleKind+'">'+replyPreview(m)+meta+body+ownMeta+incomingTime+'<div class="up-chat-reactions">'+renderReactions(m)+'</div></div>';
      var senderColors=own?null:chatSenderColors(m.user);html+='<div class="up-chat-item '+(own?'own ':'')+(groupStart?'group-start ':'')+(groupEnd?'group-end ':'')+(!groupStart&&!groupEnd?'group-middle ':'')+'"'+(!own?' data-sender-color="'+esc(m.user)+'" style="--up-chat-sender-color:'+senderColors.dark+';--up-chat-sender-color-light:'+senderColors.light+'"':'')+' data-message-id="'+esc(m.id)+'">'+avatar+bubble+(own?'<button type="button" class="up-delete-action hidden">'+iconSvg('trash')+'</button>':'')+'</div>';
    });
    list.innerHTML=html;
    hydrateChatLinkTitles(list);
    list.setAttribute('data-render-key',renderKey);
    list.querySelectorAll('[data-avatar-name]').forEach(function(img){hydrateAvatar(img,img.getAttribute('data-avatar-name'));});
    list.querySelectorAll('[data-avatar-name]').forEach(function(img){var name=img.getAttribute('data-avatar-name')||'';img.addEventListener('mouseenter',function(e){showChatProfileHover(img,name,e);});img.addEventListener('mousemove',positionChatProfileHover);img.addEventListener('mouseleave',hideChatProfileHover);});
    list.querySelectorAll('[data-media-route]').forEach(function(el){var route=el.getAttribute('data-media-route')||'',key='chat:'+route;loadBlobUrl(route,key).then(function(url){if(el.classList.contains('up-chat-audio-player'))setupChatAudioPlayer(el,url);else el.src=url;}).catch(function(){});if(!el.classList.contains('up-chat-audio-player'))el.addEventListener('load',function(){el.classList.remove('loading');if(wasAtBottom)requestAnimationFrame(function(){list.scrollTop=list.scrollHeight;});});});
    list.querySelectorAll('[data-document-route]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();var route=el.getAttribute('data-document-route')||'',name=el.getAttribute('data-file-name')||'documento';loadBlobUrl(route,'chat-document:'+route).then(function(url){var a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}).catch(function(){showToast('Não foi possível baixar o documento.','error');});});});list.querySelectorAll('.up-chat-photo').forEach(function(img){img.addEventListener('click',function(){openChatLightbox(img.src);});});
    list.querySelectorAll('.up-chat-read').forEach(function(tick){tick.addEventListener('mouseenter',function(e){readTooltip.textContent=tick.getAttribute('data-readers')||'Não lido ainda';readTooltip.classList.add('show');positionReadTooltip(e);});tick.addEventListener('mousemove',positionReadTooltip);tick.addEventListener('mouseleave',function(){readTooltip.classList.remove('show');});});
    
    
    
    list.querySelectorAll('.up-chat-reaction').forEach(function(btn){btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var item=btn.closest('.up-chat-item'),id=item&&item.getAttribute('data-message-id'),em=btn.getAttribute('data-reaction');if(id&&em)toggleChatReaction(id,em);});});
    list.querySelectorAll('.up-chat-item.own').forEach(function(item){var del=item.querySelector('.up-delete-action');if(del)del.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var id=item.getAttribute('data-message-id');if(!id)return;del.disabled=true;api('DELETE','/api/chat/'+encodeURIComponent(id)).then(function(){chatCache=chatCache.filter(function(m){return String(m.id)!==String(id);});renderChat();}).catch(function(err){del.disabled=false;message(err.message,true);});});});
    list.onclick=function(e){if(e.target.closest&&e.target.closest('.up-delete-action'))return;list.querySelectorAll('.up-delete-action').forEach(function(b){b.classList.add('hidden')});};
    chatLastRenderKey=renderKey;
    requestAnimationFrame(function(){
      if(forceScrollBottom)scrollChatToBottom(true);
      else if(!list._upstatusUserScrolling)list.scrollTop=wasAtBottom?list.scrollHeight:previousScrollTop;
    });
  }
  var lightboxPreviousFocus=null,lightboxPreviousOverflow='',lightboxRootFilter='',lightboxRootPointerEvents='',lightboxPreviousRootZIndex='',lightboxPreviousRootZIndexPriority='';
  function restoreChatLightboxRoot(){root.style.filter=lightboxRootFilter;root.style.pointerEvents=lightboxRootPointerEvents;if(lightboxPreviousRootZIndex)root.style.setProperty('z-index',lightboxPreviousRootZIndex,lightboxPreviousRootZIndexPriority);else root.style.removeProperty('z-index');}
  function openChatLightbox(src){
    var box=chatLightbox||chat.querySelector('.up-chat-lightbox'),img=box&&box.querySelector('img');
    if(!box||!img)return;
    chatLightbox=box;
    if(box.parentNode!==document.body)document.body.appendChild(box);
    lightboxPreviousFocus=document.activeElement;
    lightboxPreviousOverflow=document.documentElement.style.overflow;
    lightboxRootFilter=root.style.filter;lightboxRootPointerEvents=root.style.pointerEvents;
    lightboxPreviousRootZIndex=root.style.getPropertyValue('z-index');lightboxPreviousRootZIndexPriority=root.style.getPropertyPriority('z-index');
    root.style.filter='blur(12px)';
    // Keep the lightbox above the widget root, whose own stacking context also uses the maximum z-index.
    root.style.setProperty('z-index','1','important');
    document.documentElement.style.overflow='hidden';
    img.src=src;
    box.classList.remove('hidden');
    box.style.setProperty('position','fixed','important');
    box.style.setProperty('inset','0','important');
    box.style.setProperty('width','100vw','important');
    box.style.setProperty('height','100vh','important');
    box.style.setProperty('z-index','2147483647','important');
    box.style.setProperty('display','flex','important');
    box.style.setProperty('align-items','center','important');
    box.style.setProperty('justify-content','center','important');
    box.style.setProperty('box-sizing','border-box','important');
    box.style.setProperty('padding','28px','important');
    box.style.setProperty('background','rgba(5,8,13,.42)','important');
    box.style.setProperty('backdrop-filter','blur(14px)','important');
    box.style.setProperty('-webkit-backdrop-filter','blur(14px)','important');
    box.style.setProperty('pointer-events','auto','important');
    box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('tabindex','-1');
    try{box.focus({preventScroll:true});}catch(_){box.focus();}
  }
  function closeChatLightbox(){
    var box=chatLightbox||document.querySelector('.up-chat-lightbox');
    if(!box||box.classList.contains('hidden'))return;
    box.classList.add('hidden');
    var libraryModal=document.querySelector('.up-chat-library-modal');if(libraryModal)libraryModal.classList.remove('up-chat-library-viewing-image');
    box.classList.remove('up-popup-closing');
    ['position','inset','width','height','z-index','display','align-items','justify-content','box-sizing','padding','background','backdrop-filter','-webkit-backdrop-filter','pointer-events'].forEach(function(p){box.style.removeProperty(p);});
    document.documentElement.style.overflow=lightboxPreviousOverflow;
    restoreChatLightboxRoot();
    var focus=lightboxPreviousFocus;lightboxPreviousFocus=null;
    if(box.parentNode===document.body&&chat.isConnected)chat.appendChild(box);
    // Re-assert restoration after the page's own event handlers have finished.
    requestAnimationFrame(function(){
      if(!box||box.classList.contains('hidden')){
        restoreChatLightboxRoot();
        document.documentElement.style.overflow=lightboxPreviousOverflow;
      }
    });
    if(focus&&focus.isConnected&&typeof focus.focus==='function'){try{focus.focus({preventScroll:true});}catch(_){focus.focus();}}
  }
  // Captura apenas eventos da camada do lightbox. Clique no fundo fecha só a foto.
  window.addEventListener('pointerdown',function(e){
    var box=chatLightbox;
    if(!box||box.classList.contains('hidden')||!box.isConnected||!box.contains(e.target))return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    if(e.target===box)closeChatLightbox();
  },true);
  function openChatContextMenu(e,m){
    var menu=chat.querySelector('.up-chat-context-menu')||document.querySelector('.up-chat-context-menu');if(!menu)return;
    if(menu.parentNode!==root)root.appendChild(menu);
    menu.classList.toggle('up-theme-light-menu',!!document.getElementById('upstatus-root')&&document.getElementById('upstatus-root').classList.contains('up-theme-light'));
    chatContextMessageId=m.id;
    var canReply=m.user!==member;
    var quick=['😂','❤️','👍','😡','😮','👏'];
    var canDelete=m.user===member||role==='implementation_admin';
    menu.innerHTML=(canReply?'<button type="button" class="up-chat-context-action" data-action="reply">↩ Responder</button>':'')+(canDelete?'<button type="button" class="up-chat-context-action up-chat-context-delete" data-action="delete">🗑 Excluir mensagem</button>':'')+'<div class="up-chat-context-reaction-row">'+quick.map(function(em){return '<button type="button" class="up-chat-reaction" data-context-reaction="'+esc(em)+'">'+em+'</button>';}).join('')+'</div>';
    menu.classList.add('show');
    var x=Math.min(window.innerWidth-menu.offsetWidth-8,Math.max(8,e.clientX||8)),y=Math.min(window.innerHeight-menu.offsetHeight-8,Math.max(8,e.clientY||8));menu.style.left=x+'px';menu.style.top=y+'px';
    var reply=menu.querySelector('[data-action="reply"]');if(reply)reply.onclick=function(){setChatReply(m);hideChatContextMenu();};
    var del=menu.querySelector('[data-action="delete"]');if(del)del.onclick=function(){hideChatContextMenu();if(!confirm('Excluir esta mensagem?'))return;del.disabled=true;api('DELETE','/api/chat/'+encodeURIComponent(m.id)).then(function(){chatCache=chatCache.filter(function(x){return String(x.id)!==String(m.id);});renderChat();}).catch(function(err){showChatError(err.message||'Não foi possível excluir a mensagem.',true);});};
    menu.querySelectorAll('[data-context-reaction]').forEach(function(btn){btn.onclick=function(){toggleChatReaction(m.id,btn.getAttribute('data-context-reaction'));hideChatContextMenu();};});
  }
  function hideChatContextMenu(){var menu=document.querySelector('.up-chat-context-menu');if(menu){menu.classList.remove('show','up-theme-light-menu');if(menu.parentNode===root)chat.appendChild(menu);}chatContextMessageId=null;}
  function toggleChatReaction(id,emoji){api('POST','/api/chat/reaction',{messageId:id,emoji:emoji}).then(function(){return api('GET','/api/chat')}).then(function(d){chatCache=d.messages||[];renderChat();}).catch(function(e){showChatError(e.message,true);});}
  function setChatReply(m){chatReplyTo=m?{id:m.id,user:m.user,message:m.message||((m.type==='image'||m.type==='video'||m.type==='audio')?'Anexo':'')} : null;var bar=chat.querySelector('.up-chat-reply-bar'),copy=bar&&bar.querySelector('.up-chat-reply-copy');if(bar&&copy){if(chatReplyTo){copy.innerHTML='<b>Respondendo a '+esc(chatReplyTo.user)+'</b>'+esc(chatReplyTo.message.slice(0,120));bar.classList.remove('hidden');}else{bar.classList.add('hidden');copy.textContent='';}}var input=chat.querySelector('.up-chat-input');if(input)input.focus();}
  function mentionState(input){
    if(!input)return null;
    var value=input.value||'', caret=input.selectionStart==null?value.length:input.selectionStart;
    var before=value.slice(0,caret);
    var match=before.match(/(?:^|\s)@([\p{L}\p{N}_-]*)$/u);
    if(!match)return null;
    var query=(match[1]||'').toLowerCase();
    var names=upFilterMembers(window.__upstatusMembers).map(function(item){return typeof item==='string'?item:item.name;});if(!names.length)names=UP_ALLOWED_MEMBERS.slice();
    var filtered=names.filter(function(name){return String(name).toLowerCase()!==String(member||'').toLowerCase()&&String(name).toLowerCase().indexOf(query)===0;});
    if('todos'.indexOf(query)===0)filtered.unshift('__ALL__');
    return {query:query,names:filtered};
  }
  function applyMention(name){
    var input=chat.querySelector('.up-chat-input');
    if(!input)return;
    var value=input.value||'';
    var caret=input.selectionStart==null?value.length:input.selectionStart;
    var before=value.slice(0,caret),after=value.slice(caret);
    var match=before.match(/(?:^|\s)@([\p{L}\p{N}_-]*)$/u);
    if(!match)return;
    var mention=name==='__ALL__'?'todos':name;
    var prefix=before.slice(0,before.length-(match[1]||'').length-1);
    input.value=prefix+'@'+mention+' '+after;
    var pos=(prefix+'@'+mention+' ').length;
    input.focus();input.setSelectionRange(pos,pos);
    var menu=chat.querySelector('.up-mention-menu');if(menu)menu.classList.add('hidden');
  }
  function renderMentionMenu(){
    var input=chat.querySelector('.up-chat-input'),menu=chat.querySelector('.up-mention-menu');
    if(!input||!menu)return;
    var state=mentionState(input);
    if(!state){menu.classList.add('hidden');menu.innerHTML='';return;}
    menu.innerHTML=state.names.map(function(name){
      if(name==='__ALL__'){
        return '<button type="button" class="up-mention-option up-mention-all" data-name="__ALL__">'+iconSvg('chat')+'<span>@todos</span></button>';
      }
      return '<button type="button" class="up-mention-option" data-name="'+esc(name)+'">'+iconSvg('chat')+'<span>@'+esc(name)+'</span></button>';
    }).join('');
    menu.classList.remove('hidden');
    menu.querySelectorAll('.up-mention-option').forEach(function(btn){
      btn.onclick=function(e){e.preventDefault();e.stopPropagation();applyMention(btn.getAttribute('data-name'));};
    });
  }
  function closeChat(showDashboard){
    if(!chat.classList.contains('hidden')){
      saveChatDraft();
      hideChatContextMenu();
      stopTypingHeartbeat();
      broadcastChatPresence(false);
    }
    var emojiOverlay=document.querySelector('.up-chat-emoji-menu');if(emojiOverlay){emojiOverlay.classList.add('hidden');var emojiOwner=emojiOverlay.__upstatusEmojiOwner;if(emojiOverlay.parentNode===root&&emojiOwner&&emojiOwner.isConnected)emojiOwner.appendChild(emojiOverlay);}
    closeChatLightbox();
    chat.classList.add('hidden');
    card.classList.add('hidden');
    if(showDashboard)card.classList.remove('hidden');
    history.classList.add('hidden');
    health.classList.add('hidden');
    remoteOverlay.classList.add('hidden');
    stopHealthMonitor();
  }

  function openChat(){
    if(!token)return;
    chatUserScrollInterruptedUntil=0;
    if(quickChatBubble)quickChatBubble.classList.remove('has-unread');
    // Keep the chat DOM and its listeners alive between openings. Only the first open after F5 builds it.
    if(chat.querySelector('.up-chat-list')&&(chatDomMember===member||chat.getAttribute('data-upstatus-chat-member')===member)){
      chatDomInitialized=true;chatReplyTo=null;chatContextMessageId=null;chatPendingInitialScroll=true;chatOpenScrollUntil=Date.now()+2400;chatForceScrollBottom=true;
      var staleOpeningLoader=chat.querySelector('.up-chat-opening-loader');if(staleOpeningLoader)staleOpeningLoader.remove();
      chat.classList.remove('hidden');card.classList.add('hidden');agenda.classList.add('hidden');agendaViewWasOpen=false;history.classList.add('hidden');
      renderChat();broadcastChatPresence(true);refresh();scrollChatToBottom(true);
      loadChat(true);pollChatTyping();markVisibleChatRead();return;
    }
    chatDomInitialized=false;chatDomMember=member;
    chatForceScrollBottom=true;chatPendingInitialScroll=true;chatOpenScrollUntil=Date.now()+2400;
    chatReplyTo=null;chatContextMessageId=null;
    chat.classList.remove('hidden');card.classList.add('hidden');agenda.classList.add('hidden');agendaViewWasOpen=false;history.classList.add('hidden');broadcastChatPresence(true);refresh();
    chat.setAttribute('data-upstatus-chat-member',member);
    chat.innerHTML='<div class="up-history-head"><div class="up-chat-title-wrap"><button type="button" class="up-chat-profile-btn" title="Alterar foto de perfil"><img alt="Minha foto"></button><div><div class="up-history-title">Chat da equipe</div><div class="up-chat-header-info"><span class="chat-online-dot">●</span> 0 online · 0 no bate-papo</div></div></div><div style="display:flex;gap:6px;align-items:center">'+(member==='Ricardo'?'<button class="up-chat-clear" type="button" title="Limpar chat">'+iconSvg('trash')+'</button>':'')+'<button class="up-chat-library" type="button" title="Biblioteca de imagens" aria-label="Biblioteca de imagens">'+iconSvg('folder')+'</button><button class="up-chat-repository" type="button" title="Repositório de textos e links (Shift+X)" aria-label="Abrir repositório de textos e links"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 4.5v17M9 7h7M9 10.5h7M9 14h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>'+'<button class="up-chat-back" type="button" aria-label="Voltar" title="Voltar">←</button></div></div><div class="up-chat-list">Carregando…</div><div class="up-chat-typing hidden"></div><div class="up-chat-context-menu"></div><div class="up-chat-compose"><div class="up-chat-reply-bar hidden"><div class="up-chat-reply-copy"></div><button type="button" class="up-chat-reply-close">×</button></div><div class="up-mention-menu hidden"></div><div class="up-chat-emoji-menu hidden"></div><div class="up-chat-recording-label">Gravando áudio <span class="up-chat-recording-time">0:00</span></div><div class="up-chat-input-wrap"><button type="button" class="up-chat-emoji-btn" title="Emojis" aria-label="Emojis">'+iconSvg('emoji')+'</button><button type="button" class="up-chat-attach" title="Enviar foto, GIF ou vídeo" aria-label="Enviar foto, GIF ou vídeo">'+iconSvg('clip')+'</button><textarea class="up-chat-input" maxlength="1000" placeholder="Digite uma mensagem"></textarea><button type="button" class="up-chat-record" title="Gravar áudio (até 30 segundos)" aria-label="Gravar áudio">'+iconSvg('mic')+'</button><button type="button" class="up-chat-send" title="Enviar mensagem" aria-label="Enviar mensagem">'+iconSvg('send')+'</button></div><div class="up-chat-tools"><button type="button" class="up-chat-scroll-latest" aria-label="Ir para a última mensagem" title="Ir para a última mensagem"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m-6-6 6 6 6-6"/></svg></button><input class="up-chat-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.rtf" hidden></div></div><div class="up-chat-lightbox hidden"><img alt="Imagem ampliada"></div>';
    var chatOpeningLoader=document.createElement('div');chatOpeningLoader.className='up-chat-opening-loader';chatOpeningLoader.innerHTML='<span class="up-chat-opening-spinner"></span>';chatOpeningLoader.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,16,28,.98);z-index:999;pointer-events:none';if(getComputedStyle(chat).position==='static')chat.style.position='relative';var openingLoaderStyle=document.getElementById('up-chat-opening-loader-style');if(!openingLoaderStyle){openingLoaderStyle=document.createElement('style');openingLoaderStyle.id='up-chat-opening-loader-style';openingLoaderStyle.textContent='.up-chat-opening-spinner{width:26px;height:26px;border:3px solid rgba(160,180,210,.25);border-top-color:#8baeff;border-radius:50%;animation:upChatOpenSpin .65s linear infinite}@keyframes upChatOpenSpin{to{transform:rotate(360deg)}}';document.head.appendChild(openingLoaderStyle);}chat.appendChild(chatOpeningLoader);
    var profileBtn=chat.querySelector('.up-chat-profile-btn');if(profileBtn){hydrateAvatar(profileBtn.querySelector('img'),member);profileBtn.onclick=function(e){e.stopPropagation();openProfileModal();};profileBtn.addEventListener('mouseenter',function(e){showChatProfileHover(profileBtn.querySelector('img'),member,e);});profileBtn.addEventListener('mousemove',positionChatProfileHover);profileBtn.addEventListener('mouseleave',hideChatProfileHover);}
    var input=chat.querySelector('.up-chat-input'),photoBtn=chat.querySelector('.up-chat-attach'),photoFile=chat.querySelector('.up-chat-file'),emojiBtn=chat.querySelector('.up-chat-emoji-btn'),emojiMenu=chat.querySelector('.up-chat-emoji-menu'),recordBtn=chat.querySelector('.up-chat-record');
    var libraryBtn=chat.querySelector('.up-chat-library');if(libraryBtn)libraryBtn.onclick=function(e){e.preventDefault();e.stopPropagation();openChatLibrary();};var repositoryBtn=chat.querySelector('.up-chat-repository');if(repositoryBtn)repositoryBtn.onclick=function(e){e.preventDefault();e.stopPropagation();upStatusSaleLibraryOpen();};
    var scrollLatestBtn=chat.querySelector('.up-chat-scroll-latest'),chatListForScroll=chat.querySelector('.up-chat-list');
    function updateScrollLatestButton(){if(!scrollLatestBtn||!chatListForScroll)return;var distance=chatListForScroll.scrollHeight-chatListForScroll.clientHeight-chatListForScroll.scrollTop;scrollLatestBtn.classList.toggle('show',distance>70);if(distance<=70)setChatNewMessageIndicator(false);else if(chatHasUnreadBelow)setChatNewMessageIndicator(true);}
    if(chatListForScroll){chatListForScroll.addEventListener('scroll',updateScrollLatestButton,{passive:true});updateScrollLatestButton();}
    if(scrollLatestBtn)scrollLatestBtn.onclick=function(e){e.preventDefault();e.stopPropagation();if(!chatListForScroll)return;setChatNewMessageIndicator(false);chatListForScroll.scrollTo({top:chatListForScroll.scrollHeight,behavior:'smooth'});};
    restoreChatDraft(input);
    if(!chatContextMenuDocumentBound){
      chatContextMenuDocumentBound=true;
      document.addEventListener('contextmenu',function(e){
        var target=e.target&&e.target.closest?e.target.closest('#upstatus-chat .up-chat-item'):null;
        if(!target||!root.contains(target))return;
        var owner=target.closest('#upstatus-chat');
        if(!owner)return;
        var id=target.getAttribute('data-message-id');
        if(id==null)return;
        var msg=chatCache.find(function(item){return String(item.id)===String(id);});
        if(!msg)return;
        e.preventDefault();
        e.stopPropagation();
        openChatContextMenu(e,msg);
      },true);
    }
    photoBtn.onclick=function(e){e.stopPropagation();photoFile.click()};
    photoFile.addEventListener('change',function(){if(photoFile.files&&photoFile.files[0])sendChatMedia(photoFile.files[0])});
    setupEmojiPicker(emojiBtn,emojiMenu,input);
    if(recordBtn)recordBtn.onclick=function(e){e.stopPropagation();toggleAudioRecording(recordBtn);};
    var cancelRecordBtn=chat.querySelector('.up-chat-record-cancel');if(cancelRecordBtn)cancelRecordBtn.onclick=function(e){e.preventDefault();e.stopPropagation();stopAudioRecording(false);};
    input.addEventListener('paste',function(e){var items=e.clipboardData&&e.clipboardData.items?Array.from(e.clipboardData.items):[];var item=items.find(function(x){return x.kind==='file'&&/^image\//i.test(x.type)});if(item){var file=item.getAsFile();if(file){e.preventDefault();sendChatMedia(file);}}});
    chat.querySelector('.up-chat-reply-close').onclick=function(e){e.stopPropagation();setChatReply(null);};
    if(!chatDocumentClickBound){
      chatDocumentClickBound=true;
      document.addEventListener('click',function(e){
        var menu=document.querySelector('.up-chat-context-menu');
        if(menu&&menu.classList.contains('show')&&!menu.contains(e.target))hideChatContextMenu();
      });
    }
    chat.querySelector('.up-chat-back').onclick=function(e){e.stopPropagation();closeChat(true);};
    var clearBtn=chat.querySelector('.up-chat-clear');if(clearBtn)clearBtn.onclick=clearChatRicardo;
    var lightbox=chat.querySelector('.up-chat-lightbox');if(lightbox)chatLightbox=lightbox;
    chat.querySelector('.up-chat-send').onclick=function(e){e.stopPropagation();sendChat()};
    input.addEventListener('input',function(){renderMentionMenu();handleTypingInput();});input.addEventListener('click',renderMentionMenu);input.addEventListener('keyup',renderMentionMenu);input.addEventListener('keydown',function(e){if(e.key.length===1||e.key==='Backspace'||e.key==='Delete')startTypingHeartbeat();});input.addEventListener('focus',function(){if(String(input.value||'').trim())startTypingHeartbeat();});input.addEventListener('blur',function(){if(typingStopTimer)clearTimeout(typingStopTimer);typingStopTimer=setTimeout(function(){stopTypingHeartbeat();},1200);});
    input.addEventListener('keydown',function(e){if(e.key==='Escape'){var menu=chat.querySelector('.up-mention-menu');if(menu)menu.classList.add('hidden');return;}if(e.key==='Enter'&&!e.shiftKey){if(e.repeat){e.preventDefault();return;}var menu=chat.querySelector('.up-mention-menu');if(menu&&!menu.classList.contains('hidden')){var first=menu.querySelector('.up-mention-option');if(first){e.preventDefault();applyMention(first.getAttribute('data-name'));return;}}e.preventDefault();sendChat();}});
    if(chatCache.length)renderChat();
    
    loadChat();
    pollChatTyping();
    markVisibleChatRead();
  }
  function refreshChatAfterSend(input,btn){if(input)input.value='';if(btn)btn.disabled=false;loadChat();return Promise.resolve();}

  function reconcileSentChatMessage(tempId,created){
    var idx=chatCache.findIndex(function(m){return String(m.id)===String(tempId);});
    if(idx<0){
      var alreadyReceived=chatCache.findIndex(function(m){return String(m.id)===String(created.id);});
      if(alreadyReceived>=0){
        chatCache[alreadyReceived]=mergeChatMessage(chatCache[alreadyReceived],created);
        chatCache=limitChatCache(chatCache);
        renderChat();
        return;
      }
      chatCache.push(created);
      chatCache=limitChatCache(chatCache);
      chatCache.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
      renderChat();return;
    }
    var previous=idx>0?chatCache[idx-1]:null;
    var sameDay=!!previous&&chatDateKey(previous.createdAt)===chatDateKey(created.createdAt);
    var structuralSafe=idx===chatCache.length-1&&sameDay;
    chatCache[idx]=mergeChatMessage(chatCache[idx],created);
    chatCache[idx].id=created.id;
    if(!structuralSafe){
      chatCache.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});
      renderChat();
      return;
    }
    var item=chat.querySelector('.up-chat-item[data-message-id="'+CSS.escape(String(tempId))+'"]');
    if(item)item.setAttribute('data-message-id',String(created.id));
    chatLastRenderKey=chatDataKey(chatCache);
  }
  function setupEmojiPicker(btn,menu,input){
    if(!btn||!menu||!input)return;
    var groups=[{name:'Rostos',items:'😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😍 🥰 😘 😋 😛 😜 🤪 🤗 🤔 😐 😏 🙄 😬 😔 😴 😷 🤒 🤢 🤮 🥵 🥶 🤯 🥳 😎 🤓 😕 😟 😮 😲 🥺 😨 😰 😢 😭 😱 😤 😡 😠 🤬 😈 💀 💩 👻 🤖'.split(' ')},{name:'Gestos',items:'👋 🤚 ✋ 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 👈 👉 👆 👇 👍 👎 ✊ 👊 👏 🙌 🫶 🤲 🤝 🙏 💪 👀 👅 👄'.split(' ')},{name:'Animais e natureza',items:'🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦉 🐺 🦄 🐝 🦋 🐢 🐍 🦎 🐙 🐬 🐳 🦈 🐘 🦒 🐕 🐈 🌵 🌲 🌳 🌴 🌱 🌿 🍀 🍃 🍂 🍁 🍄 🌷 🌹 🌺 🌸 🌼 🌻'.split(' ')},{name:'Comida',items:'🍇 🍉 🍊 🍋 🍌 🍍 🥭 🍎 🍐 🍑 🍒 🍓 🫐 🥝 🍅 🥑 🍆 🥔 🥕 🌽 🌶️ 🥒 🥦 🧄 🍞 🥐 🥨 🧀 🍖 🍔 🍟 🍕 🌭 🥪 🌮 🌯 🥚 🍳 🍲 🥗 🍿 🍱 🍜 🍝 🍣 🍤 🍦 🍨 🍩 🍪 🎂 🍰 🍫 🍬 ☕ 🍵 🍷 🍹 🍺 🥂 🥤'.split(' ')},{name:'Viagens',items:'🚗 🚕 🚌 🏎️ 🚑 🚒 🚲 🛴 🛹 🚦 ⛽ ⛵ 🚤 🚢 ✈️ 🚁 🚀 🛸 🌍 🗺️ 🧭 🏔️ 🌋 🏕️ 🏖️ 🏝️ 🏠 🏡 🏢 🏥 🏨 🏫 🏰 🗼 🗽 ⛪ ⛺ 🌃 🌅 🌆 🌉'.split(' ')},{name:'Atividades e objetos',items:'⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🏆 🥇 🥈 🥉 🎨 🎬 🎤 🎧 🎹 🥁 🎸 🎲 🎯 🎮 🧩 🧸 📱 💻 🖥️ 📷 📸 📹 📺 ⏰ 🔋 💡 💸 💵 💳 💎 🔧 🔨 ⚙️ 💊 🩺 🛒 🪑 🛏️ 🚽 🚿 🛁 🎁 🎈 🎀'.split(' ')},{name:'Símbolos e bandeiras',items:'❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 💔 💕 💞 💓 💗 💖 💘 💝 💯 💥 💫 💬 💭 💤 ✨ ⭐ 🌟 🔥 🎉 🎊 🏳️ 🏴 🏁 🚩 🏳️‍🌈 🏳️‍⚧️ 🇧🇷 🇺🇸 🇨🇳 🇵🇹 🇯🇵 🇰🇷 🇬🇧 🇫🇷 🇩🇪 🇪🇸 🇮🇹 🇦🇷 🇨🇦 🇲🇽'.split(' ')}];
    var categoryIcons=[
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14c1.8 2 5.2 2 7 0"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7c0 4-2.5 6-6 6h-2c-2 0-3-1-4-2l-3-4a1.7 1.7 0 0 1 2.5-2.2L9 14"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-4.8 0-8 3.8-8 8.3 0 4.9 3.6 9.1 8 9.1s8-4.2 8-9.1C20 6.8 16.8 3 12 3Z"/><path d="M8.5 10.5h.01M15.5 10.5h.01M9 14.5c1.8 1.8 4.2 1.8 6 0"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13 22 5l-7 17-3-7-10-2Z"/><path d="m12 15 4-5M2 13l6-1"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5 6 14 12M19 6 5 18M12 3v18M3 12h18"/></svg>',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>'
    ];
    var menuBuilt=menu.dataset.upEmojiBuilt==='1';
    function setActiveEmojiCategory(index){menu.querySelectorAll('[data-category]').forEach(function(b){b.classList.toggle('is-active',Number(b.dataset.category)===index);});}
    function positionMenu(){
      if(menu.classList.contains('hidden'))return;
      var br=btn.getBoundingClientRect(),vw=window.innerWidth||document.documentElement.clientWidth,vh=window.innerHeight||document.documentElement.clientHeight;
      var width=Math.min(270,Math.max(246,vw-16));
      menu.style.setProperty('width',width+'px','important');menu.style.setProperty('max-width','calc(100vw - 16px)','important');
      menu.style.setProperty('position','fixed','important');menu.style.setProperty('left','8px','important');menu.style.setProperty('top','8px','important');
      menu.style.setProperty('bottom','auto','important');menu.style.setProperty('right','auto','important');
      var mr=menu.getBoundingClientRect(),top=br.top-mr.height-8;
      if(top<8)top=Math.min(vh-mr.height-8,br.bottom+8);
      top=Math.max(8,Math.min(top,vh-mr.height-8));
      menu.style.setProperty('left',Math.max(8,Math.min(br.left,vw-mr.width-8))+'px','important');menu.style.setProperty('top',top+'px','important');
    }
    if(!menuBuilt){
      menu.innerHTML='<nav class="up-chat-emoji-categories" aria-label="Categorias de emojis">'+groups.map(function(g,i){return '<button type="button" data-category="'+i+'" title="'+esc(g.name)+'" aria-label="'+esc(g.name)+'">'+categoryIcons[i]+'</button>';}).join('')+'</nav><div class="up-chat-emoji-grid">'+groups.map(function(g){return '<section class="up-chat-emoji-group"><div class="up-chat-emoji-heading">'+esc(g.name)+'</div>'+g.items.map(function(e){return '<button type="button" class="up-chat-emoji" data-emoji="'+esc(e)+'" aria-label="'+esc(e)+'">'+e+'</button>';}).join('')+'</section>';}).join('')+'</div>';
      menu.dataset.upEmojiBuilt='1';
      var search=null,emojiGrid=menu.querySelector('.up-chat-emoji-grid');
      if(search)search.addEventListener('input',function(){
        var q=search.value.trim().toLocaleLowerCase();
        menu.querySelectorAll('.up-chat-emoji-group').forEach(function(section){
          var title=(section.querySelector('.up-chat-emoji-heading')||{}).textContent||'',titleMatch=!q||title.toLocaleLowerCase().includes(q);
          section.querySelectorAll('.up-chat-emoji').forEach(function(b){var emojiMatch=!q||b.textContent.toLocaleLowerCase().includes(q);b.style.display=(!q||titleMatch||emojiMatch)?'':'none';});
          section.style.display=(!q||titleMatch||section.querySelector('.up-chat-emoji:not([style*="display: none"])'))?'':'none';
        });
      });
      menu.querySelectorAll('[data-category]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var i=Number(b.dataset.category),sect=menu.querySelectorAll('.up-chat-emoji-group')[i];setActiveEmojiCategory(i);if(sect)sect.scrollIntoView({block:'start',inline:'nearest',behavior:'auto'});});});
      if(emojiGrid&&typeof IntersectionObserver!=='undefined'){
        menu.__upEmojiObserver=new IntersectionObserver(function(entries){var visible=entries.filter(function(e){return e.isIntersecting;}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top;});if(visible.length){var all=Array.from(menu.querySelectorAll('.up-chat-emoji-group'));setActiveEmojiCategory(all.indexOf(visible[0].target));}},{root:emojiGrid,threshold:0.2});
        menu.querySelectorAll('.up-chat-emoji-group').forEach(function(sect){menu.__upEmojiObserver.observe(sect);});
      }
      if(!document.getElementById('upstatus-335-emoji-svg-style')){var iconStyle=document.createElement('style');iconStyle.id='upstatus-335-emoji-svg-style';iconStyle.textContent='.up-chat-emoji-categories button svg{width:18px;height:18px;display:block;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.up-chat-emoji-categories button{display:inline-flex;align-items:center;justify-content:center;flex:0 0 28px;width:28px;height:28px;padding:5px;box-sizing:border-box}';(document.head||document.documentElement).appendChild(iconStyle);}
    }
    menu.__upstatusEmojiOwner=chat;menu.__upstatusEmojiButton=btn;
    if(!menu.__upstatusEmojiBound){menu.__upstatusEmojiBound=true;menu.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest?ev.target.closest('.up-chat-emoji'):null;if(!b)return;ev.preventDefault();ev.stopPropagation();var val=input.value||'',p=input.selectionStart==null?val.length:input.selectionStart,em=b.getAttribute('data-emoji')||'';input.value=val.slice(0,p)+em+val.slice(p);p+=em.length;input.focus();input.setSelectionRange(p,p);});}
    if(!menu.__upstatusEmojiPositionBound){menu.__upstatusEmojiPositionBound=true;window.addEventListener('resize',positionMenu);window.addEventListener('scroll',positionMenu,true);}
    if(btn.__upstatusEmojiClickHandler)btn.removeEventListener('click',btn.__upstatusEmojiClickHandler);
    btn.__upstatusEmojiClickHandler=function(ev){
      ev.preventDefault();ev.stopPropagation();var opening=menu.classList.contains('hidden');
      if(opening){
        document.querySelectorAll('.up-chat-emoji-menu').forEach(function(o){if(o!==menu){o.classList.add('hidden');o.style.setProperty('display','none','important');var ow=o.__upstatusEmojiOwner;if(o.parentNode===root&&ow&&ow.isConnected)ow.appendChild(o);}});
        if(menu.parentNode!==root)root.appendChild(menu);menu.style.removeProperty('display');menu.classList.remove('hidden');requestAnimationFrame(positionMenu);
      }else{menu.classList.add('hidden');menu.style.setProperty('display','none','important');if(menu.parentNode===root)chat.appendChild(menu);}
    };
    btn.addEventListener('click',btn.__upstatusEmojiClickHandler);
    if(!chatEmojiDocumentClickBound){chatEmojiDocumentClickBound=true;document.addEventListener('click',function(ev){document.querySelectorAll('.up-chat-emoji-menu').forEach(function(m){var b=m.__upstatusEmojiButton;if(!m.contains(ev.target)&&(!b||!b.contains(ev.target))){m.classList.add('hidden');m.style.setProperty('display','none','important');var ow=m.__upstatusEmojiOwner;if(m.parentNode===root&&ow&&ow.isConnected)ow.appendChild(m);}});});}
  }
  function updateRecordingUi(btn,active){var label=chat.querySelector('.up-chat-recording-label');var time=chat.querySelector('.up-chat-recording-time');if(btn){btn.classList.toggle('recording',active);btn.innerHTML=active?'<svg class="up-chat-record-cancel-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>':iconSvg('mic');btn.title=active?'Cancelar gravação':'Gravar áudio (até 30 segundos)';btn.setAttribute('aria-label',btn.title);}if(label)label.classList.toggle('show',active);var input=chat.querySelector('.up-chat-input');if(input){input.placeholder=active?'':'Digite uma mensagem';input.disabled=!!active;}var send=chat.querySelector('.up-chat-send');if(send){send.title=active?'Enviar áudio':'Enviar mensagem';send.setAttribute('aria-label',send.title);send.innerHTML=active?'<svg class="up-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>':iconSvg('send');}if(!active&&time)time.textContent='0:00';}
  function stopAudioRecording(send){var rec=mediaRecorder;if(!rec)return;rec.__sendOnStop=!!send;if(!send)recordingChunks=[];try{if(rec.state==='recording'){if(send){try{rec.requestData();}catch(e){}}rec.stop();}else{if(!send)recordingChunks=[];finishAudioRecording(rec);}}catch(e){if(!send)recordingChunks=[];finishAudioRecording(rec);}}
  function finishAudioRecording(rec){try{if(rec&&rec.stream)rec.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}clearInterval(recordingTimer);recordingTimer=null;updateRecordingUi(chat.querySelector('.up-chat-record'),false);mediaRecorder=null;}
  function toggleAudioRecording(btn){
    if(mediaRecorder&&mediaRecorder.state==='recording'){stopAudioRecording(false);return;}
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==='undefined'){showChatError('Seu navegador não suporta gravação de áudio.',true);return;}
    navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(stream){
      recordingChunks=[];recordingStartedAt=Date.now();var mime='';
      ['audio/ogg;codecs=opus','audio/webm;codecs=opus','audio/webm','audio/mp4','audio/mpeg'].some(function(x){if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x)){mime=x;return true;}return false;});
      var options=mime?{mimeType:mime,audioBitsPerSecond:128000}:{};
      var rec=new MediaRecorder(stream,options);mediaRecorder=rec;rec.__sendOnStop=true;rec.__mime=mime;
      rec.ondataavailable=function(e){if(e.data&&e.data.size)recordingChunks.push(e.data);};
      rec.onerror=function(){finishAudioRecording(rec);recordingChunks=[];showChatError('Não foi possível gravar o áudio.',true);};
      rec.onstop=function(){var shouldSend=!!rec.__sendOnStop;var mimeType=rec.mimeType||mime||'audio/webm';var chunks=recordingChunks.slice();recordingChunks=[];finishAudioRecording(rec);if(!shouldSend||!chunks.length)return;var blob=new Blob(chunks,{type:mimeType});if(blob.size>20*1024*1024){showChatError('O áudio ficou maior que 20 MB.',true);return;}var reader=new FileReader();reader.onload=function(){sendChatAudioData(String(reader.result));};reader.onerror=function(){showChatError('Não foi possível preparar o áudio.',true);};reader.readAsDataURL(blob);};
      rec.start(250);updateRecordingUi(btn,true);recordingTimer=setInterval(function(){var elapsed=Math.floor((Date.now()-recordingStartedAt)/1000),time=chat.querySelector('.up-chat-recording-time');if(time)time.textContent='0:'+String(Math.min(elapsed,30)).padStart(2,'0');if(elapsed>=30)stopAudioRecording(true);},250);
    }).catch(function(e){showChatError(e.name==='NotAllowedError'?'Permita o uso do microfone para gravar áudio.':'Não foi possível acessar o microfone.',true);});
  }
  function sendChatAudioData(dataUrl){var send=chat.querySelector('.up-chat-send'),record=chat.querySelector('.up-chat-record');if(send)send.disabled=true;if(record)record.disabled=true;var raw=String(dataUrl||'');var match=raw.match(/^data:(audio\/[^;,]+)(?:;[^,]*)?;base64,/i);if(!match){if(send)send.disabled=false;if(record)record.disabled=false;showChatError('Áudio inválido.',true);return;}api('POST','/api/chat/audio',{dataUrl:raw}).then(function(r){return api('POST','/api/chat',{message:'',imageUrl:r.imageUrl,type:'audio',replyTo:chatReplyTo});}).then(function(){chatReplyTo=null;setChatReply(null);stopTypingHeartbeat();return refreshChatAfterSend(null,send);}).catch(function(e){if(send)send.disabled=false;showChatError(e.message,true);}).finally(function(){if(record)record.disabled=false;});
  }
  function clearChatRicardo(){if(member!=='Ricardo')return;if(!confirm('Limpar todo o chat para a equipe?'))return;api('POST','/api/chat/clear',{}).then(function(){chatCache=[];chatLastRenderKey='';return api('GET','/api/chat');}).then(function(d){chatCache=d.messages||[];if(d.profiles)profileCache=d.profiles;renderChat();}).catch(function(e){message(e.message,true);});}
  function scrollChatToBottom(force){
    if(force===false)return;
    if(Date.now()<chatUserScrollInterruptedUntil&&!chatForceScrollBottom){chatPendingInitialScroll=false;return;}
    var list=chat.querySelector('.up-chat-list');
    if(!list)return;
    function apply(){
      try{
        if(list._upstatusUserScrolling&&Date.now()<chatUserScrollInterruptedUntil){chatPendingInitialScroll=false;return;}
        list.style.scrollBehavior='auto';
        var target=Math.max(0,list.scrollHeight-list.clientHeight);
        list.scrollTop=target;
        if(Math.abs(list.scrollTop-target)>1&&typeof list.scrollTo==='function')list.scrollTo({top:target,left:0,behavior:'auto'});
        // Firefox can report the old scrollHeight for a frame after replacing the chat DOM.
        // Use the last rendered child as a fallback, then re-align the list itself.
        var last=list.lastElementChild;
        if(last&&typeof ResizeObserver!=='undefined'&&chatScrollObserver&&list._upstatusObservedLast!==last){
          try{chatScrollObserver.observe(last);list._upstatusObservedLast=last;}catch(e){}
        }
        if(last&&last.getBoundingClientRect){
          var listRect=list.getBoundingClientRect();
          var lastRect=last.getBoundingClientRect();
          var visibleBottom=listRect.top+list.clientTop+list.clientHeight;
          var gap=lastRect.bottom-visibleBottom;
          if(gap>1)list.scrollTop=Math.min(Math.max(0,list.scrollHeight-list.clientHeight),list.scrollTop+gap);
          // If layout metrics settle after the first assignment, force the final
          // scroll position again on the next animation frame/retry.
        }
      }catch(e){}
    }
    if(!list._upstatusUserScrollBound){
      list._upstatusUserScrollBound=true;
      list._upstatusUserScrolling=false;
      var userScrollClearTimer=null;
      function markUserScrollIntent(){
        list._upstatusUserScrolling=true;
        chatUserScrollInterruptedUntil=Date.now()+1800;
        chatPendingInitialScroll=false;
        chatForceScrollBottom=false;
        if(userScrollClearTimer)clearTimeout(userScrollClearTimer);
        userScrollClearTimer=setTimeout(function(){list._upstatusUserScrolling=false;userScrollClearTimer=null;},1800);
      }
      list.addEventListener('wheel',function(e){if(e.deltaY<0)markUserScrollIntent();},{passive:true});
      list.addEventListener('pointerdown',function(e){if(e.target===list||e.target===list.firstElementChild)list._upstatusPointerStartY=e.clientY;},{passive:true});
      list.addEventListener('pointermove',function(e){if(e.buttons&&list._upstatusPointerStartY!=null&&e.clientY>list._upstatusPointerStartY)markUserScrollIntent();},{passive:true});
      list.addEventListener('pointerup',function(){list._upstatusPointerStartY=null;},{passive:true});
      list.addEventListener('touchstart',function(e){list._upstatusTouchStartY=e.touches&&e.touches.length?e.touches[0].clientY:null;},{passive:true});
      list.addEventListener('touchmove',function(e){var y=e.touches&&e.touches.length?e.touches[0].clientY:null;if(y!=null&&list._upstatusTouchStartY!=null&&y>list._upstatusTouchStartY)markUserScrollIntent();list._upstatusTouchStartY=y;},{passive:true});
      list.addEventListener('keydown',function(e){if(e.key==='ArrowUp'||e.key==='PageUp'||e.key==='Home')markUserScrollIntent();});
      list.addEventListener('scroll',function(){list._upstatusLastScrollTop=list.scrollTop;},{passive:true});
    }
    if(!list._upstatusContentObserverBound&&typeof MutationObserver!=='undefined'){
      try{
        var contentObserver=new MutationObserver(function(){
          if(!chat.classList.contains('hidden')&&!list._upstatusUserScrolling&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil)))requestAnimationFrame(apply);
        });
        contentObserver.observe(list,{childList:true,subtree:true,characterData:true});
        list._upstatusContentObserverBound=true;
      }catch(e){}
    }
    if(!list._upstatusBottomScrollBound){
      list._upstatusBottomScrollBound=true;
      list.addEventListener('load',function(){
        if(!chat.classList.contains('hidden')&&!list._upstatusUserScrolling&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil)))apply();
      },true);
    }
    if(typeof ResizeObserver!=='undefined'&&chatScrollObservedList!==list){
      try{
        if(chatScrollObserver)chatScrollObserver.disconnect();
        chatScrollObserver=new ResizeObserver(function(){
          if(chat.classList.contains('hidden'))return;
          if(!list._upstatusUserScrolling&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil)))apply();
        });
        chatScrollObserver.observe(list);
        chatScrollObservedList=list;
      }catch(e){chatScrollObserver=null;chatScrollObservedList=null;}
    }
    apply();
    requestAnimationFrame(apply);
    requestAnimationFrame(function(){requestAnimationFrame(apply);});
    // Recheck after DOM/media layout settles; retries are limited to chat opening.
    if(!list._upstatusBottomRetryScheduled&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil))){
      list._upstatusBottomRetryScheduled=true;
      [50,150,300,600,1000].forEach(function(delay){
        setTimeout(function(){
          if(!chat.classList.contains('hidden')&&!list._upstatusUserScrolling&&(chatPendingInitialScroll||(Date.now()<chatOpenScrollUntil&&Date.now()>=chatUserScrollInterruptedUntil)))apply();
          if(delay===1000)list._upstatusBottomRetryScheduled=false;
        },delay);
      });
    }
  }
  function upStatusSaveAutoLinks(links,visibility){
    if(!token||!member||!Array.isArray(links)||!links.length)return;
    var targetVisibility=visibility==="public"?"public":"private";
    var unique=Array.from(new Set(links)).slice(0,5);
    Promise.all(unique.map(function(url){
      return new Promise(function(resolve){
        requestPublicChatLinkTitle(url,function(title){resolve({url:url,title:title||chatLinkFallbackTitle(url)});});
      });
    })).then(function(items){
      if(items.length)api('POST','/api/repository/auto-link',{links:items,visibility:targetVisibility}).catch(function(){});
    }).catch(function(){});
  }
  function upStatusSaveTeamChatLinks(text,messageId){
    if(!token||!member||!messageId)return;
    var links=upStatusSaleLibraryExtractLinks(text);
    if(!links.length)return;
    var items=links.slice(0,5).map(function(url){return {url:url,title:chatLinkFallbackTitle(url)};});
    api('POST','/api/repository/auto-link',{messageId:String(messageId),links:items,visibility:"public"}).catch(function(){});
  }
  function sendChat(){
    if(mediaRecorder&&mediaRecorder.state==='recording'){stopAudioRecording(true);return;}
    var input=chat.querySelector('.up-chat-input'),text=input?(input.value||'').trim():'';
    if(!input||!text)return;
    var btn=chat.querySelector('.up-chat-send');
    var tempId='local-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
    var tempReply=chatReplyTo;
    var optimistic={id:tempId,user:member,message:text,type:'text',systemType:'',createdAt:new Date().toISOString(),imageUrl:'',mentions:[],replyTo:tempReply,reactions:{},readBy:[],optimistic:true};
    chatCache.push(optimistic);
    input.value='';
    chatForceScrollBottom=true;
    chatOpenScrollUntil=Date.now()+1500;
    clearChatDraft();
    chatReplyTo=null;
    setChatReply(null);
    try{renderChat();scrollChatToBottom(true);var newBelow=chat.querySelector('.up-chat-new-below');if(newBelow)newBelow.style.display='none';}catch(renderError){try{console.error('[UpStatus Chat] Falha ao renderizar envio otimista:',renderError);}catch(_){}}
    api('POST','/api/chat',{message:text,replyTo:tempReply}).then(function(r){
      var created=normalizeChatMessage(r&&r.message);
      if(created){
        upStatusSaveTeamChatLinks(text,created.id);
        clearChatDraft();
        try{
          reconcileSentChatMessage(tempId,created);
        }catch(reconcileError){
          try{console.error('[UpStatus Chat] Mensagem enviada, mas falhou a reconciliação visual:',reconcileError);}catch(_){}
          chatCache=chatCache.filter(function(m){return String(m.id)!==String(tempId);});
          loadChat(true);
        }
        // The database trigger broadcasts db_change after commit; avoid a duplicate message broadcast.
      }else{
        chatCache=chatCache.filter(function(m){return m.id!==tempId;});
        loadChat(true);
      }
    }).catch(function(e){
      chatCache=chatCache.filter(function(m){return m.id!==tempId;});
      try{renderChat();}catch(renderError){try{console.error('[UpStatus Chat] Falha ao renderizar erro de envio:',renderError);}catch(_){}}
      if(input)input.value=text;
      saveChatDraft(input);
      showChatError(e&&e.message||'Não foi possível enviar a mensagem.');
    }).finally(function(){
      if(btn)btn.disabled=false;
    });
  }
  function fileMimeFromExt(ext){return ({png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',mp4:'video/mp4',webm:'video/webm',pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',csv:'text/csv',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',txt:'text/plain',rtf:'application/rtf'})[ext]||'';}
  function resolveFileMime(file,allowVideo){
    var type=String(file&&file.type||'').toLowerCase(),ext=String(file&&file.name||'').split('.').pop().toLowerCase();
    var extMime=fileMimeFromExt(ext);
    var typeOk=allowVideo?/^(image\/(png|jpe?g|webp|gif)|video\/(mp4|webm))$/i.test(type):/^image\/(png|jpe?g|webp|gif)$/i.test(type);
    var mime=typeOk?type:extMime;
    var isDoc=/^(application\/(pdf|msword|vnd\.(ms-excel|ms-powerpoint|openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet|presentationml\.presentation)))|text\/(plain|csv|rtf))$/i.test(mime);var ok=allowVideo?(/^(image\/(png|jpe?g|webp|gif)|video\/(mp4|webm))$/i.test(mime)||isDoc):/^image\/(png|jpe?g|webp|gif)$/i.test(mime);
    return {mime:mime,ext:ext,ok:ok};
  }
  function fileToDataUrl(file){return new Promise(function(resolve,reject){if(!file){reject(new Error('Nenhum arquivo selecionado.'));return;}var info=resolveFileMime(file,true);if(!info.ok){reject(new Error('Use imagens, vídeos ou documentos PDF, DOC/DOCX, XLS/XLSX, CSV, PPT/PPTX, TXT e RTF.'));return;}var max=20*1024*1024;if(file.size>max){reject(new Error('O arquivo deve ter no máximo 20 MB.'));return;}var reader=new FileReader();reader.onload=function(){var data=reader.result;if(!(data instanceof ArrayBuffer)){resolve(String(data));return;}var bytes=new Uint8Array(data),bin='';for(var i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));resolve('data:'+info.mime+';base64,'+btoa(bin));};reader.onerror=function(){reject(new Error('Não foi possível ler o arquivo.'));};reader.readAsArrayBuffer(file);});}
  function fileToDataUrlForProfile(file,type,ext){var info=resolveFileMime(file,false),mime=info.ok?info.mime:fileMimeFromExt(ext);if(!/^image\//i.test(mime)){return Promise.reject(new Error('Use PNG, JPG, WEBP ou GIF.'));}return new Promise(function(resolve,reject){var reader=new FileReader();reader.onload=function(){try{var bytes=new Uint8Array(reader.result),bin='';for(var i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));resolve('data:'+mime+';base64,'+btoa(bin));}catch(e){reject(new Error('Não foi possível preparar a foto.'));}};reader.onerror=function(){reject(new Error('Não foi possível ler a foto.'));};reader.readAsArrayBuffer(file);});}
  function uploadFileDirect(file,route){return new Promise(function(resolve,reject){if(!file){reject(new Error('Nenhum arquivo selecionado.'));return;}var info=resolveFileMime(file,true);if(!info.ok){reject(new Error('Tipo de arquivo não suportado.'));return;}if(file.size>20*1024*1024){reject(new Error('O arquivo deve ter no máximo 20 MB.'));return;}api('POST',route,{mime:info.mime,size:file.size,name:String(file.name||'arquivo')}).then(function(ticket){if(!ticket||(!ticket.uploadUrl&&!ticket.signedUrl)||!ticket.token||!ticket.publicUrl||!ticket.path)throw new Error('Resposta de autorização incompleta: '+Object.keys(ticket||{}).join(', '));var url;try{url=new URL(ticket.uploadUrl||ticket.signedUrl);}catch(e){url=new URL(UP_REALTIME_URL+'/storage/v1/object/upload/sign/'+ticket.bucket+'/'+ticket.path);}if(ticket.token&&!url.searchParams.has('token'))url.searchParams.set('token',ticket.token);if(!url.searchParams.has('token'))throw new Error('A URL assinada veio sem token.');return fetch(url.toString(),{method:'PUT',headers:{'Content-Type':info.mime,'x-upsert':'false','cache-control':'max-age=3600'},body:file}).then(function(resp){if(!resp.ok)return resp.text().then(function(t){throw new Error('Falha no Storage ('+resp.status+'): '+String(t||'').slice(0,180));});return ticket;});}).then(resolve).catch(reject);});}
  function sendChatMedia(file){
    if(!file)return;
    var tempId='local-upload-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),reply=chatReplyTo,info=resolveFileMime(file,true),isVideo=String(info.mime||'').indexOf('video/')===0,isDocument=/^(application\/|text\/)/i.test(info.mime||''),label=isDocument?'Enviando documento…':isVideo?'Enviando vídeo…':'Enviando imagem…';
    if(!info.ok){showChatError('Use imagens, vídeos ou documentos nos formatos aceitos.');return;}
    if(file.size>(isDocument?10:20)*1024*1024){showChatError(isDocument?'Documentos podem ter no máximo 10 MB.':'O arquivo deve ter no máximo 20 MB.');return;}
    var optimistic={id:tempId,user:member,message:'',type:isDocument?'document':isVideo?'video':'image',systemType:'',createdAt:new Date().toISOString(),imageUrl:'',mentions:[],replyTo:reply,reactions:{},readBy:[],optimistic:true,pendingUpload:true,uploadLabel:label};
    chatCache.push(optimistic);chatForceScrollBottom=true;chatOpenScrollUntil=Date.now()+1200;
    try{renderChat();scrollChatToBottom(true);}catch(e){}
    var uploadPromise=isDocument
      ?fileToDataUrl(file).then(function(dataUrl){return api('POST','/api/chat/document',{dataUrl:dataUrl});}).then(function(upload){return {publicUrl:upload.imageUrl};})
      :uploadFileDirect(file,'/api/chat/upload-url');
    uploadPromise.then(function(upload){
      return api('POST','/api/chat',{message:'',imageUrl:upload.publicUrl,type:isDocument?'document':(isVideo?'video':'image'),fileName:isDocument?String(file.name||'Documento'):'',replyTo:reply});
    }).then(function(r){
      var created=normalizeChatMessage(r&&r.message);
      if(!created)throw new Error('O anexo foi enviado, mas não recebemos a confirmação da mensagem.');
      created.pendingUpload=false;created.optimistic=false;created.uploadLabel='';
      var idx=chatCache.findIndex(function(m){return String(m.id)===String(tempId);});
      if(idx>=0)chatCache[idx]=created;else if(!chatCache.some(function(m){return String(m.id)===String(created.id);}))chatCache.push(created);
      chatCache.sort(function(a,b){return Date.parse(a.createdAt)-Date.parse(b.createdAt);});renderChat();
      // The messages table trigger already broadcasts the committed attachment via db_change.
    }).catch(function(e){chatCache=chatCache.filter(function(m){return String(m.id)!==String(tempId);});try{renderChat();}catch(_){}showChatError(e&&e.message||'Não foi possível enviar o anexo.');});
  }

  function closeChatLibrary(){var modal=document.querySelector('.up-chat-library-modal');if(modal)modal.remove();}
  function formatLibraryBytes(bytes){
    bytes=Number(bytes);if(!isFinite(bytes)||bytes<0)return 'Tamanho indisponível';if(bytes===0)return '0 B';
    var units=['B','KB','MB','GB'],i=0,n=bytes;while(n>=1024&&i<units.length-1){n/=1024;i++;}
    return (i===0?Math.round(n):n.toFixed(n>=10?0:1))+' '+units[i];
  }
  function openChatLibrary(){
    closeChatLibrary();
    var allItems=chatCache.filter(function(m){return m&&m.imageUrl;});
    var items=allItems.filter(function(m){return m.type==='image'||m.type==='video'||m.type==='gif'||/\.gif(?:[?#]|$)/i.test(String(m.imageUrl));}).slice().reverse();
    var documents=allItems.filter(function(m){return m.type==='document';}).slice().reverse();
    var modal=node('div',{className:'up-chat-library-modal'}),panel=node('div',{className:'up-chat-library-panel'}),head=node('div',{className:'up-chat-library-head'});
    var heading=node('div',{className:'up-chat-library-heading'}),eyebrow=node('div',{className:'up-chat-library-eyebrow',textContent:'ARQUIVOS COMPARTILHADOS'}),title=node('div',{className:'up-chat-library-title',textContent:'Biblioteca'});
    var close=node('button',{className:'up-chat-library-close',type:'button',textContent:'×',title:'Fechar biblioteca'});
    close.setAttribute('aria-label','Fechar biblioteca');heading.appendChild(eyebrow);heading.appendChild(title);head.appendChild(heading);head.appendChild(close);
    if(root.classList.contains('up-theme-light'))modal.classList.add('up-theme-light');
    var toolbar=node('div',{className:'up-chat-library-toolbar'}),tabs=node('div',{className:'up-chat-library-tabs'}),mediaTab=node('button',{className:'up-chat-library-tab active',type:'button',textContent:'Mídias ('+items.length+')'}),docsTab=node('button',{className:'up-chat-library-tab',type:'button',textContent:'Documentos ('+documents.length+')'});
    tabs.appendChild(mediaTab);tabs.appendChild(docsTab);toolbar.appendChild(tabs);
    var mediaContent=node('div',{className:'up-chat-library-content'}),filters=node('div',{className:'up-chat-library-filters'}),search=node('input',{className:'up-chat-library-search',type:'search',placeholder:'Buscar arquivo…','aria-label':'Buscar na biblioteca'}),filterSelect=node('select',{className:'up-chat-library-filter','aria-label':'Filtrar mídias'});
    ['Todos','Fotos','Vídeos','GIFs'].forEach(function(label){var opt=node('option',{textContent:label});opt.value=label;filterSelect.appendChild(opt);});
    filters.appendChild(search);filters.appendChild(filterSelect);mediaContent.appendChild(filters);
    var grid=node('div',{className:'up-chat-library-grid'});mediaContent.appendChild(grid);
    var docsContent=node('div',{className:'up-chat-library-content up-chat-library-docs-content'});docsContent.style.display='none';
    var docsSearch=node('input',{className:'up-chat-library-search',type:'search',placeholder:'Buscar documentos…','aria-label':'Buscar documentos'}),docsFilters=node('div',{className:'up-chat-library-filters'});docsFilters.appendChild(docsSearch);docsContent.appendChild(docsFilters);
    var docsList=node('div',{className:'up-chat-library-documents'});docsContent.appendChild(docsList);
    function docMeta(item){return (item.user||'Usuário')+' • '+fmtDay(item.createdAt);}
    function renderDocs(){
      docsList.innerHTML='';
      var filtered=documents.filter(function(item){var name=String(item.fileName||item.message||'Documento'),q=String(docsSearch.value||'').toLowerCase();return name.toLowerCase().indexOf(q)>=0||String(item.user||'').toLowerCase().indexOf(q)>=0;});
      if(!filtered.length){docsList.appendChild(node('div',{className:'up-chat-library-empty',textContent:documents.length?'Nenhum documento corresponde à busca.':'Os documentos enviados no chat aparecerão aqui.'}));return;}
      filtered.forEach(function(item){
        var name=String(item.fileName||item.message||'Documento'),ext=(name.split('.').pop()||'').toLowerCase(),kind=/^(doc|docx|txt|rtf|odt)$/.test(ext)?'blue':/^(xls|xlsx|csv|ods)$/.test(ext)?'green':/^(pdf|html?|ppt|pptx|odp)$/.test(ext)?'red':'blue';
        var iconName=/^pdf$/.test(ext)?'PDF':/^(doc|docx|odt)$/.test(ext)?'W':/^(xls|xlsx|ods)$/.test(ext)?'XLS':/^csv$/.test(ext)?'CSV':/^(ppt|pptx|odp)$/.test(ext)?'PPT':/^(txt|rtf)$/.test(ext)?'TXT':/^(html?)$/.test(ext)?'WEB':'FILE';
        var card=node('div',{className:'up-chat-library-document-card '+ 'up-chat-library-doc-'+kind}),iconBox=node('div',{className:'up-chat-library-doc-icon'}),iconLabel=node('span',{textContent:iconName}),info=node('div',{className:'up-chat-library-doc-info'}),fileName=node('div',{className:'up-chat-library-doc-name',textContent:name}),meta=node('div',{className:'up-chat-library-doc-meta',textContent:docMeta(item)}),download=node('button',{className:'up-chat-library-download',type:'button',textContent:'Baixar'});
        iconBox.appendChild(iconLabel);info.appendChild(fileName);info.appendChild(meta);download.onclick=function(){loadBlobUrl(item.imageUrl,'chat:'+item.imageUrl).then(function(url){var a=document.createElement('a');a.href=url;a.download=name.replace(/^.*[\\/]/,'');document.body.appendChild(a);a.click();a.remove();}).catch(function(){showToast('Não foi possível baixar o documento.','error');});};
        card.appendChild(iconBox);card.appendChild(info);card.appendChild(download);docsList.appendChild(card);
      });
    }
    function renderMedia(){
      grid.innerHTML='';
      var q=String(search.value||'').toLowerCase(),kind=filterSelect.value;
      var filtered=items.filter(function(item){var url=String(item.imageUrl||''),isVideo=item.type==='video'||/^video\//i.test(String(item.mime||'')),isGif=item.type==='gif'||/\.gif(?:[?#]|$)/i.test(url)||/^image\/gif$/i.test(String(item.mime||'')),label=isVideo?'Vídeo':isGif?'GIF':'Imagem';return (kind==='Todos'||kind==='Fotos'&&!isVideo&&!isGif||kind==='Vídeos'&&isVideo||kind==='GIFs'&&isGif)&&((label+' '+(item.user||'')+' '+fmtDay(item.createdAt)).toLowerCase().indexOf(q)>=0);});
      if(!filtered.length){grid.style.display='block';grid.appendChild(node('div',{className:'up-chat-library-empty',textContent:items.length?'Nenhuma mídia corresponde ao filtro.':'As fotos, vídeos e GIFs enviados no chat aparecerão aqui.'}));return;}
      grid.style.display='grid';
      filtered.forEach(function(item){
        var url=String(item.imageUrl||''),isVideo=item.type==='video'||/^video\//i.test(String(item.mime||'')),isGif=item.type==='gif'||/\.gif(?:[?#]|$)/i.test(url)||/^image\/gif$/i.test(String(item.mime||'')),sender=node('div',{className:'up-chat-library-sender',textContent:item.user||'Usuário'}),date=node('div',{className:'up-chat-library-date',textContent:fmtDay(item.createdAt)}),meta=node('div',{className:'up-chat-library-meta'}),card=node('button',{className:'up-chat-library-item',type:'button',title:'Abrir mídia para visualizar'}),media;
        if(isVideo)media=node('video',{className:'up-chat-library-thumb',muted:true,preload:'metadata',playsInline:true});else media=node('img',{className:'up-chat-library-thumb',alt:isGif?'GIF enviado':'Imagem enviada',loading:'lazy'});
        var bytes=item.size!=null?item.size:item.fileSize!=null?item.fileSize:item.bytes!=null?item.bytes:null,label=node('span',{className:'up-chat-library-name',textContent:(isVideo?'Vídeo':isGif?'GIF':'Imagem')+' • '+fmtTime(item.createdAt)+' • '+formatLibraryBytes(bytes)});
        meta.appendChild(sender);meta.appendChild(date);card.appendChild(meta);card.appendChild(media);card.appendChild(label);grid.appendChild(card);
        loadBlobUrl(item.imageUrl,'chat:'+item.imageUrl).then(function(blobUrl){if(!media.isConnected)return;media.src=blobUrl;if(bytes==null&&mediaBlobSizeCache['chat:'+item.imageUrl]!=null)label.textContent=(isVideo?'Vídeo':isGif?'GIF':'Imagem')+' • '+fmtTime(item.createdAt)+' • '+formatLibraryBytes(mediaBlobSizeCache['chat:'+item.imageUrl]);}).catch(function(){});
        card.onclick=function(){if(isVideo){openChatLibraryVideoLightbox(item,modal);return;}var openImage=function(src){var box=chatLightbox||chat.querySelector('.up-chat-lightbox');if(box&&box.parentNode===document.body)document.body.appendChild(box);modal.classList.add('up-chat-library-viewing-image');openChatLightbox(src);};if(media.src&&media.complete!==false&&media.naturalWidth>0)openImage(media.src);else loadBlobUrl(item.imageUrl,'chat:'+item.imageUrl).then(function(src){if(card.isConnected)openImage(src);}).catch(function(){});};
      });
    }
    function switchTab(which){var docs=which==='documents';mediaTab.classList.toggle('active',!docs);docsTab.classList.toggle('active',docs);mediaContent.style.display=docs?'none':'flex';docsContent.style.display=docs?'flex':'none';}
    mediaTab.onclick=function(){switchTab('media');};docsTab.onclick=function(){switchTab('documents');};
    search.addEventListener('input',renderMedia);filterSelect.addEventListener('change',renderMedia);docsSearch.addEventListener('input',renderDocs);
    renderMedia();renderDocs();
    panel.appendChild(head);panel.appendChild(toolbar);panel.appendChild(mediaContent);panel.appendChild(docsContent);modal.appendChild(panel);document.body.appendChild(modal);
    close.onclick=closeChatLibrary;modal.addEventListener('click',function(e){if(e.target===modal)closeChatLibrary();});
    var onKey=function(e){var box=chatLightbox||document.querySelector('.up-chat-lightbox'),videoBox=document.querySelector('.up-chat-library-video-lightbox');if(e.key==='Escape'&&((box&&!box.classList.contains('hidden'))||(videoBox&&videoBox.isConnected)))return;if(e.key==='Escape'&&modal.isConnected){closeChatLibrary();document.removeEventListener('keydown',onKey,true);}};
    document.addEventListener('keydown',onKey,true);
  }
  function openChatLibraryVideoLightbox(item,libraryModal){
    if(!item||!item.imageUrl)return;
    var previous=document.querySelector('.up-chat-library-video-lightbox');if(previous)previous.remove();
    var overlay=node('div',{className:'up-chat-library-video-lightbox'}),video=node('video',{controls:true,autoplay:true,playsInline:true,ariaLabel:'Vídeo ampliado'});
    overlay.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(5,8,13,.42);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:28px;box-sizing:border-box;';
    video.style.cssText='display:block;max-width:92vw;max-height:90vh;width:auto;height:auto;object-fit:contain;border-radius:12px;box-shadow:0 20px 70px #000b;border:1px solid #52627b;background:#05080d;';
    overlay.appendChild(video);document.body.appendChild(overlay);if(libraryModal)libraryModal.classList.add('up-chat-library-viewing-image');
    loadBlobUrl(item.imageUrl,'chat:'+item.imageUrl).then(function(url){if(video.isConnected){video.src=url;var p=video.play();if(p&&p.catch)p.catch(function(){});}}).catch(function(){});
    function dismiss(){video.pause();video.removeAttribute('src');video.load();overlay.remove();document.removeEventListener('keydown',onKey,true);if(libraryModal)libraryModal.classList.remove('up-chat-library-viewing-image');}
    function onKey(e){if(e.key==='Escape'&&overlay.isConnected){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();dismiss();}}
    overlay.addEventListener('click',function(e){if(e.target===overlay)dismiss();});document.addEventListener('keydown',onKey,true);
  }
  function openChatMediaViewer(item){
    if(!item||!item.imageUrl)return;
    var existing=chat.querySelector('.up-chat-media-viewer');if(existing)existing.remove();
    var overlay=node('div',{className:'up-chat-media-viewer'}),frame=node('div',{className:'up-chat-media-viewer-frame'}),close=node('button',{className:'up-chat-media-viewer-close',type:'button',textContent:'×',title:'Fechar visualização'}),media;
    overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(3,7,13,.92);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;';
    frame.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;max-width:96vw;max-height:92vh;width:100%;height:100%;';
    close.style.cssText='position:absolute;right:0;top:0;z-index:2;width:36px;height:36px;border:0;border-radius:8px;background:#273247;color:#fff;font-size:22px;cursor:pointer;';
    if(item.type==='video'||/^video\//i.test(String(item.mime||''))){media=node('video',{controls:true,autoplay:true,playsInline:true,style:'max-width:100%;max-height:90vh;border-radius:8px'});}
    else media=node('img',{alt:'Mídia do chat',style:'max-width:100%;max-height:90vh;object-fit:contain;border-radius:8px'});
    frame.appendChild(media);frame.appendChild(close);overlay.appendChild(frame);document.body.appendChild(overlay);
    loadBlobUrl(item.imageUrl,'chat:'+item.imageUrl).then(function(u){if(media.isConnected)media.src=u;}).catch(function(){});
    function dismiss(){overlay.remove();document.removeEventListener('keydown',onKey,true);}
    function onKey(e){if(e.key==='Escape')dismiss();}
    close.onclick=dismiss;overlay.addEventListener('click',function(e){if(e.target===overlay)dismiss();});document.addEventListener('keydown',onKey,true);
  }
  function openProfileModal(){var file=profileModal.querySelector('.up-chat-profile-file'),preview=profileModal.querySelector('.up-chat-profile-preview'),msg=profileModal.querySelector('.up-chat-profile-message');msg.textContent='';file.value='';hydrateAvatar(preview,member);profileModal.classList.remove('hidden');}
  function closeProfileModal(){closePopupAnimated(profileModal,function(){profileModal.classList.add('hidden');profileModal.classList.remove('up-popup-closing');});}
  profileModal.querySelector('.up-chat-profile-cancel').onclick=function(){closeProfileModal();};profileModal.onclick=function(e){if(e.target===profileModal)closeProfileModal();};
  profileModal.querySelector('.up-chat-profile-file').onchange=function(){var f=this.files&&this.files[0],msg=profileModal.querySelector('.up-chat-profile-message');if(!f)return;var type=String(f.type||'').toLowerCase(),ext=String(f.name||'').split('.').pop().toLowerCase();var okType=/^image\/(png|jpe?g|webp|gif)$/i.test(type)||['png','jpg','jpeg','webp','gif'].indexOf(ext)>=0;if(!okType){msg.textContent='Use PNG, JPG, WEBP ou GIF.';return;}if(f.size>20*1024*1024){msg.textContent='A foto deve ter no máximo 20 MB.';return;}fileToDataUrlForProfile(f,type,ext).then(function(data){profileModal.querySelector('.up-chat-profile-preview').src=data;msg.textContent='';}).catch(function(e){msg.textContent=e.message;});};
  profileModal.querySelector('.up-chat-profile-save').onclick=function(){var file=profileModal.querySelector('.up-chat-profile-file').files&&profileModal.querySelector('.up-chat-profile-file').files[0],msg=profileModal.querySelector('.up-chat-profile-message'),btn=this;if(!file){msg.textContent='Escolha uma foto.';return;}btn.disabled=true;msg.textContent='Salvando…';uploadFileDirect(file,'/api/profile/avatar-upload-url').then(function(upload){return api('POST','/api/profile/avatar',{avatarUrl:upload.publicUrl});}).then(function(r){var ck='profile:'+member;if(mediaBlobCache[ck]){try{URL.revokeObjectURL(mediaBlobCache[ck]);}catch(e){}delete mediaBlobCache[ck];}GM_setValue(key+ck,r.avatarUrl);profileCache[member]=r.avatarUrl;hydrateAvatar(profileModal.querySelector('.up-chat-profile-preview'),member);updateBubbleAvatar(false);closeProfileModal();loadChat();}).catch(function(e){msg.textContent=e.message;}).finally(function(){btn.disabled=false;});};

  var healthPingPending={},healthPingResults={},healthRefreshTimer=null,healthLoading=false;
  function canViewHealth(){return ['Ricardo','Lohan','Guilherme'].indexOf(member)>=0;}
  function healthLed(ok,kind){return '<span class="up-health-led '+(ok?'ok':kind||'bad')+'"></span>';}
  function healthPingLabel(name){
    if(name===member)return '<span class="up-health-ping good">local</span>';
    var p=healthPingResults[name];
    if(p==null)return '<span class="up-health-ping pending">testando…</span>';
    if(p<120)return '<span class="up-health-ping good">'+Math.round(p)+' ms</span>';
    if(p<250)return '<span class="up-health-ping warn">'+Math.round(p)+' ms</span>';
    return '<span class="up-health-ping bad">'+Math.round(p)+' ms</span>';
  }
  function requestHealthPings(users){
    if(!realtimeActive||!realtimeChannel)return;
    (users||[]).filter(function(m){return m&&m.connected!==false;}).forEach(function(m){
      if(m.name===member){healthPingResults[m.name]=0;return;}
      var id=member+'|'+m.name+'|'+Date.now()+'|'+Math.random().toString(36).slice(2);
      healthPingPending[id]={name:m.name,startedAt:performance.now()};
      try{realtimeChannel.send({type:'broadcast',event:'health_ping',payload:{id:id,target:m.name,sender:member,createdAt:Date.now()}});}catch(e){delete healthPingPending[id];}
      setTimeout(function(){
        var p=healthPingPending[id];if(!p)return;delete healthPingPending[id];
        if(health.classList.contains('hidden'))return;
        healthPingResults[p.name]=null;
        var el=health.querySelector('[data-health-ping="'+CSS.escape(p.name)+'"]');if(el)el.innerHTML=healthPingLabel(p.name);
      },2500);
    });
  }
  function handleHealthPing(payload){
    if(!payload||payload.target!==member||!realtimeActive||!realtimeChannel)return;
    try{realtimeChannel.send({type:'broadcast',event:'health_pong',payload:{id:payload.id,target:payload.sender,sender:member,createdAt:Date.now()}});}catch(e){}
  }
  function handleHealthPong(payload){
    if(!payload||payload.target!==member||!payload.id)return;
    var p=healthPingPending[payload.id];if(!p)return;delete healthPingPending[payload.id];
    healthPingResults[p.name]=Math.max(0,performance.now()-p.startedAt);
    if(health.classList.contains('hidden'))return;
    var el=health.querySelector('[data-health-ping="'+CSS.escape(p.name)+'"]');if(el)el.innerHTML=healthPingLabel(p.name);
  }
  function openHealth(){
    if(!canViewHealth())return;
    card.classList.add('hidden');
    agenda.classList.add('hidden');agendaViewWasOpen=false;
    history.classList.add('hidden');
    chat.classList.add('hidden');
    health.innerHTML='<div class="up-health-head"><div><div class="up-health-title">Saúde do sistema</div><div class="up-health-sub">Equipe de Implementação • '+esc(member)+'</div></div><button type="button" class="up-health-close">Fechar</button></div><div class="up-health-list"><div class="up-health-row"><div class="up-health-left">'+healthLed(true)+'<span class="up-health-name">Verificando o sistema</span></div><span class="up-health-detail">Aguarde…</span></div></div><div class="up-health-footer">Verde: funcionando. Amarelo: reconectando. Vermelho: precisa de atenção.</div><button type="button" class="up-health-refresh">Atualizar agora</button>';
    health.classList.remove('hidden');
    health.querySelector('.up-health-close').onclick=function(){stopHealthMonitor();health.classList.add('hidden');card.classList.remove('hidden');};
    health.querySelector('.up-health-refresh').onclick=function(){loadHealth(true);};
    startHealthMonitor();
    loadHealth(true);
  }
  function startHealthMonitor(){
    if(healthRefreshTimer)return;
    healthRefreshTimer=setInterval(function(){if(!health.classList.contains('hidden'))loadHealth(false);},3000);
  }
  function stopHealthMonitor(){
    if(healthRefreshTimer){clearInterval(healthRefreshTimer);healthRefreshTimer=null;}
    healthLoading=false;
  }
  function loadHealth(initial){
    if(!canViewHealth()||health.classList.contains('hidden')||healthLoading)return;
    healthLoading=true;
    var list=health.querySelector('.up-health-list');if(!list){healthLoading=false;return;}
    if(initial||!list.querySelector('.up-health-row'))list.innerHTML='<div class="up-health-row"><div class="up-health-left">'+healthLed(true)+'<span class="up-health-name">Consultando diagnóstico</span></div><span class="up-health-detail">Aguarde…</span></div>';
    var started=Date.now();
    api('GET','/api/health').then(function(d){
      var apiMs=Date.now()-started,db=d&&d.db||{},chatCheck=d&&d.chat||{},state=d&&d.state||{},users=upFilterMembers(d&&d.members||[]),rt=realtimeActive;
      var rows=[
        {name:'Sistema UpStatus',ok:!!(d&&d.ok),detail:(d&&d.version?'Funcionando • '+apiMs+' ms':'Indisponível')},
        {name:'Banco de dados',ok:!!db.ok,detail:db.ok?('Respondendo • '+db.ms+' ms'):'Sem resposta'},
        {name:'Chat da equipe',ok:!!chatCheck.ok,detail:chatCheck.ok?('Pronto • '+chatCheck.ms+' ms'):'Com erro'},
        {name:'Alertas e comandos',ok:!!state.ok,detail:state.ok?'Funcionando':'Com erro'},
        {name:'Atualização em tempo real',ok:rt,kind:rt?'':'warn',detail:rt?'Ativa':'Reconectando'},
        {name:'Sua versão',ok:true,detail:'v'+CURRENT_VERSION}
      ];
      healthPingResults={};
      list.innerHTML=rows.map(function(r){return '<div class="up-health-row" data-health-key="'+esc(r.name)+'"><div class="up-health-left">'+healthLed(r.ok,r.kind)+'<span class="up-health-name">'+r.name+'</span></div><span class="up-health-detail">'+r.detail+'</span></div>';}).join('')+
        '<div class="up-health-members"><div class="up-health-sub">Equipe conectada</div>'+users.map(function(m){
          var connected=m.connected!==false,ver=m.version?'v'+esc(m.version):'v?',seen=m.seenAt?' • visto '+fmtTime(m.seenAt):'';
          return '<div class="up-health-member"><b>'+esc(m.name)+'</b><span>'+ver+' • '+(connected?'conectado':'desconectado')+seen+' <span data-health-ping="'+esc(m.name)+'">'+healthPingLabel(m.name)+'</span></span></div>';
        }).join('')+'</div>';
      requestHealthPings(users);
    }).catch(function(e){
      list.innerHTML='<div class="up-health-row"><div class="up-health-left">'+healthLed(false)+'<span class="up-health-name">Diagnóstico indisponível</span></div><span class="up-health-detail">'+esc(e.message||'Erro')+'</span></div>';
    }).finally(function(){healthLoading=false;});
  }

  function login(){
    health.classList.add('hidden');
    img.src=profileFallback();
    var loginMember=GM_getValue(key+'last_member','Ricardo')||'Ricardo';lastMember=loginMember;card.innerHTML='<div class="up-title">UpStatus</div><div class="up-you">Entre para controlar o seu status.</div><div class="up-login"><label>Seu nome</label><select class="up-select" id="up-name"></select><label>Senha</label><input class="up-input" id="up-password" type="password" placeholder="Sua senha"><button id="up-enter">Entrar</button></div><div class="up-update up-login-update"><div><span>Versão v'+CURRENT_VERSION+'</span><a href="#" class="up-patch-link">O que há de novo?</a></div><div><button type="button" class="up-update-check">Verificar atualização</button><button type="button" class="up-update-now">Atualizar</button></div><span class="up-update-status"></span></div><div class="up-message"></div>';
    var nameSelect=card.querySelector('#up-name');
    function setLoginMembers(names){
      var list=upFilterMembers(names).map(function(item){return typeof item==='string'?item:item.name;});
      if(!list.length)list=UP_ALLOWED_MEMBERS.slice();
      nameSelect.innerHTML=list.map(function(n){return '<option value="'+esc(n)+'">'+esc(n)+'</option>';}).join('');
      if(list.indexOf(loginMember)<0)loginMember=list[0];
      nameSelect.value=loginMember;
    }
    function passwordKey(name){return key+'password_'+String(name||'').toLowerCase().replace(/[^a-z0-9]+/g,'_');}
    function loadSavedPassword(){var saved=GM_getValue(passwordKey(loginMember),'');var input=card.querySelector('#up-password');if(input)input.value=saved||'';}
    setLoginMembers(UP_ALLOWED_MEMBERS);
    nameSelect.onchange=function(){loginMember=nameSelect.value;lastMember=loginMember;GM_setValue(key+'last_member',loginMember);loadSavedPassword();};
    loadSavedPassword();
    api('GET','/api/members').then(function(r){setLoginMembers(upFilterMembers((r.members||[]).map(function(x){return x.name;})));}).catch(function(){});
    card.querySelector('#up-enter').onclick=async function(){
      try{
        server=CLOUD_SERVER;
        var name=loginMember;
        var password=card.querySelector('#up-password').value;
        var account=await api('GET','/api/account?name='+encodeURIComponent(name));
        var r=await api('POST',account.needsSetup?'/api/setup':'/api/login',{name:name,password:password});
        token=r.token;member=r.name;role=r.role||'implementation_user';canManageAllRepositories=r.canManageAllRepositories===true;lastMember=member;
        GM_setValue(key+'server',CLOUD_SERVER);GM_setValue(key+'token',token);GM_setValue(key+'member',member);GM_setValue(key+'last_member',member);GM_setValue(key+'role',role);GM_setValue(passwordKey(name),password);
        img.src=profileFallback();app();refresh();startRealtime();startUpStatusPresenceGuard();saleStatusCode='';saleMirrorBootstrapDone=false;document.dispatchEvent(new CustomEvent('UPSTATUS_WATCH_STATUS',{detail:{member:member}}));loadAgenda();startAgendaScheduler();updateBubbleAvatar(true);
      }catch(e){message(e.message,true)}
    };
    card.querySelector('#up-password').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();card.querySelector('#up-enter').click();}});
    card.querySelector('.up-update-check').onclick=checkUpdate;
    card.querySelector('.up-patch-link').onclick=function(e){e.preventDefault();openPatchNotes();};
    checkUpdate();
  }

  var theme=GM_getValue(key+'theme','dark')==='light'?'light':'dark';
  function applyTheme(){
    root.classList.toggle('up-theme-light',theme==='light');
    var btn=card.querySelector('.up-settings-theme');
    if(btn){var nextTheme=theme==='dark'?'claro':'escuro';btn.innerHTML=iconSvg(theme==='dark'?'sun':'moon')+'<span>Modo '+nextTheme+'</span>';btn.title='Mudar para modo '+nextTheme;btn.setAttribute('aria-label',btn.title);}
  }
  function toggleTheme(){
    theme=theme==='dark'?'light':'dark';
    GM_setValue(key+'theme',theme);
    applyTheme();
  }

  var audioDiag={stream:null,micContext:null,toneContext:null,analyser:null,raf:0,tone:null,toneGain:null,toneActive:false,devices:[],level:0};
  function closeTestPanel(){audioDiagStopMic();audioDiagStopTone();try{if(audioDiag.toneContext&&audioDiag.toneContext.state!=='closed')audioDiag.toneContext.close();}catch(e){}audioDiag.toneContext=null;var el=document.querySelector('.up-test-overlay');if(el)el.remove();}
  function audioDiagSetStatus(message){var el=document.querySelector('.up-test-status');if(el)el.textContent=message;}
  function audioDiagStopMic(){if(audioDiag.raf){cancelAnimationFrame(audioDiag.raf);audioDiag.raf=0;}try{if(audioDiag.analyser)audioDiag.analyser.disconnect();}catch(e){}audioDiag.analyser=null;try{if(audioDiag.stream)audioDiag.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}audioDiag.stream=null;try{if(audioDiag.micContext&&audioDiag.micContext.state!=='closed')audioDiag.micContext.close();}catch(e){}audioDiag.micContext=null;var b=document.querySelector('.up-test-mic-start'),stop=document.querySelector('.up-test-mic-stop'),meter=document.querySelector('.up-test-meter-fill'),label=document.querySelector('.up-test-meter-label');if(b)b.disabled=false;if(stop)stop.disabled=true;if(meter)meter.style.width='0%';if(label)label.textContent='Aguardando teste';}
  function audioDiagStopTone(){try{if(audioDiag.tone){audioDiag.tone.stop();audioDiag.tone.disconnect();}}catch(e){}try{if(audioDiag.toneGain)audioDiag.toneGain.disconnect();}catch(e){}audioDiag.tone=null;audioDiag.toneGain=null;audioDiag.toneActive=false;var b=document.querySelector('.up-test-tone-start'),stop=document.querySelector('.up-test-tone-stop');if(b)b.disabled=false;if(stop)stop.disabled=true;}
  async function audioDiagLoadDevices(){var select=document.querySelector('.up-test-device');if(!select)return;try{if(!navigator.mediaDevices||!navigator.mediaDevices.enumerateDevices)throw new Error('Este navegador não permite listar dispositivos.');audioDiag.devices=(await navigator.mediaDevices.enumerateDevices()).filter(function(d){return d.kind==='audioinput';});var prior=select.value;select.innerHTML='<option value="">Microfone padrão</option>'+audioDiag.devices.map(function(d,i){return '<option value="'+esc(d.deviceId)+'">'+esc(d.label||('Microfone '+(i+1)))+'</option>';}).join('');if(prior&&audioDiag.devices.some(function(d){return d.deviceId===prior;}))select.value=prior;}catch(e){audioDiagSetStatus('Não foi possível listar microfones: '+(e.message||e));}}
  async function audioDiagStartMic(){audioDiagStopMic();var start=document.querySelector('.up-test-mic-start'),stop=document.querySelector('.up-test-mic-stop');try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('O navegador não disponibiliza acesso ao microfone. Use uma página segura (HTTPS).');if(start)start.disabled=true;audioDiagSetStatus('Solicitando permissão para acessar o microfone…');var device=document.querySelector('.up-test-device'),deviceId=device&&device.value;var constraints={audio:deviceId?{deviceId:{exact:deviceId},echoCancellation:true,noiseSuppression:false,autoGainControl:false}:{echoCancellation:true,noiseSuppression:false,autoGainControl:false}};audioDiag.stream=await navigator.mediaDevices.getUserMedia(constraints);var AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('AudioContext não está disponível neste navegador.');audioDiag.micContext=new AC();if(audioDiag.micContext.state==='suspended')await audioDiag.micContext.resume();audioDiag.analyser=audioDiag.micContext.createAnalyser();audioDiag.analyser.fftSize=1024;audioDiag.micContext.createMediaStreamSource(audioDiag.stream).connect(audioDiag.analyser);var data=new Uint8Array(audioDiag.analyser.fftSize);if(stop)stop.disabled=false;audioDiagSetStatus('Microfone ativo. Fale normalmente para verificar o nível de entrada.');var tick=function(){if(!audioDiag.analyser)return;audioDiag.analyser.getByteTimeDomainData(data);var sum=0;for(var i=0;i<data.length;i++){var v=(data[i]-128)/128;sum+=v*v;}var rms=Math.sqrt(sum/data.length),pct=Math.max(0,Math.min(100,Math.round(rms*280)));audioDiag.level=pct;var fill=document.querySelector('.up-test-meter-fill'),label=document.querySelector('.up-test-meter-label');if(fill)fill.style.width=pct+'%';if(label)label.textContent=pct<2?'Sem sinal detectável':pct<12?'Sinal baixo':pct<65?'Sinal normal':'Sinal forte';audioDiag.raf=requestAnimationFrame(tick);};tick();}catch(e){audioDiagStopMic();audioDiagSetStatus('Falha no microfone: '+(e.message||e));if(start)start.disabled=false;}}
  async function audioDiagStartTone(){audioDiagStopTone();try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('Reprodução de áudio não suportada.');audioDiag.toneContext=audioDiag.toneContext&&audioDiag.toneContext.state!=='closed'?audioDiag.toneContext:new AC();if(audioDiag.toneContext.state==='suspended')await audioDiag.toneContext.resume();audioDiag.tone=audioDiag.toneContext.createOscillator();audioDiag.toneGain=audioDiag.toneContext.createGain();var volume=document.querySelector('.up-test-tone-volume');audioDiag.tone.type='sine';audioDiag.tone.frequency.value=880;audioDiag.toneGain.gain.value=Number(volume?volume.value:0.12);audioDiag.tone.connect(audioDiag.toneGain);audioDiag.toneGain.connect(audioDiag.toneContext.destination);audioDiag.tone.start();audioDiag.toneActive=true;var start=document.querySelector('.up-test-tone-start'),stop=document.querySelector('.up-test-tone-stop');if(start)start.disabled=true;if(stop)stop.disabled=false;audioDiagSetStatus('Som de teste ativo. Se não ouvir nada, confira a saída de áudio do sistema.');}catch(e){audioDiagSetStatus('Falha ao reproduzir o som: '+(e.message||e));audioDiagStopTone();}}
  function audioDiagReport(){var peers=voiceRoom&&voiceRoom.peers?Object.keys(voiceRoom.peers).map(function(n){var p=voiceRoom.peers[n],pc=p&&p.pc;return {participante:n,connectionState:pc?pc.connectionState:'sem peer',iceConnectionState:pc?pc.iceConnectionState:'sem peer',signalingState:pc?pc.signalingState:'sem peer',localAudioTracks:pc?pc.getSenders().filter(function(x){return x.track&&x.track.kind==='audio';}).length:0,remoteAudioTracks:pc?pc.getReceivers().filter(function(x){return x.track&&x.track.kind==='audio'&&x.track.readyState==='live';}).length:0};}):[];return {versao:CURRENT_VERSION,usuario:member||'desconhecido',timestamp:new Date().toISOString(),secureContext:!!window.isSecureContext,mediaDevices:!!(navigator.mediaDevices),microfoneTeste:{ativo:!!audioDiag.stream,nivelEntradaPercentual:audioDiag.level,tracks:audioDiag.stream?audioDiag.stream.getAudioTracks().map(function(t){return {enabled:t.enabled,muted:t.muted,readyState:t.readyState,label:t.label};}):[]},realtime:{ativo:!!realtimeActive},salaVoz:{ativa:!!(voiceRoom&&voiceRoom.active),participantes:voiceRoom?Object.keys(voiceRoom.participants||{}):[],pingMs:voiceRoom?voiceRoom.pingMs:null,peers:peers},userAgent:navigator.userAgent};}
  async function audioDiagCopyReport(){var report=JSON.stringify(audioDiagReport(),null,2);try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(report);audioDiagSetStatus('Relatório copiado. Ele contém diagnóstico técnico, sem gravação de áudio.');return;}}catch(e){}try{var ta=document.createElement('textarea');ta.value=report;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var ok=document.execCommand('copy');ta.remove();audioDiagSetStatus(ok?'Relatório copiado. Ele não contém gravação de áudio.':'Não foi possível copiar automaticamente. Selecione e copie o relatório manualmente.');}catch(e){audioDiagSetStatus('Não foi possível copiar o relatório: '+(e.message||e));}}
  async function audioDiagRun(){audioDiagSetStatus('Verificando dispositivos, permissões e estado da conexão…');await audioDiagLoadDevices();var r=audioDiagReport(),lines=[];lines.push('Contexto seguro: '+(r.secureContext?'sim':'não'));lines.push('API de mídia: '+(r.mediaDevices?'disponível':'indisponível'));lines.push('Permissão/captura de microfone: '+(r.microfoneTeste.ativo?'ativa':'ainda não testada'));lines.push('Realtime: '+(r.realtime.ativo?'conectado':'não conectado'));lines.push('Sala de voz: '+(r.salaVoz.ativa?'ativa':'não está em chamada'));if(r.salaVoz.ativa){if(!r.salaVoz.peers.length)lines.push('Áudio remoto: nenhum peer de áudio registrado.');r.salaVoz.peers.forEach(function(p){lines.push(p.participante+': conexão '+p.connectionState+', ICE '+p.iceConnectionState+', faixas enviadas '+p.localAudioTracks+', faixas remotas ativas '+p.remoteAudioTracks);});}audioDiagSetStatus(lines.join(' • '));}
  function openTestPanel(){closeTestPanel();var o=document.createElement('div');o.className='up-test-overlay';o.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(4,8,14,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;color:#edf2fb;font-family:Segoe UI,Arial,sans-serif';o.innerHTML='<div style="width:min(520px,calc(100vw - 28px));max-height:calc(100vh - 36px);overflow:auto;background:linear-gradient(145deg,#182334,#101722);border:1px solid #3d5272;border-radius:16px;box-shadow:0 22px 70px #000b;padding:18px;box-sizing:border-box"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><div style="font-size:18px;font-weight:800">Diagnóstico de Áudio</div><div style="font-size:11px;color:#91a2ba;margin-top:3px">Ferramentas de microfone, reprodução e conexão • build '+esc(CURRENT_VERSION)+'</div></div><button class="up-test-close" aria-label="Fechar" style="border:0;background:#273247;color:#dbe5f5;border-radius:8px;width:32px;height:32px;cursor:pointer">×</button></div><section style="margin-top:15px;padding:12px;border:1px solid #34445c;border-radius:12px;background:#121c2a"><div style="font-size:13px;font-weight:750;margin-bottom:8px">1. Teste de microfone</div><label style="display:block;font-size:11px;color:#aab6c9;margin-bottom:5px" for="up-test-device">Dispositivo de entrada</label><select class="up-test-device" id="up-test-device" style="width:100%;padding:8px;background:#202d40;color:#edf2fb;border:1px solid #3d5272;border-radius:7px;margin-bottom:9px"><option value="">Microfone padrão</option></select><div style="height:8px;background:#273247;border-radius:8px;overflow:hidden"><div class="up-test-meter-fill" style="width:0;height:100%;background:linear-gradient(90deg,#16a36b,#74e7a6);transition:width .08s linear"></div></div><div class="up-test-meter-label" style="font-size:11px;color:#aab6c9;margin:6px 0 9px">Aguardando teste</div><div style="display:flex;gap:7px"><button class="up-test-mic-start" style="flex:1;padding:8px;background:#087f5b;color:white;border:0;border-radius:7px;cursor:pointer">Testar microfone</button><button class="up-test-mic-stop" disabled style="padding:8px 12px;background:#273247;color:#dbe5f5;border:1px solid #3d5272;border-radius:7px;cursor:pointer">Parar</button></div></section><section style="margin-top:10px;padding:12px;border:1px solid #34445c;border-radius:12px;background:#121c2a"><div style="font-size:13px;font-weight:750;margin-bottom:8px">2. Teste de saída</div><div style="display:flex;align-items:center;gap:9px"><label for="up-test-tone-volume" style="font-size:11px;color:#aab6c9">Volume do som</label><input class="up-test-tone-volume" id="up-test-tone-volume" type="range" min="0.02" max="0.3" step="0.01" value="0.12" style="flex:1;accent-color:#12b981"><span class="up-test-tone-label" style="font-size:11px">40%</span></div><div style="display:flex;gap:7px;margin-top:9px"><button class="up-test-tone-start" style="flex:1;padding:8px;background:#087f5b;color:white;border:0;border-radius:7px;cursor:pointer">Reproduzir som de teste</button><button class="up-test-tone-stop" disabled style="padding:8px 12px;background:#273247;color:#dbe5f5;border:1px solid #3d5272;border-radius:7px;cursor:pointer">Parar som</button></div><div style="font-size:10px;color:#91a2ba;margin-top:6px">O navegador pode não permitir selecionar a saída de áudio diretamente.</div></section><section style="margin-top:10px;padding:12px;border:1px solid #34445c;border-radius:12px;background:#121c2a"><div style="font-size:13px;font-weight:750;margin-bottom:8px">3. Diagnóstico da conexão</div><div style="font-size:11px;color:#aab6c9;margin-bottom:9px">Verifica Realtime, estado WebRTC/ICE e faixas de áudio sem gravar nem transmitir sua voz para o relatório.</div><div style="display:flex;gap:7px"><button class="up-test-diagnose" style="flex:1;padding:8px;background:#273247;color:#edf2fb;border:1px solid #3d5272;border-radius:7px;cursor:pointer">Executar diagnóstico</button><button class="up-test-copy" style="padding:8px 12px;background:#273247;color:#edf2fb;border:1px solid #3d5272;border-radius:7px;cursor:pointer">Copiar relatório</button></div></section><div class="up-test-status" role="status" aria-live="polite" style="margin-top:10px;padding:10px;border:1px solid #2f4058;border-radius:9px;background:#111a27;color:#a9bad0;font-size:11px">Pronto para testar. Os testes de microfone e som são locais.</div><div style="font-size:10px;color:#74869f;margin-top:10px">O teste usa recursos independentes e pode ser encerrado a qualquer momento. Ao fechar o painel, a captura e os sons de teste são encerrados.</div></div>';document.body.appendChild(o);o.querySelector('.up-test-close').onclick=closeTestPanel;o.querySelector('.up-test-mic-start').onclick=audioDiagStartMic;o.querySelector('.up-test-mic-stop').onclick=function(){audioDiagStopMic();audioDiagSetStatus('Teste de microfone encerrado.');};o.querySelector('.up-test-device').onchange=function(){if(audioDiag.stream)audioDiagStartMic();};o.querySelector('.up-test-tone-start').onclick=audioDiagStartTone;o.querySelector('.up-test-tone-stop').onclick=function(){audioDiagStopTone();audioDiagSetStatus('Som de teste encerrado.');};o.querySelector('.up-test-tone-volume').oninput=function(){var label=o.querySelector('.up-test-tone-label');if(label)label.textContent=Math.round(Number(this.value)/.3*100)+'%';if(audioDiag.toneGain)audioDiag.toneGain.gain.value=Number(this.value);};o.querySelector('.up-test-diagnose').onclick=audioDiagRun;o.querySelector('.up-test-copy').onclick=audioDiagCopyReport;o.addEventListener('click',function(e){if(e.target===o)closeTestPanel();});audioDiagLoadDevices();}
  function app(){
    api('GET','/api/members').then(function(r){window.__upstatusMembers=upFilterMembers((r.members||[]).map(function(x){return x.name;}));}).catch(function(){});
    card.innerHTML='<div class="up-head"><div class="up-head-identity"><button type="button" class="up-head-avatar up-head-avatar-btn" title="Alterar foto de perfil" aria-label="Alterar foto de perfil"><img class="up-head-avatar-img" alt=""></button><div><div class="up-title">UpStatus</div><div class="up-you">Conectado como '+esc(member)+'</div></div></div><div class="up-actions"><button class="up-chat-btn" title="Chat da equipe" aria-label="Chat da equipe"><svg class="up-quick-chat-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="up-chat-icon-bubble" d="M12 2.5C6.35 2.5 1.8 6.45 1.8 11.35c0 2.28.98 4.35 2.63 5.92-.4 1.72-1.38 3.15-2.55 4.3 3.1.14 5.68-.63 7.63-1.77.8.2 1.65.3 2.49.3 5.65 0 10.2-3.95 10.2-8.75S17.65 2.5 12 2.5Z" fill="currentColor"/><circle cx="7.7" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="12" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/><circle cx="16.3" cy="11.4" r="1.45" fill="var(--up-chat-icon-cutout,#273247)"/></svg></button><button class="up-settings-btn" title="Configurações" aria-label="Configurações">'+iconSvg('gear')+'</button><div class="up-settings-menu hidden"><button type="button" class="up-settings-theme"></button><button type="button" class="up-settings-history hidden">'+iconSvg('clock')+'<span>Histórico de alterações</span></button><button type="button" class="up-settings-agenda">'+iconSvg('calendar')+'<span>Agenda da equipe</span></button>'+'<button type="button" class="up-settings-health">'+iconSvg('pulse')+'<span>Saúde do sistema</span></button>'+'<button type="button" class="up-settings-test">'+iconSvg('audio-lines')+'<span>Diagnóstico de Áudio</span></button>'+'</div><button class="up-logout">Sair</button></div></div><div class="up-statuses"><button class="up-status online">'+iconSvg('online')+' Online</button><button class="up-status busy">'+iconSvg('busy')+' Ocupado</button><button class="up-status away">'+iconSvg('away')+' Ausente</button></div><div class="up-reasons hidden"><label class="up-label">Motivo de ocupado</label><div class="up-reason-picker"><button type="button" class="up-reason-trigger"><span class="up-reason-trigger-icon">'+iconSvg('edit')+'</span><span class="up-reason-trigger-text">Selecione um motivo</span></button><div class="up-reason-menu hidden">'+reasons.map(function(x){return '<button type="button" class="up-reason-option" data-value="'+esc(x.value)+'">'+iconSvg(x.icon)+'<span class="up-reason-text">'+esc(x.label)+'</span></button>'}).join('')+'</div></div><select class="up-select hidden"></select><input class="up-input hidden" placeholder="Escreva o motivo"><button class="up-confirm hidden">Confirmar ocupado</button></div><div class="up-notice">'+iconSvg('pulse')+'<span>Sincronização com o Sale Smartly ativa.</span><span class="up-notice-ok">✓</span></div><div class="up-message"></div><section class="up-voice-room is-empty" aria-label="Chat de Voz"><div class="up-voice-head"><div class="up-voice-title">'+iconSvg('sound')+' Chat de Voz</div><div class="up-voice-state">Disponivel</div></div><div class="up-voice-participants"><span class="up-voice-empty"><b>Ninguem na chamada agora</b><small>Entre e chame a equipe para conversar.</small></span></div><div class="up-voice-actions"><button type="button" class="up-voice-join">Entrar no Chat</button><button type="button" class="up-voice-mute hidden" aria-label="Mutar microfone"></button><button type="button" class="up-voice-speakers hidden" aria-label="Silenciar áudio recebido" title="Silenciar áudio recebido"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></button><button type="button" class="up-voice-device-settings hidden" title="Configurações de áudio" aria-label="Configurações de áudio">'+iconSvg('gear')+'</button><button type="button" class="up-screen-share-toggle hidden" aria-label="Compartilhar tela" title="Compartilhar tela"><svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"></rect><path d="M8 21h8M12 17v4M9 9h6M12 7v4"></path></svg></button><button type="button" class="up-voice-leave hidden" aria-label="Sair da sala">'+iconSvg('phone-off')+'</button></div><div class="up-voice-message" role="status" aria-live="polite"></div><div class="up-screen-share-panel" aria-hidden="true"><div class="up-screen-share-toolbar"><div class="up-screen-share-heading">Compartilhamento de tela</div></div><div class="up-screen-share-status">Compartilhamento de tela e janela</div><div class="up-screen-share-message" role="status" aria-live="polite"></div><div class="up-screen-share-grid"></div></div></section><div class="up-team-title-row"><div class="up-team-title">Equipe</div><span class="up-team-count"></span></div><div class="up-team">Carregando…</div>';
    history.innerHTML='<div class="up-history-head"><div class="up-history-title">Histórico</div><div class="up-actions"><button class="up-export" title="Exportar histórico">'+iconSvg('download')+' TXT</button><button class="up-close">Fechar</button></div></div><div class="up-history-list">Carregando…</div>';

    var box=card.querySelector('.up-reasons'),select=box.querySelector('select'),custom=box.querySelector('input'),confirm=box.querySelector('button.up-confirm'),trigger=box.querySelector('.up-reason-trigger'),menu=box.querySelector('.up-reason-menu');
    var historyBtn=card.querySelector('.up-settings-history');
    var settingsBtn=card.querySelector('.up-settings-btn'),settingsMenu=card.querySelector('.up-settings-menu');
    var headAvatar=card.querySelector('.up-head-avatar-img');var headAvatarBtn=card.querySelector('.up-head-avatar-btn');if(headAvatar)hydrateAvatar(headAvatar,member);if(headAvatarBtn){headAvatarBtn.onclick=function(e){e.stopPropagation();openProfileModal();};}
    if(role==='implementation_admin'){
      historyBtn.classList.remove('hidden');
      historyBtn.onclick=function(e){e.stopPropagation();openHistory()};
    }

    card.querySelector('.online').onclick=function(){save('online','')};
    card.querySelector('.away').onclick=function(){save('away','Ausente')};
    card.querySelector('.busy').onclick=function(){box.classList.remove('hidden');menu.classList.remove('hidden');message('Escolha o motivo de ocupado.',true)};
    trigger.onclick=function(){menu.classList.toggle('hidden')};
    box.querySelectorAll('.up-reason-option').forEach(function(opt){opt.onclick=function(){var value=opt.getAttribute('data-value');var r=reasons.find(function(x){return x.value===value});trigger.innerHTML=iconSvg(r?r.icon:'edit')+'<span class="up-reason-trigger-text">'+esc(r?r.label:value)+'</span>';menu.classList.add('hidden');custom.classList.toggle('hidden',value!=='Outro');confirm.classList.toggle('hidden',value!=='Outro');if(value&&value!=='Outro')save('busy',value);else if(value==='Outro')custom.focus();}});
    confirm.onclick=function(){save('busy',custom.value)};
    card.querySelector('.up-voice-room').onclick=function(e){if(!voiceRoom.active&&!voiceRoom.joining&&!e.target.closest('.up-voice-actions'))voiceRoomJoin();};card.querySelector('.up-voice-room').onkeydown=function(e){if((e.key==='Enter'||e.key===' ')&&!voiceRoom.active){e.preventDefault();voiceRoomJoin();}};card.querySelector('.up-voice-join').onclick=voiceRoomJoin;
    card.querySelector('.up-voice-mute').onclick=voiceRoomMute;
    card.querySelector('.up-voice-speakers').onclick=voiceRoomToggleSpeakers;
    var audioSettingsButton=card.querySelector('.up-voice-device-settings');if(audioSettingsButton)audioSettingsButton.onclick=function(e){e.preventDefault();e.stopPropagation();voiceDeviceSettingsTogglePanel();};
    card.querySelector('.up-voice-leave').onclick=function(e){e.preventDefault();e.stopPropagation();this.disabled=true;voiceRoomLeave();this.disabled=false;};
    card.querySelector('.up-screen-share-toggle').onclick=function(e){e.preventDefault();e.stopPropagation();if(screenShare.active)screenShareStop(true);else screenShareStart();};
    voiceRoomRender();
    document.addEventListener('click',function(e){if(box&&!box.contains(e.target))menu.classList.add('hidden')});
    card.querySelector('.up-logout').onclick=function(){voiceRoomLeave();broadcastChatPresence(false);stopRealtime();stopAgendaScheduler();stopUpStatusPresenceGuard();saleStatusCode='';currentStatus='offline';currentStatusReason='';saleMirrorBootstrapDone=false;agendaData=null;agendaFailures={};agendaFailureLoadedAt=0;agendaRetryDelayMs=0;agendaViewWasOpen=false;agenda.classList.add('hidden');token='';member='';role='implementation_user';canManageAllRepositories=false;GM_setValue(key+'token','');GM_setValue(key+'member','');GM_setValue(key+'role','');history.classList.add('hidden');health.classList.add('hidden');img.src=profileFallback();login()};
    history.querySelector('.up-close').onclick=function(){history.classList.add('hidden')};
    history.querySelector('.up-export').onclick=function(){exportHistoryTxt()};
    if(settingsBtn)settingsBtn.onclick=function(e){e.stopPropagation();settingsMenu.classList.toggle('hidden');};
    if(settingsMenu){settingsMenu.onclick=function(e){e.stopPropagation();};var settingsHistory=settingsMenu.querySelector('.up-settings-history');if(settingsHistory)settingsHistory.onclick=function(){settingsMenu.classList.add('hidden');openHistory();};var settingsAgenda=settingsMenu.querySelector('.up-settings-agenda');if(settingsAgenda)settingsAgenda.onclick=function(){settingsMenu.classList.add('hidden');openAgenda();};var settingsHealth=settingsMenu.querySelector('.up-settings-health');if(settingsHealth)settingsHealth.onclick=function(){settingsMenu.classList.add('hidden');openHealth();};var settingsTest=settingsMenu.querySelector('.up-settings-test');if(settingsTest)settingsTest.onclick=function(){settingsMenu.classList.add('hidden');openTestPanel();};settingsMenu.querySelector('.up-settings-theme').onclick=function(){toggleTheme();};document.addEventListener('click',function(e){if(!settingsMenu.contains(e.target)&&e.target!==settingsBtn)settingsMenu.classList.add('hidden');});}
    card.querySelector('.up-chat-btn').onclick=function(e){e.stopPropagation();openChat()};
    quickChatBubble.onclick=function(e){e.stopPropagation();if(!chat.classList.contains('hidden'))closeChat(false);else openChat();};
    updateNotificationPermissionUI();
    applyTheme();
    card.insertAdjacentHTML('beforeend','<div class="up-update up-update-compact"><div class="up-update-version">'+iconSvg('update')+'<div><b>Versão v'+CURRENT_VERSION+'</b><a href="#" class="up-patch-link">O que há de novo?</a><span class="up-update-status"></span></div></div><div class="up-update-actions"><button type="button" class="up-update-check">Verificar atualização</button><button type="button" class="up-update-now">Atualizar</button></div></div>');
    card.querySelector('.up-update-check').onclick=checkUpdate;
    card.querySelector('.up-patch-link').onclick=function(e){e.preventDefault();openPatchNotes();};
    checkUpdate();
  }


  var remotePending={};
  function closeRemoteControl(){closePopupAnimated(remoteOverlay,function(){remoteOverlay.classList.add('hidden');remoteOverlay.classList.remove('up-popup-closing');remoteOverlay.onclick=null;remoteOverlay.innerHTML='';});}
  function openRemoteControl(target){
    if(role!=='implementation_admin'||!target||target===member)return;
    var dStatus=card.querySelector('.up-member-power[data-target="'+CSS.escape(target)+'"]');
    if(dStatus)dStatus.disabled=true;
    var current=(window.__upstatusTeam||{})[target]||{};
    if(current.connected===false){message('Usuário inativo: computador desligado ou Sale Smartly fechado.',true);return;}
    var selected=current.status==='busy'?'busy':current.status==='away'?'away':'online';
    var selectedReason=current.reason||'';
    remoteOverlay.innerHTML='<div class="up-remote-dialog"><div class="up-remote-title">Controlar fila de '+esc(target)+'</div><div class="up-remote-sub">A alteração será executada pela sessão do próprio usuário.</div><div class="up-remote-statuses"><button type="button" class="up-remote-status '+(selected==='online'?'active':'')+'" data-status="online">Online</button><button type="button" class="up-remote-status '+(selected==='busy'?'active':'')+'" data-status="busy">Ocupado</button><button type="button" class="up-remote-status '+(selected==='away'?'active':'')+'" data-status="away">Ausente</button></div><div class="up-remote-reason '+(selected==='busy'?'':'hidden')+'"><div class="up-label">Motivo de ocupado</div><div class="up-remote-reason-menu">'+reasons.map(function(r){return '<button type="button" class="up-remote-reason-option '+(selectedReason===r.value?'active':'')+'" data-reason="'+esc(r.value)+'">'+iconSvg(r.icon)+'<span class="up-reason-text">'+esc(r.label)+'</span></button>';}).join('')+'</div></div><div class="up-remote-message"></div><div class="up-remote-actions"><button type="button" class="up-remote-cancel">Cancelar</button><button type="button" class="up-remote-confirm">Aplicar</button></div></div>';
    remoteOverlay.classList.remove('hidden');
    remoteOverlay.onclick=function(e){if(e.target===remoteOverlay)closeRemoteControl();};
    var dialog=remoteOverlay.querySelector('.up-remote-dialog'), reasonBox=remoteOverlay.querySelector('.up-remote-reason'), msg=remoteOverlay.querySelector('.up-remote-message');
    dialog.querySelectorAll('.up-remote-status').forEach(function(btn){btn.onclick=function(){selected=btn.getAttribute('data-status');dialog.querySelectorAll('.up-remote-status').forEach(function(x){x.classList.toggle('active',x===btn)});reasonBox.classList.toggle('hidden',selected!=='busy');if(selected!=='busy')selectedReason='';};});
    dialog.querySelectorAll('.up-remote-reason-option').forEach(function(btn){btn.onclick=function(){selectedReason=btn.getAttribute('data-reason')||'';dialog.querySelectorAll('.up-remote-reason-option').forEach(function(x){x.classList.toggle('active',x===btn)});};});
    dialog.querySelector('.up-remote-cancel').onclick=closeRemoteControl;
    dialog.querySelector('.up-remote-confirm').onclick=function(){
      if(selected==='busy'&&!selectedReason){msg.textContent='Escolha o motivo de ocupado.';return;}
      var confirm=dialog.querySelector('.up-remote-confirm');confirm.disabled=true;msg.textContent='Enviando comando…';
      api('POST','/api/remote-status',{target:target,status:selected,reason:selected==='busy'?selectedReason:selected==='away'?'Ausente':''}).then(function(r){
        if(!r.commandId)throw new Error('O servidor não confirmou o comando.');
        msg.textContent='Aguardando '+target+' executar…';
        if(r.command)sendRealtimeEvent('remote_command',{command:r.command});
        waitRemoteResult(r.commandId,target,msg,confirm);
      }).catch(function(e){msg.textContent=e.message||'Não foi possível enviar o comando.';confirm.disabled=false;});
    };
    if(dStatus)dStatus.disabled=false;
  }
  function applyRemoteResult(commandId,target,msg,confirm,result){
    if(result&&result.ok){
      msg.style.color='#9ce5b8';msg.textContent='Fila de '+target+' atualizada com sucesso.';
      delete remoteResultCache[commandId];
      setTimeout(function(){closeRemoteControl();refresh();},700);
    }else{
      msg.style.color='#ff9aaa';msg.textContent='Falha: '+((result&&result.error)||'não foi possível alterar a fila.');
      if(confirm)confirm.disabled=false;
      delete remoteResultCache[commandId];
    }
  }
  function waitRemoteResult(commandId,target,msg,confirm,started){
    var t=started||Date.now(),id=String(commandId);
    var cached=remoteResultCache[id];
    if(cached){applyRemoteResult(id,target,msg,confirm,cached);return;}
    var settled=false;
    function finish(result){
      if(settled)return;
      settled=true;
      if(remoteResultWaiters[id]===finish)delete remoteResultWaiters[id];
      applyRemoteResult(id,target,msg,confirm,result);
    }
    remoteResultWaiters[id]=finish;
    function poll(){
      if(settled)return;
      api('GET','/api/remote-status/result?id='+encodeURIComponent(id)).then(function(d){
        if(d&&d.ready&&d.result){finish(d.result);return;}
        if(Date.now()-t>=180000){
          if(remoteResultWaiters[id]===finish)delete remoteResultWaiters[id];
          settled=true;
          msg.style.color='#ff9aaa';msg.textContent='Tempo esgotado. '+target+' não confirmou a alteração.';if(confirm)confirm.disabled=false;
          return;
        }
        setTimeout(poll,2500);
      }).catch(function(){
        if(Date.now()-t>=180000){
          if(remoteResultWaiters[id]===finish)delete remoteResultWaiters[id];
          settled=true;
          msg.style.color='#ff9aaa';msg.textContent='Tempo esgotado. Não foi possível confirmar a alteração.';if(confirm)confirm.disabled=false;
          return;
        }
        setTimeout(poll,2500);
      });
    }
    poll();
  }
  function executeRemoteCommand(c){
    if(!c||!c.id||c.target!==member||remotePending[c.id])return;
    remotePending[c.id]=true;
    (async function(){
      var ok=false,error='',visualUpdated=false;
      try{
        var syncResult=await syncSaleSmartly(c.status);
        visualUpdated=!!(syncResult&&syncResult.visualUpdated);
        await api('POST','/api/status',{status:c.status,reason:c.reason||'',actor:c.sender||'',target:member,source:'manual',confirmedBySaleSmartly:true});
        currentStatus=c.status;currentStatusReason=c.reason||'';saleStatusCode=saleStatusToCode(c.status);
        sendRealtimeEvent('user_status',{name:member,status:c.status});
        ok=true;
      }catch(e){error=e.message||'Falha ao sincronizar o Sale Smartly.';}
      var resultPayload={commandId:c.id,sender:c.sender||'',target:member,status:c.status,reason:c.reason||'',ok:ok,error:error,visualUpdated:visualUpdated,createdAt:new Date().toISOString()};
      try{await api('POST','/api/remote-status/result',{commandId:c.id,ok:ok,error:error});}catch(_){ }
      sendRealtimeEvent('remote_result',{result:resultPayload});
      delete remotePending[c.id];
      if(!ok)message('Comando remoto de '+c.sender+' falhou: '+error,true);
      else{refresh();if(!visualUpdated)message('Status alterado no servidor, mas a interface do Sale Smartly não confirmou a atualização visual.',true);}
    })();
  }

  function pollRemoteStatus(){
    if(!token||remotePolling)return;
    remotePolling=true;
    api('GET','/api/remote-status').then(function(d){
      if(!d.pending||!d.command)return;
      executeRemoteCommand(d.command);
    }).catch(function(){}).finally(function(){remotePolling=false});
  }
  function refresh(){
    if(!token||!member||refreshing)return;
    refreshing=true;
    api('GET','/api/status').then(function(d){
      var team=card.querySelector('.up-team');if(!team)return;
      var allowedTeamNames=UP_ALLOWED_MEMBERS.slice();
      var sourceMembers=d.members||{},filteredMembers={};
      Object.keys(sourceMembers).forEach(function(n){if(allowedTeamNames.some(function(allowed){return String(allowed).toLowerCase()===String(n).toLowerCase();}))filteredMembers[n]=sourceMembers[n];});
      window.__upstatusTeam=filteredMembers;
      updateChatHeaderPresence();
      var memberNames=Object.keys(filteredMembers);memberNames.sort(function(a,b){if(a===member)return 1;if(b===member)return -1;return a.localeCompare(b,'pt-BR');});
      var teamCount=card.querySelector('.up-team-count');if(teamCount)teamCount.textContent=memberNames.length+' '+(memberNames.length===1?'membro':'membros');
      team.innerHTML=memberNames.map(function(k){
        var m=d.members[k],presence=profilePresenceState(m.name,m);
        if(m.name===member){currentStatus=m.status;currentStatusReason=m.reason||'';if(!saleStatusCode)saleStatusCode=saleStatusToCode(m.status)||'';}
        var controls='';
        var callSummary='';
        var betaUnlinked=m.name!==member&&!m.seenAt&&!m.version;
        var visibleVersion=m.name===member?CURRENT_VERSION:m.version;
        var version=visibleVersion?'<span class="up-member-version">v'+esc(visibleVersion)+'</span>':'<span class="up-member-version">v?</span>';
        var agendaFailure=agendaFailures[m.name],failureBadge='';
        if(agendaFailure){
          var failureStatus=agendaFailure.status==='online'?'Online':agendaFailure.status==='busy'?'Ocupado':agendaFailure.status==='away'?'Ausente':'status da fila';
          var failureWhen=agendaFailure.at?fmtTime(agendaFailure.at):'horário não identificado';
          var failureTitle='Falha na mudança automática para '+failureStatus+(agendaFailure.reason?' ('+agendaFailure.reason+')':'')+' às '+failureWhen+': '+String(agendaFailure.error||'Não foi possível confirmar a alteração no Sale Smartly.')+'. O UpStatus tentará novamente enquanto a sessão correta do Sale Smartly estiver aberta e conectada.';
          failureBadge='<span class="up-member-agenda-failure" role="img" aria-label="Falha na automação da agenda" title="'+esc(failureTitle)+'">!</span>';
        }
        var sub=[];
        if(betaUnlinked)sub.push('Ainda não entrou nesta beta');
        else{if(m.reason)sub.push(reasonIcon(m.reason)+' '+esc(reasonLabel(m.reason)));if(m.updatedAt)sub.push('Desde '+fmtTime(m.updatedAt));}
        var presenceTitle=presence==='chat'?'No bate-papo':presence==='active'?'UpStatus Ativo':betaUnlinked?'Ainda não conectado ao ambiente desta beta':'Offline';
        var teamStatusLabel=betaUnlinked?'Fora da beta':labels[m.status];
        var teamStatusTitle=betaUnlinked?'Este colega ainda usa a instalação oficial. Para compartilhar presença e versão nesta beta, precisa instalar a 3.5.5-beta.2 e configurar seu acesso de teste.':"Status da fila do Sale Smartly";
        return '<div class="up-member"><div class="up-member-main"><span class="up-member-avatar-wrap"><img class="up-member-avatar presence-'+presence+'" data-member-avatar="'+esc(m.name)+'" data-presence-name="'+esc(m.name)+'" title="'+presenceTitle+'" alt=""></span><div class="up-member-info"><div class="up-member-top"><b>'+esc(m.name)+'</b>'+version+failureBadge+'</div><div class="up-member-sub">'+(sub.length?sub.join(' <span class="up-member-separator">•</span> '):'Sem atualização registrada')+'</div></div></div><div class="up-member-actions">'+(role==='implementation_admin'&&m.name!==member&&!betaUnlinked?'<button type="button" class="up-badge b-'+m.status+' up-member-status-button" data-target="'+esc(m.name)+'" title="Alterar status de '+esc(m.name)+'">'+labels[m.status]+'</button>':'<span class="up-badge b-'+m.status+'" title="'+esc(teamStatusTitle)+'">'+esc(teamStatusLabel)+'</span>')+'</div></div>';
      }).join('');
      team.querySelectorAll('.up-member-avatar').forEach(function(a){
        hydrateAvatar(a,a.getAttribute('data-member-avatar')||'');
        var name=a.getAttribute('data-presence-name')||'';
        a.addEventListener('mouseenter',function(e){showChatProfileHover(a,name,e);});
        a.addEventListener('mousemove',positionChatProfileHover);
        a.addEventListener('mouseleave',hideChatProfileHover);
      });
      team.querySelectorAll('.up-member-status-button').forEach(function(btn){btn.onclick=function(e){e.preventDefault();e.stopPropagation();var target=btn.getAttribute('data-target'),wrap=btn.parentNode,old=wrap.querySelector('.up-team-status-menu');if(old){old.remove();return;}team.querySelectorAll('.up-team-status-menu').forEach(function(x){x.remove();});var current=(window.__upstatusTeam||{})[target]||{},menu=document.createElement('div');menu.className='up-team-status-menu';menu.innerHTML='<button type="button" data-status="online">Online</button><button type="button" data-status="busy">Ocupado</button><button type="button" data-status="away">Ausente</button>';wrap.style.position='relative';wrap.appendChild(menu);var outsideClose=function(ev){if(!menu.isConnected){document.removeEventListener('click',outsideClose,true);return;}if(menu.contains(ev.target)||(ev.target&&ev.target.closest&&ev.target.closest('.up-member-status-button')))return;menu.remove();document.removeEventListener('click',outsideClose,true);};document.addEventListener('click',outsideClose,true);menu.querySelectorAll('[data-status]').forEach(function(opt){opt.classList.toggle('active',opt.getAttribute('data-status')===current.status);opt.onclick=function(ev){ev.preventDefault();ev.stopPropagation();var status=opt.getAttribute('data-status');if(status==='busy'){menu.innerHTML='<div class="up-team-reason"><div class="up-team-reason-title">Motivo de ocupado</div>'+reasons.map(function(r){return '<button type="button" data-reason="'+esc(r.value)+'">'+iconSvg(r.icon)+'<span>'+esc(r.label)+'</span></button>';}).join('')+'</div>';menu.querySelectorAll('[data-reason]').forEach(function(rb){rb.onclick=function(re){re.preventDefault();re.stopPropagation();sendRemoteStatus(target,'busy',rb.getAttribute('data-reason'),menu);};});return;}sendRemoteStatus(target,status,status==='away'?'Ausente':'',menu);};});};});
      function sendRemoteStatus(target,status,reason,menu){if(role!=='implementation_admin'||!target||target===member)return;if(status==='busy'&&!reason){return;}menu.innerHTML='<span class="up-team-status-wait">Enviando…</span>';api('POST','/api/remote-status',{target:target,status:status,reason:status==='busy'?reason:status==='away'?'Ausente':''}).then(function(r){if(!r.commandId)throw new Error('O servidor não confirmou o comando.');menu.innerHTML='<span class="up-team-status-wait">Aguardando confirmação…</span>';if(r.command)sendRealtimeEvent('remote_command',{command:r.command});waitRemoteResult(r.commandId,target,menu,menu.querySelector('button'));}).catch(function(err){menu.innerHTML='<span class="up-team-status-wait">'+esc(err.message||'Falha ao alterar status')+'</span>';});}
      setBubbleStatus(currentStatus);
      upStatusSaleLibraryWarmCache(false);
    }).catch(function(e){message(e.message,true)}).finally(function(){refreshing=false});
    loadChat();
  }

  function openHistory(){
    if(role!=='implementation_admin')return;
    agenda.classList.add('hidden');agendaViewWasOpen=false;
    health.classList.add('hidden');
    history.classList.remove('hidden');
    history.querySelector('.up-history-list').textContent='Carregando…';
    api('GET','/api/history?limit=200').then(function(d){
      historyCache=d.history||[];
      if(!historyCache.length){
        history.querySelector('.up-history-list').innerHTML='<div class="up-history-empty">Nenhuma movimentação registrada ainda.</div>';
        return;
      }
      var lastDay='';
      history.querySelector('.up-history-list').innerHTML=historyCache.map(function(item){
        var day=fmtDay(item.createdAt),header='';
        if(day!==lastDay){header='<div class="up-history-day">'+day+'</div>';lastDay=day}
        var who=(item.actor&&item.target&&item.actor!==item.target)?'<b>'+esc(item.actor)+'</b><span>→</span><b>'+esc(item.target)+'</b>':'<b>'+esc(item.user||item.target||item.actor||'')+'</b>';return header+'<div class="up-history-item"><div class="up-history-meta"><span>'+fmtTime(item.createdAt)+'</span>'+who+'<span class="up-history-status '+(item.status==='online'?'online':item.status==='busy'?'busy':'away')+'"><i class="up-history-status-dot"></i>'+labels[item.status]+'</span></div>'+
          (item.reason?'<div class="up-history-reason">'+reasonIcon(item.reason)+' '+esc(reasonLabel(item.reason))+'</div>':'')+'</div>';
      }).join('');
    }).catch(function(e){historyCache=[];history.querySelector('.up-history-list').textContent=e.message});
  }

  function exportHistoryTxt(){
    if(role!=='implementation_admin'||!historyCache.length){
      message('Abra o histórico e carregue as movimentações antes de exportar.',true);
      return;
    }
    var lines=['UPSTATUS - HISTÓRICO DE MOVIMENTAÇÕES','Exportado em: '+new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'medium'}).format(new Date()),''];
    var lastDay='';
    historyCache.forEach(function(item){
      var day=fmtDay(item.createdAt);
      if(day!==lastDay){lines.push('=== '+day+' ===');lastDay=day}
      var actor=item.actor||item.user||'';var target=item.target||item.user||'';var line=fmtTime(item.createdAt)+' | '+(actor!==target?actor+' -> '+target:target)+' | '+labels[item.status];
      if(item.reason)line+=' | Motivo: '+reasonLabel(item.reason);
      lines.push(line);
    });
    var blob=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/plain;charset=utf-8'});
    var url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;
    a.download='UpStatus-Historico-'+new Date().toISOString().slice(0,10)+'.txt';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url)},1000);
  }

  function isTransientSaleStatusError(err){
    var t=String(err&&err.message||err||'').toLowerCase();
    return t.indexOf('switching status')>=0 || t.indexOf('please try later')>=0 || t.indexOf('è¯·ç¨ååè¯')>=0 || t.indexOf('æ­£å¨åæ¢ç¶æ')>=0 || t.indexOf('ç¨æ·æ­£å¨åæ¢ç¶æ')>=0;
  }

  function syncSaleSmartlyOnce(status,timeoutMs){
    var map={online:'1',busy:'2',away:'0'};
    return new Promise(function(resolve,reject){
      var settled=false;
      function done(e){
        if(settled)return;
        settled=true;
        document.removeEventListener('UPSTATUS_RESULT',done);
        clearTimeout(timer);
        var d=e.detail||{};
        if(d.ok)resolve({visualUpdated:!!d.visualUpdated,visualFields:Number(d.visualFields)||0});else reject(new Error(d.error||'Não foi possível sincronizar o Sale Smartly.'));
      }
      document.addEventListener('UPSTATUS_RESULT',done);
      document.dispatchEvent(new CustomEvent('UPSTATUS_SET',{detail:{status:map[status],member:member}}));
      var timer=setTimeout(function(){
        if(settled)return;
        settled=true;
        document.removeEventListener('UPSTATUS_RESULT',done);
        reject(new Error('Tempo esgotado ao sincronizar com o Sale Smartly.'));
      },timeoutMs||7000);
    });
  }

  async function syncSaleSmartly(status){
    var lastError=null;
    var delays=[0,700,1400,2200];
    for(var attempt=0;attempt<delays.length;attempt++){
      if(delays[attempt])await new Promise(function(resolve){setTimeout(resolve,delays[attempt])});
      try{
        var result=await syncSaleSmartlyOnce(status,7000);
        return result;
      }catch(e){
        lastError=e;
        if(!isTransientSaleStatusError(e) || attempt===delays.length-1)throw e;
      }
    }
    throw lastError||new Error('Não foi possível sincronizar o Sale Smartly.');
  }

  async function save(status,why){
    try{
      if(status==='busy'&&!why.trim())throw new Error('Escreva o motivo.');
      message('Sincronizando com Sale Smartly…');
      var syncResult=await syncSaleSmartly(status);
      await api('POST','/api/status',{status:status,reason:why,source:'manual',confirmedBySaleSmartly:true});
      currentStatus=status;currentStatusReason=why||'';saleStatusCode=saleStatusToCode(status);
      sendRealtimeEvent('user_status',{name:member,status:status});
      message(syncResult&&syncResult.visualUpdated?'Status atualizado no Sale Smartly, sem recarregar a página.':'Status alterado no servidor; a interface do Sale Smartly não confirmou a atualização visual.',!(syncResult&&syncResult.visualUpdated));
      card.querySelector('.up-reasons').classList.add('hidden');
      refresh();
    }catch(e){message(e.message,true);refresh();}
  }

  function agendaSaoPauloParts(date){
    var parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date||new Date());
    var get=function(type){var item=parts.find(function(x){return x.type===type;});return item?item.value:'';};
    return {date:get('year')+'-'+get('month')+'-'+get('day'),weekday:get('weekday'),hour:Number(get('hour')),minute:Number(get('minute')),second:Number(get('second'))};
  }
  function setAgendaFailure(name,failure,broadcast){
    var who=String(name||'');if(!who)return;
    var before=agendaFailures[who]||null,after=failure||null;
    if(JSON.stringify(before)===JSON.stringify(after))return;
    if(after)agendaFailures[who]=after;else delete agendaFailures[who];
    if(broadcast)sendRealtimeEvent('agenda_failure',{name:who,failure:after});
    refresh();
  }
  async function loadAgendaFailures(force){
    if(!token||!member)return;
    var now=Date.now();if(!force&&now-agendaFailureLoadedAt<60000)return;
    try{
      var result=await api('GET','/api/agenda/failures');
      agendaFailures=result&&result.failures||{};agendaFailureLoadedAt=Date.now();refresh();
    }catch(e){}
  }
  function agendaNextBoundaryDelay(){
    var now=agendaSaoPauloParts(new Date()),minute=now.hour*60+now.minute+now.second/60;
    var dayIndex={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[now.weekday];
    var isWeekday=dayIndex>=1&&dayIndex<=5;
    var boundaries=[10*60,11*60,12*60,13*60,14*60,15*60,16*60,17*60,17*60+55];
    var next=isWeekday?boundaries.find(function(value){return value>minute;}):null;
    var deltaMinutes;
    if(next!==null&&next!==undefined)deltaMinutes=next-minute;
    else{
      var daysAhead=dayIndex>=1&&dayIndex<=4?1:dayIndex===5?3:dayIndex===6?2:1;
      deltaMinutes=daysAhead*1440+10*60-minute;
    }
    return Math.max(1000,Math.round(deltaMinutes*60000)+1200);
  }
  function agendaScheduleNext(){
    if(agendaTimer){clearTimeout(agendaTimer);agendaTimer=null;}
    if(!token||!member)return;
    var nextDelay=agendaRetryDelayMs>0?agendaRetryDelayMs:agendaNextBoundaryDelay();
    agendaTimer=setTimeout(async function(){
      agendaTimer=null;
      await agendaReconcile();
      if(agendaViewWasOpen)loadAgenda();
      agendaScheduleNext();
    },nextDelay);
  }
  async function agendaRunAction(action){
    if(!action||!action.status)return;
    var desiredCode=saleStatusToCode(action.status);
    if(!desiredCode)throw new Error('A agenda retornou um status inválido.');
    await syncSaleSmartly(action.status);
    saleStatusCode=desiredCode;
    await api('POST','/api/status',{status:action.status,reason:action.reason||'',source:'agenda',confirmedBySaleSmartly:true,agendaEventKey:action.eventKey||''});
    currentStatus=action.status;currentStatusReason=action.reason||'';
    agendaRetryDelayMs=0;setAgendaFailure(member,null,true);
    sendRealtimeEvent('user_status',{name:member,status:action.status});
    refresh();
  }
  async function agendaReconcile(){
    if(!token||!member)return;
    if(agendaReconcileBusy){agendaReconcileQueued=true;return;}
    var actual=saleCodeToStatus(saleStatusCode)||'offline';
    agendaReconcileBusy=true;
    try{
      var result=await api('POST','/api/agenda/reconcile',{status:actual,reason:currentStatusReason||''});
      if(result&&Object.prototype.hasOwnProperty.call(result,'failure')){
        setAgendaFailure(member,result.failure||null,!!result.failure);
        agendaRetryDelayMs=result.failure?60000:0;
        if(result.failure)agendaScheduleNext();
      }
      if(result&&result.action){
        try{await agendaRunAction(result.action);}
        catch(e){
          var failure={eventKey:result.action.eventKey||'',kind:result.action.status==='online'?'restore':result.action.status==='away'?'end':'pause',status:result.action.status,reason:result.action.reason||'',at:new Date().toISOString(),attempts:1,error:String(e&&e.message||'Falha ao executar a alteração nativa no Sale Smartly.').slice(0,220)};
          try{
            var saved=await api('POST','/api/agenda/reconcile/fail',{eventKey:failure.eventKey,kind:failure.kind,status:failure.status,reason:failure.reason,error:failure.error});
            if(saved&&saved.failure)failure=saved.failure;
          }catch(_){}
          setAgendaFailure(member,failure,true);
          agendaRetryDelayMs=60000;agendaScheduleNext();
          if(card&&!card.classList.contains('hidden'))message('Agenda: mudança não confirmada no Sale Smartly. Nova tentativa em 1 minuto: '+failure.error,true);
        }
      }
    }catch(e){
      var requestFailure={eventKey:'',kind:'agenda',status:'',reason:'',at:new Date().toISOString(),attempts:1,error:String(e&&e.message||'Não foi possível consultar a agenda.').slice(0,220)};
      setAgendaFailure(member,requestFailure,false);
      agendaRetryDelayMs=60000;agendaScheduleNext();
      if(card&&!card.classList.contains('hidden'))message('Não foi possível consultar a agenda: '+(e.message||e),true);
    }finally{
      agendaReconcileBusy=false;
      if(agendaReconcileQueued){agendaReconcileQueued=false;setTimeout(function(){agendaReconcile();},0);}
    }
  }
  function startAgendaScheduler(){
    if(agendaTimer){clearTimeout(agendaTimer);agendaTimer=null;}
    if(!token||!member)return;
    agendaReconcile();
    agendaScheduleNext();
  }
  function stopAgendaScheduler(){if(agendaTimer){clearTimeout(agendaTimer);agendaTimer=null;}}
  var upStatusLastResumeRecoveryAt=0,upStatusLastResumeReconnectAt=0,upStatusWasFrozen=false;
  function upStatusResumeBackgroundRuntime(){
    if(!token||!member)return;var now=Date.now();if(now-upStatusLastResumeRecoveryAt<1200)return;upStatusLastResumeRecoveryAt=now;
    startUpStatusPresenceGuard();tickUpStatusPresenceGuard();
    if(!realtimeActive&&(!realtimeClient||now-upStatusLastResumeReconnectAt>10000)){
      upStatusLastResumeReconnectAt=now;try{if(realtimeChannel)realtimeChannel.unsubscribe();}catch(e){}
      try{if(realtimeClient)realtimeClient.removeAllChannels();}catch(e){}
      realtimeChannel=null;realtimeClient=null;startRealtime();
    }
    pollRemoteStatus();refresh();document.dispatchEvent(new CustomEvent('UPSTATUS_WATCH_STATUS',{detail:{member:member}}));
    loadAgendaFailures(false);agendaReconcile();agendaScheduleNext();
  }
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')upStatusResumeBackgroundRuntime();});
  window.addEventListener('focus',upStatusResumeBackgroundRuntime);window.addEventListener('pageshow',upStatusResumeBackgroundRuntime);
  document.addEventListener('resume',function(){upStatusWasFrozen=false;upStatusResumeBackgroundRuntime();});
  document.addEventListener('freeze',function(){upStatusWasFrozen=true;});
  async function loadAgenda(){
    if(!token||!member)return;
    try{
      agendaData=await api('GET','/api/agenda');
      if(agendaViewWasOpen)renderAgenda();
      agendaScheduleNext();
    }catch(e){
      if(agendaViewWasOpen)renderAgendaError(e);
    }
  }
  function renderAgendaError(error){
    if(!agenda)return;
    agenda.innerHTML='<div class="up-agenda-head"><div><b>Agenda da equipe</b><small>Não foi possível carregar a programação.</small></div><button type="button" class="up-agenda-close">Fechar</button></div><div class="up-agenda-message error">'+esc(error&&error.message||'Erro ao carregar agenda.')+'</div>';
    var close=agenda.querySelector('.up-agenda-close');if(close)close.onclick=openUpStatusPanel;
  }
  function agendaMemberOptions(selected){
    var names=['Ricardo','Guilherme','Lohan'];
    return '<option value="">Não definido</option>'+names.map(function(n){return '<option value="'+n+'"'+(selected===n?' selected':'')+'>'+n+'</option>';}).join('');
  }
  function renderAgenda(){
    if(!agenda||!agendaData)return;
    var a=agendaData,canEdit=!!a.canEditTeam,canEditAllLunch=!!a.canEditAllLunch;
    var dateObject=new Date(a.date+'T12:00:00Z'),weekStartDate=new Date(a.weekStart+'T12:00:00Z');
    var weekEndDate=new Date(weekStartDate.getTime());weekEndDate.setUTCDate(weekEndDate.getUTCDate()+6);
    var dateLabel=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'2-digit',month:'long',timeZone:'America/Sao_Paulo'}).format(dateObject);
    var weekDateFormat=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',timeZone:'America/Sao_Paulo'});
    var weekLabel=weekDateFormat.format(weekStartDate)+' - '+weekDateFormat.format(weekEndDate);
    var lunchRows=['Ricardo','Guilherme','Lohan'].map(function(n){
      var own=n===member,editable=own||canEditAllLunch;
      var value=String((a.lunch||{})[n]||'');
      return '<label class="up-agenda-row"><span class="up-agenda-person">'+esc(n)+(own?' <small>Você</small>':'')+'</span><select data-agenda-lunch="'+n+'" '+(editable?'':'disabled')+'><option value="">Não definido</option><option value="12"'+(value==='12'?' selected':'')+'>12h às 13h</option><option value="13"'+(value==='13'?' selected':'')+'>13h às 14h</option></select></label>';
    }).join('');
    var slots=[['10','10h às 11h'],['11','11h às 12h'],['15','15h às 16h'],['16','16h às 17h']];
    var trainingRows=slots.map(function(slot){
      var value=String((a.training||{})[slot[0]]||'');
      return '<label class="up-agenda-row"><span class="up-agenda-time">'+slot[1]+'</span><select data-agenda-training="'+slot[0]+'" '+(canEdit?'':'disabled')+'>'+agendaMemberOptions(value)+'</select></label>';
    }).join('');
    var aulaoOwner=String(a.aulaoOwner||'');
    var aulaoDescription=aulaoOwner
      ?'Responsável da semana: <b>'+esc(aulaoOwner)+'</b>. A escolha permanece salva até o fim desta semana.'
      :'Defina quem ficará responsável pelo Aulão desta semana.';
    agenda.innerHTML=
      '<div class="up-agenda-topline"><span class="up-agenda-eyebrow">UPSELLER <i></i> EQUIPE</span><span class="up-agenda-week-chip">'+iconSvg('calendar')+esc(weekLabel)+'</span></div>'+
      '<div class="up-agenda-head"><div class="up-agenda-head-main"><span class="up-agenda-title-mark">'+iconSvg('calendar')+'</span><div><b>Agenda da equipe</b><small>'+esc(dateLabel)+'</small></div></div><button type="button" class="up-agenda-close" aria-label="Fechar agenda" title="Fechar">×</button></div>'+
      '<div class="up-agenda-section up-agenda-section-lunch"><div class="up-agenda-section-head"><span class="up-agenda-section-icon">'+iconSvg('clock')+'</span><div class="up-agenda-section-title"><b>Almoço</b><small>Escolha individual para hoje</small></div><span class="up-agenda-section-tag">DIÁRIO</span></div>'+lunchRows+'</div>'+
      '<div class="up-agenda-section up-agenda-section-training"><div class="up-agenda-section-head"><span class="up-agenda-section-icon">'+iconSvg('calendar')+'</span><div class="up-agenda-section-title"><b>Treinamentos do dia</b><small>Slots vazios não alteram nenhuma fila</small></div><span class="up-agenda-section-tag">DIÁRIO</span></div>'+trainingRows+'</div>'+
      '<div class="up-agenda-section up-agenda-section-aulao"><div class="up-agenda-section-head"><span class="up-agenda-section-icon">'+iconSvg('calendar')+'</span><div class="up-agenda-section-title"><b>Aulão da semana</b><small>Segunda a sexta · 15h às 17h</small></div><span class="up-agenda-section-tag up-agenda-weekly-tag">SEMANAL</span></div><div class="up-agenda-weekly-note">'+aulaoDescription+'</div><label class="up-agenda-row"><span class="up-agenda-time">Responsável</span><select data-agenda-aulao '+(canEdit?'':'disabled')+'>'+agendaMemberOptions(aulaoOwner)+'</select></label></div>'+
      '<div class="up-agenda-permissions">'+(canEditAllLunch?'Você pode editar todos os almoços, treinamentos e o responsável pelo Aulão.':'Você pode editar seu próprio almoço, os treinamentos e o responsável pelo Aulão.')+'</div>'+
      '<div class="up-agenda-message" aria-live="polite"></div>';
    agenda.querySelector('.up-agenda-close').onclick=openUpStatusPanel;
    agenda.querySelectorAll('[data-agenda-lunch]').forEach(function(select){
      select.addEventListener('change',function(){var target=select.getAttribute('data-agenda-lunch');if(target!==member&&!canEditAllLunch)return;saveAgendaSetting({type:'lunch',member:target,time:select.value},select);});
    });
    agenda.querySelectorAll('[data-agenda-training]').forEach(function(select){
      select.addEventListener('change',function(){if(!canEdit)return;saveAgendaSetting({type:'training',slot:select.getAttribute('data-agenda-training'),owner:select.value},select);});
    });
    var aulao=agenda.querySelector('[data-agenda-aulao]');
    if(aulao)aulao.addEventListener('change',function(){if(!canEdit)return;saveAgendaSetting({type:'aulao',owner:aulao.value},aulao);});
  }

  async function saveAgendaSetting(payload,control){
    if(!token||!agendaData)return;
    if(control)control.disabled=true;
    var messageNode=agenda&&agenda.querySelector('.up-agenda-message');
    try{
      var result=await api('POST','/api/agenda',payload);
      agendaData=result.agenda||agendaData;
      sendRealtimeEvent('agenda_changed',{date:agendaData.date,weekStart:agendaData.weekStart});
      renderAgenda();
      await agendaReconcile();
      agendaScheduleNext();
      var info=agenda&&agenda.querySelector('.up-agenda-message');if(info)info.textContent='Programação salva.';
    }catch(e){
      if(messageNode){messageNode.classList.add('error');messageNode.textContent=e.message||'Não foi possível salvar a programação.';}
      if(control)control.disabled=false;
    }
  }
  function openAgenda(){
    if(!token)return;
    agendaViewWasOpen=true;
    card.classList.add('hidden');history.classList.add('hidden');chat.classList.add('hidden');health.classList.add('hidden');remoteOverlay.classList.add('hidden');
    agenda.classList.remove('hidden');
    if(agendaData)renderAgenda();else agenda.innerHTML='<div class="up-agenda-head"><b>Agenda da equipe</b><span>Carregando…</span></div>';
    loadAgenda();
  }
  function closeAgendaView(){agendaViewWasOpen=false;agenda.classList.add('hidden');}
  var drag=null;
  function closeUpStatusPanel(){
    if(!chat.classList.contains('hidden')){saveChatDraft();stopTypingHeartbeat();}
    stopHealthMonitor();agenda.classList.add('hidden');agendaViewWasOpen=false;
    card.classList.add('hidden');
    history.classList.add('hidden');
    chat.classList.add('hidden');
    health.classList.add('hidden');
    remoteOverlay.classList.add('hidden');
    broadcastChatPresence(false);
  }
  function openUpStatusPanel(){
    agenda.classList.add('hidden');agendaViewWasOpen=false;
    history.classList.add('hidden');
    chat.classList.add('hidden');
    health.classList.add('hidden');
    remoteOverlay.classList.add('hidden');
    card.classList.remove('hidden');
    refresh();
  }
  document.addEventListener('pointerdown',function(e){
    callUnlockAudio();
    if(!root.contains(e.target)){
      if(!chat.classList.contains('hidden'))saveChatDraft();
      card.classList.add('hidden');
      agenda.classList.add('hidden');agendaViewWasOpen=false;
      history.classList.add('hidden');
      chat.classList.add('hidden');
      stopHealthMonitor();
      health.classList.add('hidden');
      broadcastChatPresence(false);
    }
  },true);
  bubble.addEventListener('pointerdown',function(e){
    if(e.button!==undefined&&e.button!==0)return;
    var r=root.getBoundingClientRect();
    drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,startRight:window.innerWidth-r.right,startBottom:window.innerHeight-r.bottom,moved:false};
    bubble.setPointerCapture(e.pointerId);e.preventDefault();
  });
  bubble.addEventListener('pointermove',function(e){
    if(!drag||e.pointerId!==drag.id)return;
    var dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
    if(Math.abs(dx)>4||Math.abs(dy)>4)drag.moved=true;
    root.style.right=Math.max(0,Math.min(window.innerWidth-42,drag.startRight-dx))+'px';
    root.style.bottom=Math.max(0,Math.min(window.innerHeight-42,drag.startBottom-dy))+'px';
    e.preventDefault();
  });
  bubble.addEventListener('pointerup',function(e){
    if(!drag||e.pointerId!==drag.id)return;
    var moved=drag.moved;try{bubble.releasePointerCapture(e.pointerId)}catch(_){}
    drag=null;GM_setValue(key+'right',root.style.right);GM_setValue(key+'bottom',root.style.bottom);
    if(!moved){stopHealthMonitor();health.classList.add('hidden');if(!history.classList.contains('hidden'))history.classList.add('hidden');if(!chat.classList.contains('hidden')){chat.classList.add('hidden');broadcastChatPresence(false);}card.classList.toggle('hidden')}
  });
  bubble.addEventListener('pointercancel',function(){drag=null});

  if(token&&member){
    api('GET','/api/me').then(function(r){
      if(r.authenticated){role=r.role||role;canManageAllRepositories=r.canManageAllRepositories===true;GM_setValue(key+'role',role);app();refresh();startRealtime();startUpStatusPresenceGuard();saleStatusCode='';saleMirrorBootstrapDone=false;document.dispatchEvent(new CustomEvent('UPSTATUS_WATCH_STATUS',{detail:{member:member}}));loadAgenda();startAgendaScheduler();updateBubbleAvatar(true)}
      else login();
    }).catch(login);
  }else login();

  setInterval(refresh,10000);
  setInterval(function(){if(member){broadcastChatPresence(!chat.classList.contains('hidden'));Object.keys(chatPresence).forEach(function(name){if(chatPresence[name]&&chatPresence[name]<Date.now())delete chatPresence[name];});if(!chat.classList.contains('hidden'))updateChatHeaderPresence();}},10000);
  document.addEventListener('keydown',function(e){
    var activeLightbox=chatLightbox||document.querySelector('.up-chat-lightbox');if(e.key==='Escape'&&activeLightbox&&!activeLightbox.classList.contains('hidden')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();closeChatLightbox();return;}
    if(e.key==='Escape'){e.preventDefault();closeChat();}
    if(e.shiftKey&&(e.key==='c'||e.key==='C')){
      var t=e.target,tag=t&&t.tagName?String(t.tagName).toLowerCase():'';
      var editable=!!(t&&(t.isContentEditable||tag==='input'||tag==='textarea'||tag==='select'));
      if(!editable&&token&&member){
        e.preventDefault();
        if(chat.classList.contains('hidden'))openChat();
        else closeChat();
      }
    }
  });
  // Sale Smartly: close only the conversation view; do not touch session status or list events.
  var upStatusSaleChatClose={observer:null,button:null,closed:false,deselected:false,raf:0};
  function upStatusSaleChatPanel(){return document.querySelector('.chat-session-panel');}
  function upStatusSaleChatVisible(panel){return !!(panel&&panel.isConnected&&getComputedStyle(panel).display!=='none'&&panel.getAttribute('data-upstatus-visual-closed')!=='1');}
  function upStatusSaleRestoreVisual(){
    upStatusSaleChatClose.closed=false;
    document.querySelectorAll('.chat-session-panel[data-upstatus-visual-closed="1"]').forEach(function(panel){
      var previous=panel.__upStatusClosePreviousDisplay;
      panel.style.removeProperty('display');
      if(previous&&previous.value)panel.style.setProperty('display',previous.value,previous.priority||'');
      panel.removeAttribute('data-upstatus-visual-closed');
      try{delete panel.__upStatusClosePreviousDisplay;}catch(e){panel.__upStatusClosePreviousDisplay=null;}
    });
    upStatusSaleInstallButton();
  }
  function upStatusSaleHideVisual(panel){
    if(!panel)return;
    if(!panel.hasAttribute('data-upstatus-visual-closed')){
      panel.__upStatusClosePreviousDisplay={value:panel.style.getPropertyValue('display'),priority:panel.style.getPropertyPriority('display')};
      panel.setAttribute('data-upstatus-visual-closed','1');
    }
    panel.style.setProperty('display','none','important');
    upStatusSaleChatClose.closed=true;
    if(upStatusSaleChatClose.button){upStatusSaleChatClose.button.remove();upStatusSaleChatClose.button=null;}
  }
  function upStatusSaleEditableOrModal(target){
    var el=target&&target.nodeType===1?target:null;
    if(el&&el.closest('input,textarea,select,[contenteditable="true"],[role="textbox"],[role="dialog"],.arco-modal-wrapper,.arco-modal,.arco-drawer,.arco-trigger-popup,.up-chat-input'))return true;
    var overlays=document.querySelectorAll('[role="dialog"],.arco-modal-wrapper,.arco-modal,.arco-drawer');
    for(var i=0;i<overlays.length;i++){
      var overlay=overlays[i],style=getComputedStyle(overlay),rect=overlay.getBoundingClientRect();
      if(style.display!=='none'&&style.visibility!=='hidden'&&Number(style.opacity||1)>0&&rect.width>0&&rect.height>0)return true;
    }
    return false;
  }
  function upStatusSaleComposerRect(panel,headerRect){
    var nodes=panel.querySelectorAll('textarea,[contenteditable="true"],[role="textbox"]'),best=null,bestWidth=0;
    nodes.forEach(function(el){
      if(el.closest('#upstatus-root'))return;
      var r=el.getBoundingClientRect(),style=getComputedStyle(el);
      if(r.width<160||r.height<8||r.bottom<=headerRect.bottom||style.display==='none'||style.visibility==='hidden')return;
      if(r.width>bestWidth){best=el;bestWidth=r.width;}
    });
    return best?best.getBoundingClientRect():null;
  }
  function upStatusSaleFindEndButton(header){
    if(!header)return null;
    var buttons=Array.from(header.querySelectorAll('button,[role="button"]')).filter(function(el){
      if(el===upStatusSaleChatClose.button||el.closest('.upstatus-sale-chat-close'))return false;
      var r=el.getBoundingClientRect(),style=getComputedStyle(el);
      if(r.width<20||r.height<20||style.display==='none'||style.visibility==='hidden'||Number(style.opacity||1)===0)return false;
      return true;
    });
    buttons.sort(function(a,b){return b.getBoundingClientRect().right-a.getBoundingClientRect().right;});
    var headerRect=header.getBoundingClientRect();
    for(var i=0;i<buttons.length;i++){
      var el=buttons[i],r=el.getBoundingClientRect(),style=getComputedStyle(el);
      var bg=style.backgroundColor||'';
      var rgb=bg.match(/(\d+), *(\d+), *(\d+)/);
      var red=!!(rgb&&Number(rgb[1])>180&&Number(rgb[2])<80&&Number(rgb[3])<80);
      var label=((el.getAttribute('aria-label')||'')+' '+(el.getAttribute('title')||'')+' '+(el.innerText||'')).toLowerCase();
      if((red||/end|close|encerrar|fechar|terminar|finalizar|结束|关闭/.test(label))&&r.right>=headerRect.right-70)return el;
    }
    return null;
  }
  function upStatusSalePositionButton(){
    var panel=upStatusSaleChatPanel(),button=upStatusSaleChatClose.button;
    if(!button||!upStatusSaleChatVisible(panel))return;
    var header=panel.querySelector('.chat-session-panel__header');
    if(!header)return;
    var endButton=upStatusSaleFindEndButton(header);
    if(endButton&&endButton.parentElement){
      var nativeStyle=getComputedStyle(endButton);
      if(button.parentElement!==endButton.parentElement||button.nextElementSibling!==endButton){
        endButton.parentElement.insertBefore(button,endButton);
      }
      // Match the native end-session control's geometry and button styling.
      button.style.position='relative';
      button.style.left='auto';
      button.style.top='auto';
      button.style.width=(endButton.offsetWidth||34)+'px';
      button.style.height=(endButton.offsetHeight||34)+'px';
      button.style.minWidth=(endButton.offsetWidth||34)+'px';
      button.style.padding=nativeStyle.padding;
      button.style.border=nativeStyle.border;
      button.style.borderRadius=nativeStyle.borderRadius;
      button.style.background='#2563eb';
      button.style.color='#ffffff';
      button.style.boxShadow=nativeStyle.boxShadow;
      button.style.fontSize=nativeStyle.fontSize;
      button.style.lineHeight=nativeStyle.lineHeight;
      button.style.margin='0 8px 0 0';
      button.style.display=nativeStyle.display==='inline'?'inline-flex':nativeStyle.display;
      button.style.alignItems='center';
      button.style.justifyContent='center';
      button.style.verticalAlign='middle';
      button.style.flex=nativeStyle.flex==='0 1 auto'?'0 0 auto':nativeStyle.flex;
      button.style.alignSelf='center';
      button.style.zIndex='1';
      button.style.cursor='pointer';
      button.style.boxSizing=nativeStyle.boxSizing;
      button.style.outline='none';
      return;
    }
    // Fallback while the native end-session control is not identifiable.
    var hr=header.getBoundingClientRect(),composer=upStatusSaleComposerRect(panel,hr);
    if(button.parentElement!==root)root.appendChild(button);
    button.style.position='fixed';
    button.style.margin='0';
    button.style.flex='none';
    var left=composer?composer.right-24:hr.right-Math.max(240,hr.width*.30)-24;
    var top=hr.bottom+8;
    left=Math.max(8,Math.min(window.innerWidth-42,left));
    top=Math.max(8,Math.min(window.innerHeight-42,top));
    button.style.left=Math.round(left)+'px';button.style.top=Math.round(top)+'px';
  }
  function upStatusSaleInstallButton(){
    var panel=upStatusSaleChatPanel();
    if(upStatusSaleChatClose.deselected){if(upStatusSaleChatClose.button){upStatusSaleChatClose.button.remove();upStatusSaleChatClose.button=null;}return;}
    if(!panel||!panel.isConnected)return;
    var header=panel.querySelector('.chat-session-panel__header');
    if(!header)return;
    if(upStatusSaleChatClose.closed){upStatusSaleHideVisual(panel);return;}
    if(!upStatusSaleChatClose.button){
      var button=document.createElement('button');
      button.type='button';
      button.className='upstatus-sale-chat-close';
      button.setAttribute('aria-label','Voltar à lista de conversas');
      button.title='Voltar à lista de conversas (Esc), sem encerrar o atendimento';
      button.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      button.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;width:34px;height:34px;min-width:34px;padding:0;border:0;border-radius:4px;background:#2563eb;color:#fff;box-shadow:0 2px 7px rgba(0,0,0,.28);cursor:pointer;z-index:1;line-height:1;box-sizing:border-box;flex:0 0 34px;margin:0 6px 0 0;';
      button.addEventListener('click',function(e){
        e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
        upStatusSaleDeselectActiveChat();
      });
      upStatusSaleChatClose.button=button;
    }
    upStatusSalePositionButton();
    upStatusSaleLibraryInstallButton();
  }

  // Biblioteca de mensagens e links da conversa nativa do Sale Smartly.
  var upStatusSaleLibrary={button:null,overlay:null,themeObserver:null,view:"all",items:[],editing:null,loading:false,offset:0,hasMore:false,search:"",cacheAt:0,cacheLoaded:false,cacheWarming:false};
  function upStatusSaleLibraryEl(tag,cls,text){
    var el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;
  }
  function upStatusSaleLibrarySyncTriggerStyle(reference){
    var button=upStatusSaleLibrary.button;
    if(!button||!reference)return;
    var source=getComputedStyle(reference),rect=reference.getBoundingClientRect();
    var width=Math.max(20,Math.round(rect.width||reference.offsetWidth||34));
    var height=Math.max(20,Math.round(rect.height||reference.offsetHeight||34));
    button.style.position='relative';
    button.style.left='auto';
    button.style.top='auto';
    button.style.width=width+'px';
    button.style.height=height+'px';
    button.style.minWidth=width+'px';
    button.style.maxWidth=width+'px';
    button.style.minHeight=height+'px';
    button.style.maxHeight=height+'px';
    button.style.padding=source.padding;
    button.style.border=source.border;
    button.style.borderRadius=source.borderRadius;
    button.style.background='#2563eb';
    button.style.color=source.color||'#fff';
    button.style.boxShadow=source.boxShadow;
    button.style.fontSize=source.fontSize;
    button.style.lineHeight=source.lineHeight;
    button.style.margin=source.margin;
    button.style.display=source.display==='inline'?'inline-flex':source.display;
    button.style.alignItems=source.alignItems==='normal'?'center':source.alignItems;
    button.style.justifyContent=source.justifyContent==='normal'?'center':source.justifyContent;
    button.style.verticalAlign=source.verticalAlign;
    button.style.flex=source.flex==='0 1 auto'?'0 0 auto':source.flex;
    button.style.alignSelf=source.alignSelf;
    button.style.zIndex=source.zIndex;
    button.style.cursor='pointer';
    button.style.boxSizing=source.boxSizing;
    button.style.outline='none';
  }
  function upStatusSaleLibraryInstallButton(){
    var panel=upStatusSaleChatPanel();
    if(!panel||!panel.isConnected||upStatusSaleChatClose.deselected){
      if(upStatusSaleLibrary.button){upStatusSaleLibrary.button.remove();upStatusSaleLibrary.button=null;}
      if(upStatusSaleLibrary.overlay)upStatusSaleLibraryClose();
      return;
    }
    var header=panel.querySelector(".chat-session-panel__header");
    if(!header)return;
    if(!upStatusSaleLibrary.button){
      var button=document.createElement("button");
      button.type="button";button.className="upstatus-sale-library-trigger";
      button.title="Biblioteca de mensagens e links";button.setAttribute("aria-label",button.title);
      button.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 4.5v17M9 7h7M9 10.5h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      button.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;width:34px;height:34px;min-width:34px;padding:0;border:0;border-radius:4px;background:#2563eb;color:#fff;box-shadow:0 2px 7px rgba(0,0,0,.28);cursor:pointer;z-index:1;line-height:1;box-sizing:border-box;flex:0 0 34px;margin:0 6px 0 0;';
      button.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();upStatusSaleLibraryOpen();});
      upStatusSaleLibrary.button=button;
    }
    var reference=upStatusSaleChatClose.button&&header.contains(upStatusSaleChatClose.button)?upStatusSaleChatClose.button:upStatusSaleFindEndButton(header);
    if(!reference){
      var candidates=Array.from(header.querySelectorAll("button,[role=button]")).filter(function(el){
        return el!==upStatusSaleLibrary.button&&!el.classList.contains("upstatus-sale-chat-close")&&!el.closest("#upstatus-root")&&el.getBoundingClientRect().width>=20;
      });
      candidates.sort(function(a,b){return a.getBoundingClientRect().right-b.getBoundingClientRect().right;});
      reference=candidates[candidates.length-1]||null;
    }
    if(reference&&reference.parentElement){
      if(upStatusSaleLibrary.button.parentElement!==reference.parentElement||upStatusSaleLibrary.button.nextElementSibling!==reference){
        reference.parentElement.insertBefore(upStatusSaleLibrary.button,reference);
      }
    }else if(upStatusSaleLibrary.button.parentElement!==header)header.appendChild(upStatusSaleLibrary.button);
    upStatusSaleLibrarySyncTriggerStyle(reference||upStatusSaleChatClose.button);
  }
  function upStatusSaleLibraryClose(){
    document.removeEventListener("keydown",upStatusSaleLibraryEscape,true);
    if(upStatusSaleLibrary.themeObserver){upStatusSaleLibrary.themeObserver.disconnect();upStatusSaleLibrary.themeObserver=null;}
    if(upStatusSaleLibrary.overlay){upStatusSaleLibrary.overlay.remove();upStatusSaleLibrary.overlay=null;}
    upStatusSaleLibrary.editing=null;
  }
  function upStatusSaleLibrarySyncTheme(){
    var overlay=upStatusSaleLibrary.overlay;if(!overlay)return;
    var root=document.getElementById('upstatus-root');
    overlay.setAttribute('data-theme',root&&root.classList.contains('up-theme-light')?'light':'dark');
  }
  function upStatusSaleLibraryWatchTheme(){
    if(upStatusSaleLibrary.themeObserver){upStatusSaleLibrary.themeObserver.disconnect();upStatusSaleLibrary.themeObserver=null;}
    upStatusSaleLibrarySyncTheme();
    var root=document.getElementById('upstatus-root');
    if(root&&typeof MutationObserver!=='undefined'){
      upStatusSaleLibrary.themeObserver=new MutationObserver(upStatusSaleLibrarySyncTheme);
      upStatusSaleLibrary.themeObserver.observe(root,{attributes:true,attributeFilter:['class']});
    }
  }
  function upStatusSaleLibraryStyle(){
    if(document.getElementById("upstatus-sale-library-style"))return;
    var style=document.createElement("style");style.id="upstatus-sale-library-style";
    style.textContent="#upstatus-sale-library{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,15,28,.56);backdrop-filter:blur(3px);font-family:Segoe UI,Arial,sans-serif;color:#172033}#upstatus-sale-library *{box-sizing:border-box}#upstatus-sale-library .usl-modal{display:flex;flex-direction:column;width:min(760px,calc(100vw - 26px));height:min(760px,calc(100vh - 32px));min-height:340px;background:#fff;border:1px solid #dbe4f0;border-radius:16px;box-shadow:0 24px 70px rgba(0,0,0,.34);overflow:hidden}#upstatus-sale-library .usl-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-bottom:1px solid #e6edf5}#upstatus-sale-library .usl-title{font-size:17px;font-weight:750;color:#172033}#upstatus-sale-library .usl-subtitle{font-size:11px;color:#718096;margin-top:3px}#upstatus-sale-library button{font:inherit;cursor:pointer}#upstatus-sale-library .usl-close{width:32px;height:32px;border:0;border-radius:9px;background:#f0f4f9;color:#53647a;font-size:20px}#upstatus-sale-library .usl-tabs{display:flex;gap:6px;padding:12px 18px 0}#upstatus-sale-library .usl-tab{border:1px solid transparent;border-radius:9px;background:transparent;color:#68788d;padding:8px 13px;font-size:12px;font-weight:650}#upstatus-sale-library .usl-tab.active{background:#eaf2ff;border-color:#c9dcfb;color:#1457a6}#upstatus-sale-library .usl-toolbar{display:flex;align-items:center;gap:8px;padding:12px 18px;border-bottom:1px solid #edf1f6}#upstatus-sale-library .usl-search{flex:1;min-width:80px;height:34px;border:1px solid #d8e1ed;border-radius:9px;padding:0 10px;background:#fff;color:#1b293b;color-scheme:light;font:12px Segoe UI,Arial,sans-serif;outline:0}#upstatus-sale-library .usl-search::placeholder{color:#8291a5}#upstatus-sale-library .usl-search:focus{border-color:#8db7ee;box-shadow:0 0 0 2px rgba(23,103,200,.10)}#upstatus-sale-library .usl-action{height:34px;border:0;border-radius:9px;padding:0 11px;background:#1767c8;color:#fff;font-size:11px;font-weight:700;white-space:nowrap}#upstatus-sale-library .usl-action.alt{background:#eaf2ff;color:#1457a6;border:1px solid #d4e4fb}#upstatus-sale-library .usl-list{flex:1;overflow:auto;padding:12px 18px 18px}#upstatus-sale-library .usl-empty{padding:38px 14px;text-align:center;color:#7b899a;font-size:13px}#upstatus-sale-library .usl-card{padding:12px;border:1px solid #e3eaf2;border-radius:12px;background:#fff;margin-bottom:9px}#upstatus-sale-library .usl-cardtop{display:flex;align-items:center;gap:8px;min-width:0}#upstatus-sale-library .usl-avatar{width:27px;height:27px;flex:0 0 27px;border-radius:50%;object-fit:cover;background:#dce7f5;color:#294b73;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800}#upstatus-sale-library .usl-cardtitle{font-size:13px;font-weight:750;color:#172033;min-width:0;overflow-wrap:anywhere;flex:1}#upstatus-sale-library .usl-meta{font-size:10px;color:#7b899a;margin-top:2px}#upstatus-sale-library .usl-badge{font-size:9px;font-weight:750;border-radius:20px;padding:4px 7px;background:#eef3f9;color:#53647a;white-space:nowrap}#upstatus-sale-library .usl-badge.public{background:#e5f6ee;color:#167248}#upstatus-sale-library .usl-badge.private{background:#fff3dc;color:#94600a}#upstatus-sale-library .usl-content{white-space:pre-wrap;overflow-wrap:anywhere;max-height:125px;overflow:auto;margin:10px 0 0 35px;font-size:12px;line-height:1.45;color:#42536a}#upstatus-sale-library .usl-content a{color:#1767c8;text-decoration:underline;overflow-wrap:anywhere}#upstatus-sale-library .usl-cardactions{display:flex;justify-content:flex-end;gap:6px;margin-top:10px}#upstatus-sale-library .usl-small{height:28px;padding:0 9px;border:1px solid #dce5ef;border-radius:8px;background:#f7f9fc;color:#41536a;font-size:10px;font-weight:650}#upstatus-sale-library .usl-small.danger{color:#ac263c}#upstatus-sale-library .usl-editor{padding:14px 18px;border-bottom:1px solid #e8edf4;background:#f8fafd}#upstatus-sale-library .usl-editor[hidden]{display:none}#upstatus-sale-library .usl-editor label{display:block;margin:0 0 5px;color:#52647a;font-size:10px;font-weight:700}#upstatus-sale-library .usl-field{width:100%;border:1px solid #d5dfeb;border-radius:9px;background:#fff;color:#172033;padding:9px 10px;font:12px Segoe UI,Arial,sans-serif;margin-bottom:10px}#upstatus-sale-library textarea.usl-field{height:130px;resize:vertical;line-height:1.45}#upstatus-sale-library .usl-editorrow{display:flex;align-items:center;gap:8px;justify-content:space-between}#upstatus-sale-library .usl-editorrow select{width:150px;margin:0}#upstatus-sale-library .usl-editorbuttons{display:flex;gap:6px}#upstatus-sale-library .usl-footnote{font-size:10px;color:#8491a2;margin-top:6px}@media(max-width:560px){#upstatus-sale-library{padding:8px}#upstatus-sale-library .usl-modal{width:100%;height:calc(100vh - 16px);border-radius:12px}#upstatus-sale-library .usl-toolbar{flex-wrap:wrap}#upstatus-sale-library .usl-search{flex-basis:100%}#upstatus-sale-library .usl-tabs{padding-left:10px}#upstatus-sale-library .usl-head{padding:12px}}";
    style.textContent+='#upstatus-sale-library[data-theme="dark"]{color:#e7edf7;background:rgba(3,8,18,.72)}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-modal{background:#151f2e;border-color:#34445b;box-shadow:0 24px 75px rgba(0,0,0,.62)}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-head{border-bottom-color:#2b3b50}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-title{color:#edf3fb}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-subtitle,#upstatus-sale-library[data-theme="dark"] .usl-meta,#upstatus-sale-library[data-theme="dark"] .usl-footnote{color:#92a3ba}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-close{background:#26364b;color:#c7d4e5}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-tab{color:#a9bad0}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-tab.active{background:#203b61;border-color:#315d91;color:#d6e8ff}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-toolbar{border-bottom-color:#2b3b50}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-search,#upstatus-sale-library[data-theme="dark"] .usl-field{background:#0e1724;border-color:#3a4c64;color:#e7edf7;color-scheme:dark}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-search::placeholder,#upstatus-sale-library[data-theme="dark"] .usl-field::placeholder{color:#71839b}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-action.alt{background:#203b61;border-color:#315d91;color:#d6e8ff}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-card{background:#1a2738;border-color:#354962}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-cardtitle{color:#edf3fb}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-badge{background:#28384d;color:#c2d0e2}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-badge.public{background:#123e35;color:#8ce0bd}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-badge.private{background:#49381b;color:#f1cd83}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-content{color:#bdcbe0}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-content a,#upstatus-sale-library[data-theme="dark"] .usl-link-preview{color:#9ec7ff}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-small{background:#26364b;border-color:#405572;color:#d5e0ef}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-small.danger{color:#ff9aa7}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-editor{background:#192637;border-bottom-color:#2c3e54}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-editor label{color:#aebdd1}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-empty{color:#91a2b9}'+
      '#upstatus-sale-library .usl-link-preview{display:flex;align-items:center;gap:9px;min-width:0;margin:0;padding:8px 10px;border:1px solid #e3eaf2;border-radius:9px;background:#f7f9fc;color:#31598b;text-decoration:none;max-width:100%}'+
      '#upstatus-sale-library .usl-link-favicon{width:22px;height:22px;flex:0 0 22px;object-fit:contain;border-radius:5px}'+
      '#upstatus-sale-library .usl-link-summary{font-size:11px;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}'+
      '#upstatus-sale-library .usl-link-open{font-size:15px;color:#8295ae;flex:0 0 auto}'+
      '#upstatus-sale-library[data-theme="dark"] .usl-link-preview{background:#111d2c;border-color:#344962;color:#a9c7ef}';
    (document.head||document.documentElement).appendChild(style);
  }
  function upStatusSaleLibraryCacheKey(){
    return key+'sale_library_cache_'+String(member||'').toLowerCase();
  }
  function upStatusSaleLibraryRestoreCache(){
    if(upStatusSaleLibrary.cacheLoaded)return upStatusSaleLibrary.items.length>0;
    upStatusSaleLibrary.cacheLoaded=true;
    try{
      var raw=GM_getValue(upStatusSaleLibraryCacheKey(),'');
      var snapshot=typeof raw==='string'?JSON.parse(raw):raw;
      if(snapshot&&Array.isArray(snapshot.items)){
        upStatusSaleLibrary.items=snapshot.items.slice(0,100);
        upStatusSaleLibrary.offset=Math.max(0,Number(snapshot.offset)||upStatusSaleLibrary.items.length);
        upStatusSaleLibrary.hasMore=!!snapshot.hasMore;
        upStatusSaleLibrary.cacheAt=Math.max(0,Number(snapshot.savedAt)||0);
        return true;
      }
    }catch(e){}
    return false;
  }
  function upStatusSaleLibrarySaveCache(){
    try{
      GM_setValue(upStatusSaleLibraryCacheKey(),JSON.stringify({
        savedAt:Date.now(),
        items:upStatusSaleLibrary.items.slice(0,100),
        offset:upStatusSaleLibrary.offset,
        hasMore:upStatusSaleLibrary.hasMore
      }));
    }catch(e){}
  }
  function upStatusSaleLibraryWarmCache(force){
    if(!token||!member||upStatusSaleLibrary.cacheWarming)return;
    upStatusSaleLibraryRestoreCache();
    if(!force&&upStatusSaleLibrary.cacheLoaded&&upStatusSaleLibrary.cacheAt&&Date.now()-upStatusSaleLibrary.cacheAt<60000)return;
    upStatusSaleLibrary.cacheWarming=true;
    upStatusSaleLibrary.loading=true;
    api("GET","/api/repository?view=all&offset=0&limit=50")
      .then(function(result){
        upStatusSaleLibrary.items=result.items||[];
        upStatusSaleLibrary.offset=upStatusSaleLibrary.items.length;
        upStatusSaleLibrary.hasMore=!!result.hasMore;
        upStatusSaleLibrary.cacheAt=Date.now();
        upStatusSaleLibrary.cacheLoaded=true;
        upStatusSaleLibrarySaveCache();
        if(upStatusSaleLibrary.overlay)upStatusSaleLibraryRender();
      })
      .catch(function(){})
      .finally(function(){upStatusSaleLibrary.cacheWarming=false;upStatusSaleLibrary.loading=false;});
  }
  function upStatusSaleLibraryOpen(){
    if(!token||!member){message("Entre no UpStatus para abrir a biblioteca.",true);return;}
    if(upStatusSaleLibrary.overlay){upStatusSaleLibrary.overlay.style.display="flex";upStatusSaleLibraryWatchTheme();upStatusSaleLibraryLoad(true);loadProfiles(false).then(function(){upStatusSaleLibraryRender();}).catch(function(){});return;}
    upStatusSaleLibraryStyle();
    var overlay=upStatusSaleLibraryEl("div","");overlay.id="upstatus-sale-library";
    var modal=upStatusSaleLibraryEl("section","usl-modal");modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Biblioteca de mensagens e links");
    var head=upStatusSaleLibraryEl("div","usl-head");
    var titleWrap=upStatusSaleLibraryEl("div","");
    titleWrap.appendChild(upStatusSaleLibraryEl("div","usl-title","Repositório de textos e links"));
    titleWrap.appendChild(upStatusSaleLibraryEl("div","usl-subtitle","Mensagens prontas e links salvos pela equipe"));
    head.appendChild(titleWrap);
    var close=upStatusSaleLibraryEl("button","usl-close","×");close.type="button";close.title="Fechar";close.addEventListener("click",upStatusSaleLibraryClose);head.appendChild(close);modal.appendChild(head);
    var tabs=upStatusSaleLibraryEl("div","usl-tabs");
    [["all","Todos"],["personal","Pessoal"],["links","Links"]].forEach(function(pair){
      var tab=upStatusSaleLibraryEl("button","usl-tab",pair[1]);tab.type="button";tab.dataset.view=pair[0];
      tab.addEventListener("click",function(){upStatusSaleLibrary.view=pair[0];tabs.querySelectorAll(".usl-tab").forEach(function(x){x.classList.toggle("active",x===tab);});upStatusSaleLibraryRender();});
      tabs.appendChild(tab);
    });modal.appendChild(tabs);
    var toolbar=upStatusSaleLibraryEl("div","usl-toolbar");
    var search=upStatusSaleLibraryEl("input","usl-search");search.type="search";search.placeholder="Buscar por título, texto ou link";search.addEventListener("input",function(){upStatusSaleLibrary.search=search.value.toLowerCase();upStatusSaleLibraryRender();});
    var addText=upStatusSaleLibraryEl("button","usl-action","＋ Mensagem");addText.type="button";addText.addEventListener("click",function(){upStatusSaleLibraryEditor("text",null);});
    var addLink=upStatusSaleLibraryEl("button","usl-action alt","＋ Link");addLink.type="button";addLink.addEventListener("click",function(){upStatusSaleLibraryEditor("link",null);});
    toolbar.append(search,addText,addLink);modal.appendChild(toolbar);
    var editor=upStatusSaleLibraryEl("div","usl-editor");editor.hidden=true;editor.dataset.editor="1";
    var list=upStatusSaleLibraryEl("div","usl-list");list.dataset.list="1";
    modal.append(editor,list);overlay.appendChild(modal);
    overlay.addEventListener("click",function(e){if(e.target===overlay)upStatusSaleLibraryClose();});
    document.addEventListener("keydown",upStatusSaleLibraryEscape,true);
    document.body.appendChild(overlay);upStatusSaleLibrary.overlay=overlay;upStatusSaleLibrary.view="all";upStatusSaleLibraryWatchTheme();
    tabs.querySelector('[data-view="all"]').classList.add("active");
    upStatusSaleLibraryRestoreCache();
    upStatusSaleLibraryRender();
    upStatusSaleLibraryLoad(true);
    loadProfiles(false).then(function(){upStatusSaleLibraryRender();}).catch(function(){});
  }
  function upStatusSaleLibraryInstallShortcut(){
    if(document.documentElement.dataset.upstatusRepositoryShortcut==='1')return;
    document.documentElement.dataset.upstatusRepositoryShortcut='1';
    document.addEventListener('keydown',function(e){
      if(!e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||e.repeat||String(e.key||'').toLowerCase()!=='x')return;
      if(!token||!member||!document.hasFocus())return;
      var overlay=upStatusSaleLibrary.overlay;
      var overlayOpen=!!(overlay&&overlay.isConnected&&overlay.style.display!=='none');
      var target=e.target;
      if(!overlayOpen&&target&&target.closest&&target.closest('input,select,textarea,[contenteditable="true"],[role="textbox"]')&&!target.closest('#upstatus-chat .up-chat-input'))return;
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      if(overlayOpen)upStatusSaleLibraryClose();else upStatusSaleLibraryOpen();
    },true);
  }
  upStatusSaleLibraryInstallShortcut();
  function upStatusSaleLibraryEscape(e){if(e.key==="Escape"&&upStatusSaleLibrary.overlay){e.preventDefault();e.stopPropagation();upStatusSaleLibraryClose();document.removeEventListener("keydown",upStatusSaleLibraryEscape,true);}}
  function upStatusSaleLibraryEditor(kind,item){
    var overlay=upStatusSaleLibrary.overlay;if(!overlay)return;
    var editor=overlay.querySelector("[data-editor]");editor.replaceChildren();editor.hidden=false;
    var editing=!!item;upStatusSaleLibrary.editing=item||null;
    var titleLabel=upStatusSaleLibraryEl("label","", "Título");
    var titleInput=upStatusSaleLibraryEl("input","usl-field");titleInput.type="text";titleInput.placeholder=kind==="link"?"Ex.: Link do catálogo":"Ex.: Como configurar a integração";titleInput.value=item?item.title:"";
    editor.append(titleLabel,titleInput);
    var contentLabel=upStatusSaleLibraryEl("label","",kind==="link"?"Endereço do link":"Conteúdo da mensagem");
    var content=kind==="link"?upStatusSaleLibraryEl("input","usl-field"):upStatusSaleLibraryEl("textarea","usl-field");
    if(kind==="link"){content.type="url";content.placeholder="https://...";content.value=item?(item.url||item.content):"";}
    else{content.placeholder="Escreva ou cole aqui a mensagem pronta…";content.value=item?item.content:"";}
    editor.append(contentLabel,content);
    var row=upStatusSaleLibraryEl("div","usl-editorrow");
    var visibility=upStatusSaleLibraryEl("select","usl-field");
    var publicOption=upStatusSaleLibraryEl("option","","Público para a equipe");publicOption.value="public";
    var privateOption=upStatusSaleLibraryEl("option","","Pessoal, só eu");privateOption.value="private";
    visibility.append(publicOption,privateOption);visibility.value=item?item.visibility:"public";
    row.appendChild(visibility);
    var actions=upStatusSaleLibraryEl("div","usl-editorbuttons");
    var cancel=upStatusSaleLibraryEl("button","usl-small","Cancelar");cancel.type="button";cancel.addEventListener("click",function(){editor.hidden=true;upStatusSaleLibrary.editing=null;});
    var save=upStatusSaleLibraryEl("button","usl-action",editing?"Salvar alterações":"Salvar");save.type="button";
    save.addEventListener("click",function(){
      var payload={kind:kind,title:titleInput.value,content:content.value,visibility:visibility.value};
      if(kind==="link")payload.url=content.value;
      if(!String(payload.title||"").trim()){titleInput.focus();return;}
      if(!String(payload.content||"").trim()){content.focus();return;}
      save.disabled=true;
      var request=editing?api("PATCH","/api/repository/"+encodeURIComponent(item.id),payload):api("POST","/api/repository",payload);
      request.then(function(){editor.hidden=true;upStatusSaleLibrary.editing=null;upStatusSaleLibraryLoad(true,true);})
        .catch(function(e){message("Não foi possível salvar: "+e.message,true);})
        .finally(function(){save.disabled=false;});
    });
    actions.append(cancel,save);row.appendChild(actions);editor.appendChild(row);
    if(kind==="text")editor.appendChild(upStatusSaleLibraryEl("div","usl-footnote","O conteúdo não tem limite artificial de caracteres no formulário."));
    titleInput.focus();
  }
  function upStatusSaleLibraryRender(){
    var overlay=upStatusSaleLibrary.overlay;if(!overlay)return;
    var list=overlay.querySelector("[data-list]");list.replaceChildren();
    var items=upStatusSaleLibrary.items.filter(function(item){
      if(upStatusSaleLibrary.view==="personal"&&(item.visibility!=="private"||(!canManageAllRepositories&&item.createdBy!==member)))return false;
      if(upStatusSaleLibrary.view==="links"&&item.kind!=="link")return false;
      var q=upStatusSaleLibrary.search;if(!q)return true;
      return (item.title+" "+item.content+" "+item.url).toLowerCase().includes(q);
    });
    if(!items.length){list.appendChild(upStatusSaleLibraryEl("div","usl-empty",upStatusSaleLibrary.search?"Nenhum item corresponde à busca.":"Ainda não há itens nesta aba. Salve uma mensagem ou link para começar."));return;}
    items.forEach(function(item){
      var card=upStatusSaleLibraryEl("article","usl-card"),top=upStatusSaleLibraryEl("div","usl-cardtop");
      var avatar=upStatusSaleLibraryEl("div","usl-avatar");
      var avatarUrl=profileCache[item.createdBy];
      if(avatarUrl){var img=document.createElement("img");img.className="usl-avatar";img.alt="Criado por "+item.createdBy;img.src=avatarUrl;avatar=img;}
      else avatar.textContent=String(item.createdBy||"?").slice(0,1).toUpperCase();
      top.appendChild(avatar);
      var titleWrap=upStatusSaleLibraryEl("div","");titleWrap.style.cssText="min-width:0;flex:1";
      titleWrap.appendChild(upStatusSaleLibraryEl("div","usl-cardtitle",item.title));
      titleWrap.appendChild(upStatusSaleLibraryEl("div","usl-meta","Por "+item.createdBy+(item.source==="auto"?" · salvo automaticamente":"")));
      top.appendChild(titleWrap);
      var badge=upStatusSaleLibraryEl("span","usl-badge "+(item.visibility==="public"?"public":"private"),item.visibility==="public"?"Público":"Pessoal");top.appendChild(badge);
      if(item.kind==="link")top.appendChild(upStatusSaleLibraryEl("span","usl-badge","LINK"));
      card.appendChild(top);
      var body=upStatusSaleLibraryEl("div","usl-content");
      if(item.kind==="link"){
        var itemUrl=item.url||item.content,parsedLink=null;try{parsedLink=new URL(itemUrl);}catch(_){}
        var prettyTitle=String(item.title||'').trim();
        if(!prettyTitle||/^link enviado\s*[·-]/i.test(prettyTitle))prettyTitle=chatLinkFallbackTitle(itemUrl);
        titleWrap.querySelector('.usl-cardtitle').textContent=prettyTitle;
        var link=upStatusSaleLibraryEl("a","usl-link-preview");link.href=itemUrl;link.target="_blank";link.rel="noopener noreferrer";link.title=itemUrl;
        if(parsedLink){
          var favicon=document.createElement('img');favicon.className='usl-link-favicon';favicon.alt='';favicon.loading='lazy';favicon.referrerPolicy='no-referrer';
          favicon.src='https://www.google.com/s2/favicons?domain='+encodeURIComponent(parsedLink.hostname)+'&sz=64';
          favicon.onerror=function(){favicon.style.display='none';};
          link.appendChild(favicon);
        }
        link.appendChild(upStatusSaleLibraryEl('span','usl-link-summary',chatLinkCompactDisplay(itemUrl)));
        link.appendChild(upStatusSaleLibraryEl('span','usl-link-open','↗'));
        body.appendChild(link);
      }else body.textContent=item.content;
      card.appendChild(body);
      var actions=upStatusSaleLibraryEl("div","usl-cardactions");
      var copy=upStatusSaleLibraryEl("button","usl-small","Copiar");copy.type="button";
      copy.addEventListener("click",function(){upStatusSaleLibraryCopy(item.kind==="link"?(item.url||item.content):item.content);});
      actions.appendChild(copy);
      if(item.createdBy===member||canManageAllRepositories){
        var edit=upStatusSaleLibraryEl("button","usl-small","Editar");edit.type="button";edit.addEventListener("click",function(){upStatusSaleLibraryEditor(item.kind,item);});actions.appendChild(edit);
        var remove=upStatusSaleLibraryEl("button","usl-small danger","Excluir");remove.type="button";remove.addEventListener("click",function(){
          if(!window.confirm("Excluir este item da biblioteca?"))return;
          api("DELETE","/api/repository/"+encodeURIComponent(item.id)).then(function(){upStatusSaleLibraryLoad(true,true);}).catch(function(e){message("Não foi possível excluir: "+e.message,true);});
        });actions.appendChild(remove);
      }
      card.appendChild(actions);list.appendChild(card);
    });
    if(upStatusSaleLibrary.hasMore){
      var more=upStatusSaleLibraryEl("button","usl-small","Carregar mais");more.type="button";
      more.style.cssText="display:block;margin:10px auto 4px";
      more.addEventListener("click",function(){upStatusSaleLibraryLoad(false);});list.appendChild(more);
    }
  }
  function upStatusSaleLibraryCopy(value){
    var text=String(value||"");
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){message("Copiado para a área de transferência.");}).catch(function(){upStatusSaleLibraryCopyFallback(text);});}
    else upStatusSaleLibraryCopyFallback(text);
  }
  function upStatusSaleLibraryCopyFallback(value){
    var field=document.createElement("textarea");field.value=value;field.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(field);field.select();
    try{document.execCommand("copy");message("Copiado para a área de transferência.");}catch(e){message("Não foi possível copiar automaticamente. Selecione o conteúdo manualmente.",true);}field.remove();
  }
  function upStatusSaleLibraryLoad(reset,force){
    if(!upStatusSaleLibrary.overlay)return;
    if(upStatusSaleLibrary.loading)return;
    if(reset){
      upStatusSaleLibraryRestoreCache();
      if(upStatusSaleLibrary.items.length)upStatusSaleLibraryRender();
      if(!force&&upStatusSaleLibrary.cacheLoaded&&upStatusSaleLibrary.cacheAt&&Date.now()-upStatusSaleLibrary.cacheAt<30000)return;
    }else if(!upStatusSaleLibrary.hasMore)return;
    upStatusSaleLibrary.loading=true;
    var list=upStatusSaleLibrary.overlay.querySelector("[data-list]");
    if(list&&!upStatusSaleLibrary.items.length)list.textContent="Carregando…";
    var requestOffset=reset?0:upStatusSaleLibrary.offset;
    api("GET","/api/repository?view=all&offset="+requestOffset+"&limit=50")
      .then(function(result){
        var incoming=result.items||[];
        upStatusSaleLibrary.items=reset?incoming:upStatusSaleLibrary.items.concat(incoming);
        upStatusSaleLibrary.offset=requestOffset+incoming.length;
        upStatusSaleLibrary.hasMore=!!result.hasMore;
        upStatusSaleLibrary.cacheAt=Date.now();
        upStatusSaleLibrary.cacheLoaded=true;
        upStatusSaleLibrarySaveCache();
        upStatusSaleLibraryRender();
      }).catch(function(e){
        if(list&&!upStatusSaleLibrary.items.length)list.textContent="Não foi possível carregar a biblioteca: "+e.message;
      }).finally(function(){upStatusSaleLibrary.loading=false;});
  }
  function upStatusSaleLibraryComposerText(composer){
    if(!composer)return "";
    return String(composer.value!==undefined?composer.value:(composer.innerText||composer.textContent||"")).trim();
  }
  function upStatusSaleLibraryFindComposer(panel){
    var header=panel.querySelector(".chat-session-panel__header"),headerRect=header?header.getBoundingClientRect():panel.getBoundingClientRect();
    var candidates=Array.from(panel.querySelectorAll("textarea,[contenteditable=true],[role=textbox]")).filter(function(el){
      if(el.closest("#upstatus-root")||el.closest("#upstatus-sale-library"))return false;
      var r=el.getBoundingClientRect(),cs=getComputedStyle(el);
      return r.width>=160&&r.height>=8&&r.bottom>headerRect.bottom&&cs.display!=="none"&&cs.visibility!=="hidden";
    });
    candidates.sort(function(a,b){return b.getBoundingClientRect().width-a.getBoundingClientRect().width;});
    return candidates[0]||null;
  }
  function upStatusSaleLibraryExtractLinks(text){
    var found=[],regex=/https?:\/\/[^\s<>"'\u0000-\u001f]+/gi,match;
    while((match=regex.exec(String(text||"")))!==null){
      var raw=match[0].replace(/[),.;!?\]}]+$/g,"");
      try{var url=new URL(raw);if(["http:","https:"].includes(url.protocol)&&!url.username&&!url.password){url.hash="";if(!found.includes(url.toString()))found.push(url.toString());}}catch(e){}
    }
    return found;
  }
  function upStatusSaleRowClick(target){
    var row=target&&target.closest?target.closest('[class*="session-list"] [class*="item"],[class*="session-list"] [data-session-id],[class*="session-list"] [data-chat-user-id]'):null;
    if(!row)return false;
    var classes=String(row.className||'');
    if(/filter|tabs|search|header/i.test(classes))return false;
    return true;
  }
  function upStatusSaleCloseInit(){
    if(!document.documentElement)return;
    if(!upStatusSaleChatClose.observer){
      upStatusSaleChatClose.observer=new MutationObserver(function(){
        if(upStatusSaleChatClose.raf)return;
        upStatusSaleChatClose.raf=requestAnimationFrame(function(){
          upStatusSaleChatClose.raf=0;
          var panel=upStatusSaleChatPanel();
          if(!panel)return;
          if(upStatusSaleChatClose.closed)upStatusSaleHideVisual(panel);
          else upStatusSaleInstallButton();
        });
      });
      upStatusSaleChatClose.observer.observe(document.documentElement,{childList:true,subtree:true});
    }
    upStatusSaleInstallButton();
  }
  document.addEventListener('click',function(e){
    if(!upStatusSaleRowClick(e.target))return;
    if(upStatusSaleChatClose.closed)requestAnimationFrame(upStatusSaleRestoreVisual);
    if(upStatusSaleChatClose.deselected){
      upStatusSaleChatClose.deselected=false;
      requestAnimationFrame(upStatusSaleInstallButton);
    }
  },true);
  function upStatusSaleDeselectActiveChat(){
    if(upStatusSaleChatClose.deselected)return;
    var panel=upStatusSaleChatPanel();
    if(!upStatusSaleChatVisible(panel))return;
    if(upStatusSaleChatClose.button)upStatusSaleChatClose.button.disabled=true;
    var settled=false,timer=0;
    function finish(ev){
      if(settled)return;
      settled=true;
      document.removeEventListener('UPSTATUS_SALE_DESELECT_CHAT_RESULT',finish);
      clearTimeout(timer);
      var result=ev&&ev.detail||{};
      if(result.ok){
        upStatusSaleChatClose.deselected=true;
        upStatusSaleChatClose.closed=false;
        if(upStatusSaleChatClose.button){upStatusSaleChatClose.button.remove();upStatusSaleChatClose.button=null;}
      }else{
        if(upStatusSaleChatClose.button)upStatusSaleChatClose.button.disabled=false;
        console.warn('[UpStatus] Não foi possível deselecionar a conversa:',result.error||'erro desconhecido');
      }
    }
    document.addEventListener('UPSTATUS_SALE_DESELECT_CHAT_RESULT',finish);
    timer=setTimeout(function(){
      finish({detail:{ok:false,error:'Tempo esgotado aguardando a resposta do Sale Smartly.'}});
    },1500);
    document.dispatchEvent(new CustomEvent('UPSTATUS_SALE_DESELECT_CHAT'));
  }
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape'||e.defaultPrevented)return;
    var panel=upStatusSaleChatPanel();
    if(!upStatusSaleChatVisible(panel)||upStatusSaleEditableOrModal(e.target))return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    upStatusSaleDeselectActiveChat();
  },true);
  window.addEventListener('resize',upStatusSalePositionButton);
  window.addEventListener('scroll',upStatusSalePositionButton,true);
  if(document.documentElement)upStatusSaleCloseInit();
  else document.addEventListener('DOMContentLoaded',upStatusSaleCloseInit,{once:true});

// Clickable overlay for Sale Smartly's native empty-chat illustration.
  var upStatusSaleEmptyImageKey='upstatus_sale_empty_screen_image_v1';
  var upStatusSaleEmptyImageInput=null;
  var upStatusSaleEmptyImageOverlay=null;
  function upStatusSaleFindEmptyCaption(){
    var nodes=Array.from(document.querySelectorAll('body *')).filter(function(el){
      if(!el||el.children.length>4)return false;
      var t=String(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
      if(!(t.length>0&&t.length<100&&(/tome um ch[aá]/i.test(t)||/faça uma pausa/i.test(t))))return false;
      var r=el.getBoundingClientRect(),cs=getComputedStyle(el);
      return r.width>=40&&r.height>=8&&r.bottom>0&&r.top<window.innerHeight&&r.right>0&&r.left<window.innerWidth&&cs.display!=='none'&&cs.visibility!=='hidden'&&Number(cs.opacity||1)>0;
    });
    nodes.sort(function(a,b){
      var at=String(a.innerText||a.textContent||'').length,bt=String(b.innerText||b.textContent||'').length;
      if(at!==bt)return at-bt;
      return a.getBoundingClientRect().width-b.getBoundingClientRect().width;
    });
    return nodes[0]||null;
  }
  function upStatusSaleEnsureImagePicker(){
    if(upStatusSaleEmptyImageInput)return upStatusSaleEmptyImageInput;
    var input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/gif,.jpg,.jpeg,.gif';input.tabIndex=-1;
    input.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-10000px;top:-10000px;';
    input.addEventListener('change',function(){
      var file=input.files&&input.files[0];if(!file)return;
      var type=String(file.type||'').toLowerCase(),name=String(file.name||'').toLowerCase();
      if(!(type==='image/jpeg'||type==='image/gif'||/\.(jpe?g|gif)$/.test(name))){alert('Escolha um arquivo JPEG ou GIF.');input.value='';return;}
      if(file.size>5*1024*1024){alert('A imagem deve ter no máximo 5 MB.');input.value='';return;}
      var reader=new FileReader();reader.onload=function(){
        var data=String(reader.result||'');
        if(!/^data:image\/(?:jpeg|gif);base64,/i.test(data)){alert('Não foi possível ler essa imagem.');input.value='';return;}
        try{GM_setValue(upStatusSaleEmptyImageKey,data);upStatusSaleApplyEmptyImage();}catch(err){alert('Não foi possível salvar a imagem neste navegador.');}
        input.value='';
      };reader.onerror=function(){alert('Não foi possível ler essa imagem.');input.value='';};reader.readAsDataURL(file);
    });
    document.body.appendChild(input);upStatusSaleEmptyImageInput=input;return input;
  }
  function upStatusSaleResetEmptyCaption(){
    try{localStorage.removeItem('upstatus.emptyStateMessage.v1');}catch(err){throw new Error('Não foi possível restaurar o texto padrão.');}
    var label=document.querySelector('.session-detail__empty-text > .upstatus-empty-label');
    if(label){
      label.contentEditable='false';
      label.textContent='Tome um chá! Faça uma pausa.';
      label.dataset.upInitialized='1';
      label.style.setProperty('border-bottom','1px solid transparent','important');
      label.title='Clique para editar';
      label.blur();
    }
  }
  function upStatusSaleShowEmptyImageRemovalDialog(){
    var existing=document.getElementById('upstatus-sale-empty-image-remove-dialog');
    if(existing){existing.remove();return;}
    var backdrop=document.createElement('div');
    backdrop.id='upstatus-sale-empty-image-remove-dialog';
    backdrop.setAttribute('role','presentation');
    backdrop.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,8,18,.68);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);box-sizing:border-box;';
    var panel=document.createElement('div');
    panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','upstatus-sale-empty-remove-title');
    panel.style.cssText='width:min(390px,100%);padding:20px;border:1px solid #40516b;border-radius:16px;background:#182334;color:#e8eef8;box-shadow:0 24px 80px #0009;font:13px/1.5 Inter,system-ui,sans-serif;box-sizing:border-box;';
    var title=document.createElement('div');title.id='upstatus-sale-empty-remove-title';title.textContent='Remover imagem da tela de espera';title.style.cssText='font-size:16px;font-weight:700;margin:0 0 8px;';
    var description=document.createElement('div');description.textContent='A imagem personalizada será removida e a ilustração original do Sale Smartly voltará a aparecer.';description.style.cssText='color:#aebbd0;margin:0 0 16px;';
    var option=document.createElement('label');option.style.cssText='display:flex;align-items:flex-start;gap:10px;padding:12px;border:1px solid #40516b;border-radius:10px;background:#202e42;cursor:pointer;';
    var checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.style.cssText='width:16px;height:16px;margin:2px 0 0;accent-color:#4388ff;flex:0 0 auto;';
    var optionText=document.createElement('span');optionText.textContent='Também apagar meu texto personalizado e restaurar “Tome um chá! Faça uma pausa.”';optionText.style.cssText='color:#e8eef8;';
    option.appendChild(checkbox);option.appendChild(optionText);
    var actions=document.createElement('div');actions.style.cssText='display:flex;justify-content:flex-end;gap:9px;margin-top:18px;';
    var cancel=document.createElement('button');cancel.type='button';cancel.textContent='Cancelar';cancel.style.cssText='padding:9px 14px;border:1px solid #40516b;border-radius:9px;background:#26364c;color:#dbe5f4;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;';
    var remove=document.createElement('button');remove.type='button';remove.textContent='Remover imagem';remove.style.cssText='padding:9px 14px;border:1px solid #b93c52;border-radius:9px;background:#b8324b;color:#fff;font:700 12px Inter,system-ui,sans-serif;cursor:pointer;';
    actions.appendChild(cancel);actions.appendChild(remove);
    panel.appendChild(title);panel.appendChild(description);panel.appendChild(option);panel.appendChild(actions);backdrop.appendChild(panel);document.body.appendChild(backdrop);
    function close(){document.removeEventListener('keydown',onKey,true);backdrop.remove();}
    function onKey(ev){if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();close();}}
    cancel.addEventListener('click',close);
    backdrop.addEventListener('click',function(ev){if(ev.target===backdrop)close();});
    document.addEventListener('keydown',onKey,true);
    remove.addEventListener('click',function(){
      try{
        if(checkbox.checked)upStatusSaleResetEmptyCaption();
        GM_setValue(upStatusSaleEmptyImageKey,'');
      }catch(err){alert(err&&err.message?err.message:'Não foi possível remover a imagem personalizada.');return;}
      close();upStatusSaleApplyEmptyImage();
    });
    cancel.focus();
  }
  function upStatusSaleEnsureEmptyOverlay(){
    if(upStatusSaleEmptyImageOverlay&&upStatusSaleEmptyImageOverlay.isConnected)return upStatusSaleEmptyImageOverlay;
    var overlay=document.createElement('button');overlay.type='button';overlay.id='upstatus-sale-empty-image-overlay';
    overlay.setAttribute('aria-label','Trocar imagem da tela vazia do Sale Smartly');
    overlay.title='Clique para escolher um JPEG/GIF. Clique com o botão direito para restaurar o original.';
    overlay.style.cssText='position:fixed;display:block;border:0;padding:0;margin:0;background:transparent;cursor:pointer;z-index:2147483000;box-sizing:border-box;outline:none;';
    var img=document.createElement('img');img.alt='';img.draggable=false;
    img.style.cssText='display:none;width:100%;height:100%;object-fit:contain;pointer-events:none;background:transparent;';
    overlay.appendChild(img);
    overlay.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();upStatusSaleEnsureImagePicker().click();},true);
    overlay.addEventListener('contextmenu',function(e){e.preventDefault();e.stopPropagation();upStatusSaleShowEmptyImageRemovalDialog();},true);
    document.body.appendChild(overlay);upStatusSaleEmptyImageOverlay=overlay;return overlay;
  }
  var upStatusSaleHiddenOriginals=[];
  function upStatusSaleSetOriginalIllustrationHidden(caption,hidden){
    if(!hidden){
      upStatusSaleHiddenOriginals.forEach(function(item){
        if(item.el&&item.el.isConnected){
          item.el.style.visibility=item.visibility;
          item.el.style.opacity=item.opacity;
          item.el.style.pointerEvents=item.pointerEvents;
        }
      });
      upStatusSaleHiddenOriginals=[];
      return;
    }
    if(upStatusSaleHiddenOriginals.length)return;
    if(!caption)return;
    var cr=caption.getBoundingClientRect(),candidates=[];
    var parent=caption;
    for(var depth=0;depth<7&&parent;depth++,parent=parent.parentElement){
      Array.from(parent.children||[]).forEach(function(el){
        if(el===caption||el.contains(caption)||el.id==='upstatus-sale-empty-image-overlay'||el.closest('#upstatus-sale-empty-image-overlay'))return;
        var r=el.getBoundingClientRect(),cs=getComputedStyle(el);
        if(r.width<36||r.height<36||r.width>360||r.height>260)return;
        if(r.bottom>cr.top+8||r.top<cr.top-280)return;
        if(cs.display==='none'||cs.visibility==='hidden'||Number(cs.opacity||1)===0)return;
        // Prefer the visible graphic immediately above the caption, not the whole layout container.
        candidates.push({el:el,area:r.width*r.height,distance:Math.abs(cr.top-r.bottom),depth:depth});
      });
      if(candidates.length)break;
    }
    candidates.sort(function(a,b){return a.distance-b.distance||a.area-b.area;});
    if(candidates.length){
      var target=candidates[0].el;
      upStatusSaleHiddenOriginals.push({el:target,visibility:target.style.visibility,opacity:target.style.opacity,pointerEvents:target.style.pointerEvents});
      target.style.visibility='hidden';
      target.style.opacity='0';
      target.style.pointerEvents='none';
    }
  }
  function upStatusSaleFindEmptyRegion(caption){
    var node=caption,best=null,viewportWidth=window.innerWidth,viewportHeight=window.innerHeight;
    for(var depth=0;depth<8&&node;depth++,node=node.parentElement){
      var r=node.getBoundingClientRect();
      if(r.bottom<=0||r.top>=viewportHeight||r.right<=0||r.left>=viewportWidth)continue;
      // Ignore the whole viewport/app shell: it can include the left conversation list and shift the illustration off-center.
      var minWidth=Math.max(300,viewportWidth*0.55),maxWidth=viewportWidth*0.98,minHeight=Math.max(300,viewportHeight*0.55);
      if(r.width>=minWidth&&r.width<=maxWidth&&r.height>=minHeight){best={el:node,rect:r};break;}
    }
    return best;
  }
  function upStatusSaleApplyEmptyImage(){
    var caption=upStatusSaleFindEmptyCaption(),overlay=upStatusSaleEnsureEmptyOverlay();
    if(!caption){overlay.style.display='none';upStatusSaleSetOriginalIllustrationHidden(null,false);return;}
    var cr=caption.getBoundingClientRect(),region=upStatusSaleFindEmptyRegion(caption);
    if(cr.width<40||cr.height<8){overlay.style.display='none';return;}
    var r=region?region.rect:cr;
    var width=Math.max(150,Math.min(240,region?Math.min(240,r.width*0.25):cr.width+48)),height=160;
    var left=(region?r.left+r.width/2:window.innerWidth/2)-width/2;
    var top=region?r.top+Math.max(24,Math.min(r.height*0.38,r.height-height-16)):cr.top-height-8;
    left=Math.max(0,Math.min(window.innerWidth-width,left));
    top=Math.max(0,Math.min(window.innerHeight-height,top));
    overlay.style.left=Math.round(left)+'px';overlay.style.top=Math.round(top)+'px';
    overlay.style.width=Math.round(width)+'px';overlay.style.height=Math.round(height)+'px';
    var custom='';try{custom=GM_getValue(upStatusSaleEmptyImageKey,'')||'';}catch(e){}
    var img=overlay.firstElementChild;
    if(custom&&/^data:image\/(?:jpeg|gif);base64,/i.test(custom)){
      upStatusSaleSetOriginalIllustrationHidden(caption,true);
      if(img.src!==custom)img.src=custom;
      img.style.display='block';overlay.style.display='block';overlay.style.pointerEvents='auto';
    }else{
      upStatusSaleSetOriginalIllustrationHidden(caption,false);
      img.removeAttribute('src');img.style.display='none';overlay.style.display='block';overlay.style.pointerEvents='auto';
    }
  }

 (function upStatusGuestMessageStyles347(){if(document.getElementById('upstatus-system-message-styles-347'))return;var style=document.createElement('style');style.id='upstatus-guest-message-styles-347';style.textContent=[
 '#upstatus-root.up-theme-light{--up-chat-neutral-fill:#e7edf5;--up-chat-system-text:#64748b}',
 '#upstatus-root:not(.up-theme-light){--up-chat-neutral-fill:#202a39;--up-chat-system-text:#8391a5}',
 '#upstatus-root .up-chat-system-event{display:flex!important;justify-content:center!important;padding:4px 0!important;margin:0!important;background:transparent!important;border:0!important;box-shadow:none!important;line-height:1.25!important}',
 '#upstatus-root .up-chat-system-event span{display:inline!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:var(--up-chat-system-text)!important;font-size:10px!important;font-weight:500!important;letter-spacing:0!important;text-align:center!important}',
 '#upstatus-root .up-chat-system-event.join span,#upstatus-root .up-chat-system-event.leave span{background:transparent!important;border-color:transparent!important;color:var(--up-chat-system-text)!important}',
 ].join('');(document.head||document.documentElement).appendChild(style);})();
 
  var upStatusSaleEmptyImageTick=0;
  function upStatusSaleScheduleEmptyImageApply(){if(upStatusSaleEmptyImageTick)return;upStatusSaleEmptyImageTick=requestAnimationFrame(function(){upStatusSaleEmptyImageTick=0;upStatusSaleApplyEmptyImage();});}
  var upStatusSaleEmptyImageObserver=new MutationObserver(upStatusSaleScheduleEmptyImageApply);
  if(document.documentElement)upStatusSaleEmptyImageObserver.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  window.addEventListener('resize',upStatusSaleScheduleEmptyImageApply);window.addEventListener('scroll',upStatusSaleScheduleEmptyImageApply,true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',upStatusSaleApplyEmptyImage,{once:true});else upStatusSaleApplyEmptyImage();


  realtimeFallbackTimer=setInterval(function(){
    if(!token||realtimeActive||document.hidden)return;
    loadChat();
    pollRemoteStatus();
  },15000);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden||!token)return;
    if(!realtimeActive)startRealtime();
    loadChat(true);
    pollRemoteStatus();
    pollChatTyping();
  });
  window.addEventListener('focus',function(){
    if(!token)return;
    if(!realtimeActive)startRealtime();
    loadChat(true);
    pollRemoteStatus();
  });
  setInterval(pollChatTyping,1000);
  setInterval(checkUpdate,60000);
})();

(function(){
  function install(){
    if(document.getElementById('upstatus-3-1-6-call-theme-fixes')) return;
    var style=document.createElement('style');
    style.id='upstatus-3-1-6-call-theme-fixes';
    style.textContent=`
      /* Participant chips: compact capsules in both themes; supersedes legacy circular override. */
      #upstatus-root .up-voice-person{
        position:relative!important;display:inline-flex!important;flex:0 1 auto!important;
        align-items:center!important;justify-content:flex-start!important;gap:7px!important;
        width:max-content!important;height:auto!important;min-width:0!important;min-height:40px!important;
        max-width:100%!important;aspect-ratio:auto!important;box-sizing:border-box!important;
        padding:4px 10px 4px 5px!important;border:1px solid #344b66!important;border-radius:999px!important;
        background:#1b293b!important;color:#edf4ff!important;overflow:visible!important;
        white-space:nowrap!important;line-height:1.2!important;vertical-align:middle!important;
      }
      #upstatus-root .up-voice-person .up-voice-avatar{
        display:block!important;flex:0 0 30px!important;width:30px!important;height:30px!important;
        min-width:30px!important;min-height:30px!important;max-width:30px!important;max-height:30px!important;
        border-radius:50%!important;object-fit:cover!important;box-sizing:border-box!important;
      }
      #upstatus-root .up-voice-person b{display:block!important;flex:0 1 auto!important;min-width:0!important;max-width:150px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:11px!important;line-height:1.2!important}
      #upstatus-root .up-voice-person.is-speaking{border-radius:999px!important}
      #upstatus-root .up-voice-person.is-muted{border-radius:999px!important}
      /* Light mode call surface, including nested controls, preview and empty/error states. */
      #upstatus-root.up-theme-light .up-voice-room{
        color:#172033!important;background:linear-gradient(145deg,#f8fbff 0%,#edf4ff 100%)!important;
        border:1px solid #c6d8f0!important;box-shadow:0 6px 18px rgba(39,69,111,.12)!important;
      }
      #upstatus-root.up-theme-light .up-voice-room,
      #upstatus-root.up-theme-light .up-voice-room *{text-shadow:none!important}
      #upstatus-root.up-theme-light .up-voice-title,
      #upstatus-root.up-theme-light .up-voice-title *,
      #upstatus-root.up-theme-light .up-voice-head,
      #upstatus-root.up-theme-light .up-voice-head *,
      #upstatus-root.up-theme-light .up-voice-participants,
      #upstatus-root.up-theme-light .up-voice-participants *,
      #upstatus-root.up-theme-light .up-voice-state,
      #upstatus-root.up-theme-light .up-voice-duration,
      #upstatus-root.up-theme-light .up-voice-message,
      #upstatus-root.up-theme-light .up-voice-empty,
      #upstatus-root.up-theme-light .up-voice-ping{color:#334155!important}
      #upstatus-root.up-theme-light .up-voice-connection{color:#087f5b!important}
      #upstatus-root.up-theme-light .up-voice-connection.is-connecting{color:#9a6700!important}
      #upstatus-root.up-theme-light .up-voice-person{
        color:#233047!important;background:#fff!important;border:1px solid #c7d7eb!important;
        border-radius:999px!important;box-shadow:0 1px 3px rgba(24,49,80,.08)!important;
      }
      #upstatus-root.up-theme-light .up-voice-person.is-speaking{
        background:#e8f3ff!important;border-color:#3b82f6!important;
        box-shadow:0 0 0 2px rgba(59,130,246,.14)!important;
      }
      #upstatus-root.up-theme-light .up-voice-person.is-muted{
        background:#fff1f2!important;border-color:#e34b62!important;
        box-shadow:0 0 0 1px rgba(227,75,98,.10)!important;
      }
      #upstatus-root.up-theme-light .up-voice-avatar{border:1px solid #b8cce4!important}
      #upstatus-root.up-theme-light .up-voice-actions button,
      #upstatus-root.up-theme-light .up-voice-control-bubble button,
      #upstatus-root.up-theme-light .up-voice-control-bubble>button{
        background:#dfeaf8!important;border:1px solid #c4d4e8!important;color:#24344b!important;
        box-shadow:none!important;
      }
      #upstatus-root.up-theme-light .up-voice-actions button:hover,
      #upstatus-root.up-theme-light .up-voice-control-bubble button:hover{background:#cfdef2!important}
      #upstatus-root.up-theme-light .up-voice-actions button svg,
      #upstatus-root.up-theme-light .up-voice-control-bubble button svg{color:currentColor!important;stroke:currentColor!important}
      #upstatus-root.up-theme-light .up-voice-actions .up-voice-join,
      #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-join{
        color:#fff!important;background:#18794e!important;border-color:#18794e!important;
      }
      #upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,
      #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-leave,
      #upstatus-root.up-theme-light .up-voice-actions .up-voice-control-leave{
        color:#fff!important;background:#c62845!important;border-color:#c62845!important;
      }
      #upstatus-root.up-theme-light .up-voice-actions .is-muted,
      #upstatus-root.up-theme-light .up-voice-control-bubble .is-muted,
      #upstatus-root.up-theme-light .up-voice-mute.is-muted,
      #upstatus-root.up-theme-light .up-voice-speakers.is-muted{
        color:#fff!important;background:#b4233d!important;border-color:#e34b62!important;
      }
      #upstatus-root.up-theme-light .up-voice-status-muted,
      #upstatus-root.up-theme-light .up-voice-mic-muted{color:#fff!important}
      #upstatus-root.up-theme-light .up-screen-share-panel{
        color:#233047!important;background:rgba(255,255,255,.98)!important;
        border:1px solid #c5d6ed!important;box-shadow:0 8px 24px rgba(25,45,75,.14)!important;
      }
      #upstatus-root.up-theme-light .up-screen-share-heading,
      #upstatus-root.up-theme-light .up-screen-share-heading *,
      #upstatus-root.up-theme-light .up-screen-share-grid,
      #upstatus-root.up-theme-light .up-screen-share-grid *{color:#233047!important}
      #upstatus-root.up-theme-light .up-screen-share-status,
      #upstatus-root.up-theme-light .up-screen-share-message,
      #upstatus-root.up-theme-light .up-screen-share-label{color:#52647c!important}
      #upstatus-root.up-theme-light .up-screen-share-tile{
        color:#233047!important;background:#fff!important;border:1px solid #c5d6ed!important;
        box-shadow:0 2px 8px rgba(20,40,70,.07)!important;
      }
      #upstatus-root.up-theme-light .up-screen-share-tile *{color:inherit}
      #upstatus-root.up-theme-light .up-screen-share-tile video,
      #upstatus-root.up-theme-light .up-screen-share-fullscreen{background:#e7edf5!important}
      #upstatus-root.up-theme-light .up-screen-share-toolbar,
      #upstatus-root.up-theme-light .up-screen-share-controls{color:#233047!important}
      #upstatus-root.up-theme-light .up-screen-share-toggle,
      #upstatus-root.up-theme-light .up-screen-share-toolbar button,
      #upstatus-root.up-theme-light .up-screen-share-controls button{
        color:#233047!important;background:#dfeaf8!important;border:1px solid #c5d6ed!important;
      }
      #upstatus-root.up-theme-light .up-screen-share-toggle.is-sharing,
      #upstatus-root.up-theme-light .up-screen-share-controls .is-sharing{
        color:#fff!important;background:#b4233d!important;border-color:#e34b62!important;
      }
      #upstatus-root.up-theme-light .up-voice-control-wave,
      #upstatus-root.up-theme-light .up-voice-wave-bars{color:#18794e!important}
      #upstatus-root.up-theme-light .up-voice-control-wave span,
      #upstatus-root.up-theme-light .up-voice-wave-bars span{background-color:currentColor!important}
      @media(prefers-reduced-motion:reduce){
        #upstatus-root .up-voice-person.is-speaking{animation:none!important}
      }
    `;
    (document.head||document.documentElement).appendChild(style);
  }
  if(document.documentElement) install();
  else document.addEventListener('DOMContentLoaded',install,{once:true});
})();


(function(){
 function install(){
  if(document.getElementById('upstatus-3-1-7-call-light-layout'))return;
  var s=document.createElement('style');s.id='upstatus-3-1-7-call-light-layout';
  s.textContent=`
   /* Light theme: joined room and floating call controls must not inherit dark palette. */
   #upstatus-root.up-theme-light .up-voice-room.is-joined{
     color:#1f2937!important;background:linear-gradient(145deg,#f8fbff 0%,#edf4ff 100%)!important;
     border-color:#c6d8f0!important;box-shadow:0 6px 18px rgba(39,69,111,.12)!important;
   }
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-title,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-title *,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-head,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-head *{color:#1f2937!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-state,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-message,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-duration,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-ping{color:#52647c!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-connection{color:#087f5b!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-connection.is-connecting{color:#9a6700!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-person{
     color:#233047!important;background:#fff!important;border-color:#c7d7eb!important;
     border-radius:999px!important;box-shadow:0 1px 3px rgba(24,49,80,.08)!important;
   }
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-person b{color:#233047!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-person.is-speaking{background:#e8f3ff!important;border-color:#3b82f6!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions button:not(.up-voice-join):not(.up-voice-leave){
     color:#24344b!important;background:#dfeaf8!important;border:1px solid #c4d4e8!important;box-shadow:none!important
   }
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions button svg{color:currentColor!important;stroke:currentColor!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble{
     color:#24344b!important;background:rgba(248,251,255,.98)!important;border:1px solid #c5d6ed!important;
     box-shadow:0 7px 20px rgba(25,45,75,.16)!important;backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important
   }
   #upstatus-root.up-theme-light .up-voice-control-bubble:after{border-left-color:#f8fbff!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble:before{border-left-color:#c5d6ed!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-avatar{background:#fff!important;border-color:#b8cce4!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-wave{stroke:#16885f!important;filter:drop-shadow(0 0 2px rgba(22,136,95,.2))!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble.is-muted .up-voice-control-wave{stroke:#dc3545!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble>button,
   #upstatus-root.up-theme-light .up-voice-control-bubble button:not(.up-voice-control-leave):not(.is-muted){
     color:#24344b!important;background:#dfeaf8!important;border:1px solid #c4d4e8!important;box-shadow:none!important
   }
   #upstatus-root.up-theme-light .up-voice-control-bubble>button svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble button svg{color:currentColor!important;stroke:currentColor!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble>button.is-muted{color:#fff!important;background:#b4233d!important;border-color:#e34b62!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave{
     color:#c82333!important;background:#fff!important;border:1px solid #dc3545!important
   }
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave:hover{background:#fee2e2!important}
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{color:#fff!important;background:#b4233d!important;border-color:#e34b62!important}
   /* Populated preview room: keep Join button aligned with the room header. Empty room layout remains untouched. */
   #upstatus-root .up-voice-room:not(.is-empty):not(.is-joined) .up-voice-head{
     padding-right:100px!important;box-sizing:border-box!important
   }
   #upstatus-root .up-voice-room:not(.is-empty):not(.is-joined) .up-voice-actions{
     position:absolute!important;top:10px!important;right:10px!important;bottom:auto!important;
     display:flex!important;align-items:flex-start!important;justify-content:flex-end!important;
     margin:0!important;padding:0!important;align-self:flex-start!important
   }
   #upstatus-root .up-voice-room:not(.is-empty):not(.is-joined) .up-voice-actions .up-voice-join{
     align-self:flex-start!important;margin:0!important;transform:none!important
   }
   #upstatus-root.up-theme-light .up-voice-room:not(.is-empty):not(.is-joined) .up-voice-title,
   #upstatus-root.up-theme-light .up-voice-room:not(.is-empty):not(.is-joined) .up-voice-title *{color:#1f2937!important}
   @media(prefers-reduced-motion:reduce){#upstatus-root .up-voice-control-bubble .up-voice-control-wave{animation:none!important}}
  `;
  (document.head||document.documentElement).appendChild(s);
 }
 if(document.documentElement)install();else document.addEventListener('DOMContentLoaded',install,{once:true});
})();


(function(){
 function install(){
  if(document.getElementById('upstatus-3-1-8-call-state-theme'))return;
  var s=document.createElement('style');s.id='upstatus-3-1-8-call-state-theme';
  s.textContent=`
   #upstatus-root.up-theme-light .up-voice-connection,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-connection{color:#087443!important}
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions button.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions button.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing svg{
     color:#fff!important;stroke:#fff!important;
   }
   #upstatus-root.up-theme-light .up-voice-status-muted,
   #upstatus-root.up-theme-light .up-voice-status-muted svg{color:#fff!important;stroke:#fff!important}
   /* UpStatus 3.1.9: consistent active mute/share controls in light and dark themes */
   #upstatus-root .up-voice-actions .up-voice-mute.is-muted,
   #upstatus-root .up-voice-actions .up-voice-speakers.is-muted,
   #upstatus-root .up-voice-control-bubble .up-voice-control-mute.is-muted,
   #upstatus-root .up-voice-control-bubble .up-voice-control-speakers.is-muted,
   #upstatus-root .up-voice-actions .up-screen-share-toggle.is-sharing,
   #upstatus-root .up-voice-control-bubble .up-voice-control-screen.is-sharing {
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root .up-voice-actions .up-voice-mute.is-muted svg,
   #upstatus-root .up-voice-actions .up-voice-speakers.is-muted svg,
   #upstatus-root .up-voice-control-bubble .up-voice-control-mute.is-muted svg,
   #upstatus-root .up-voice-control-bubble .up-voice-control-speakers.is-muted svg,
   #upstatus-root .up-voice-actions .up-screen-share-toggle.is-sharing svg,
   #upstatus-root .up-voice-control-bubble .up-voice-control-screen.is-sharing svg {
     color:#fff!important;stroke:#fff!important;
   }
   #upstatus-root .up-voice-person .up-voice-status-muted,
   #upstatus-root .up-voice-person .up-voice-mic-muted,
   #upstatus-root .up-voice-person .up-voice-speaker-muted {
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root .up-voice-person .up-voice-status-muted svg,
   #upstatus-root .up-voice-person .up-voice-mic-muted svg,
   #upstatus-root .up-voice-person .up-voice-speaker-muted svg {
     color:#fff!important;stroke:#fff!important;
   }
   /* UpStatus 3.2.0: light theme state-specific call controls */
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-voice-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-voice-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-screen-share-toggle.is-sharing,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing {
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-voice-mute.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-voice-speakers.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted svg,
   #upstatus-root.up-theme-light .up-voice-room.is-joined .up-voice-actions .up-screen-share-toggle.is-sharing svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing svg {
     color:#fff!important;fill:#fff!important;stroke:#fff!important;
   }
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-control-leave {
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-leave svg,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave svg,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-control-leave svg {
     color:#fff!important;fill:#fff!important;stroke:#fff!important;
   }
   #upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted,
   #upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted svg,
   #upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted svg path {
     color:#fff!important;fill:#fff!important;stroke:#fff!important;
   }
  `;
  (document.head||document.documentElement).appendChild(s);
 }
 if(document.documentElement)install();else document.addEventListener('DOMContentLoaded',install,{once:true});
})();






(function upStatusLightControls323(){
 if(document.getElementById('upstatus-light-controls-323'))return;
 var css=[
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,',
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted,',
 '#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{background:#b4233d!important;border:1px solid #e34b62!important;color:#fff!important}',
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted svg,',
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted svg,',
 '#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing svg,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted svg,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted svg,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing svg{color:#fff!important}',
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave{background:#b4233d!important;border:1px solid #e34b62!important;color:#fff!important}',
 '#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave svg,',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave svg{color:#fff!important}',
 '#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen svg{display:block!important;visibility:visible!important;opacity:1!important;color:inherit!important}',
 '#upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted{background:#b4233d!important;border-color:#e34b62!important;color:#fff!important}',
 '#upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted svg{color:#fff!important;visibility:visible!important;opacity:1!important}'
 ].join('');
 var st=document.createElement('style');st.id='upstatus-light-controls-323';st.textContent=css;(document.head||document.documentElement).appendChild(st);
})();


/* UpStatus 3.2.4: light-mode call controls */
(function upStatusLightControls324(){try{
var css=[
'#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted,#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{background:#c62845!important;border:1px solid #e34b62!important;color:#fff!important;opacity:1!important}',
'#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave{background:#c62845!important;border:1px solid #e34b62!important;color:#fff!important}',
'#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted svg,#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted svg,#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing svg,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted svg,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted svg,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing svg,#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave svg,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave svg{color:#fff!important;visibility:visible!important;opacity:1!important;display:block!important}',
'#upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted,#upstatus-root.up-theme-light .up-voice-person .up-voice-mic-muted,#upstatus-root.up-theme-light .up-voice-person .up-voice-speaker-muted{background:#c62845!important;border-color:#e34b62!important;color:#fff!important}',
'#upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted svg,#upstatus-root.up-theme-light .up-voice-person .up-voice-mic-muted svg,#upstatus-root.up-theme-light .up-voice-person .up-voice-speaker-muted svg{color:#fff!important;visibility:visible!important;opacity:1!important;display:block!important}'
].join('');
var old=document.getElementById('upstatus-light-controls-324');if(old)old.remove();
var st=document.createElement('style');st.id='upstatus-light-controls-324';st.textContent=css;(document.head||document.documentElement).appendChild(st);
}catch(e){console.warn('[UpStatus 3.2.4]',e)}})();


(function(){
 function install(){
  if(document.getElementById('upstatus-3-2-5-light-status-menu'))return;
  var s=document.createElement('style');s.id='upstatus-3-2-5-light-status-menu';
  s.textContent=`
   /* Light theme for team status dropdown and the busy-reason picker. */
   #upstatus-root.up-theme-light .up-team-status-menu{
     background:#fff!important;color:#1e293b!important;border-color:#cbd5e1!important;
     box-shadow:0 12px 28px rgba(15,23,42,.18)!important;
   }
   #upstatus-root.up-theme-light .up-team-status-menu>button,
   #upstatus-root.up-theme-light .up-team-reason button{
     background:#f1f5f9!important;color:#334155!important;border-color:transparent!important;
   }
   #upstatus-root.up-theme-light .up-team-status-menu>button:hover,
   #upstatus-root.up-theme-light .up-team-reason button:hover{
     background:#e2e8f0!important;color:#0f172a!important;
   }
   #upstatus-root.up-theme-light .up-team-status-menu>button.active{
     background:#dbeafe!important;color:#1d4ed8!important;border-color:#93c5fd!important;
   }
   #upstatus-root.up-theme-light .up-team-reason{border-top-color:#e2e8f0!important}
   #upstatus-root.up-theme-light .up-team-reason-title{color:#475569!important}
   #upstatus-root.up-theme-light .up-team-status-wait{color:#475569!important}
   /* Fix mute/share SVGs including icons drawn with fill or inherited currentColor. */
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted,
   #upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{
     color:#fff!important;background:#c62845!important;border-color:#e34b62!important;
   }
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted svg *,
   #upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted svg *,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted svg *,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted svg *,
   #upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing svg *,
   #upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing svg *,
   #upstatus-root.up-theme-light .up-voice-person .up-voice-status-muted svg *{
     color:#fff!important;fill:#fff!important;stroke:#fff!important;
   }
  `;
  (document.head||document.documentElement).appendChild(s);
 }
 if(document.documentElement)install();else document.addEventListener('DOMContentLoaded',install,{once:true});
})();

(function(){
 var K='upstatus.emptyStateMessage.v1',DEFAULT='Tome um chá! Faça uma pausa.';
 function bind(){
  var e=document.querySelector('.session-detail__empty-text');if(!e)return;
  var label=e.querySelector(':scope > .upstatus-empty-label');
  if(label&&label.dataset.upClickEditBound==='1')return;
  var original=e.querySelector(':scope > .upstatus-empty-original');
  if(!original){
   original=document.createElement('span');original.className='upstatus-empty-original';original.textContent=DEFAULT;
   var oldLabel=label,txt=null;
   for(var n=e.firstChild;n;n=n.nextSibling){if(n.nodeType===Node.TEXT_NODE&&n.nodeValue.trim()){txt=n;break;}}
   if(txt)e.replaceChild(original,txt);else if(oldLabel)oldLabel.remove();else e.insertBefore(original,e.firstChild);
   original.style.cssText='position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important;white-space:nowrap!important;';
  }
  if(!label){label=document.createElement('span');label.className='upstatus-empty-label';e.appendChild(label);}
  var saved='';try{saved=localStorage.getItem(K)||''}catch(_){}
  if(!label.dataset.upInitialized){label.textContent=saved||DEFAULT;label.dataset.upInitialized='1';}
  label.dataset.upClickEditBound='1';
  label.style.cssText='display:inline-block!important;position:relative!important;cursor:text!important;white-space:nowrap!important;max-width:calc(100% - 12px)!important;box-sizing:border-box!important;border-bottom:1px solid transparent!important;padding-bottom:3px!important;line-height:1.35!important;';
  label.title='Clique para editar';
  function begin(){if(label.isContentEditable)return;label.dataset.originalText=label.textContent;label.contentEditable='true';label.style.setProperty('border-bottom','1px solid #4f8cff','important');label.style.setProperty('outline','none','important');label.title='Pressione Enter para salvar';try{var range=document.createRange();range.selectNodeContents(label);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}catch(_){}}
  function finish(){if(!label.isContentEditable)return;var value=(label.textContent||'').replace(/[\r\n]+/g,' ').trim();label.contentEditable='false';if(!value){value=DEFAULT;try{localStorage.removeItem(K)}catch(_){}}else{try{localStorage.setItem(K,value)}catch(_){}}label.textContent=value;label.style.setProperty('border-bottom','1px solid transparent','important');label.title='Clique para editar';label.blur();}
  label.addEventListener('click',function(ev){if(!label.isContentEditable){ev.preventDefault();ev.stopPropagation();begin();}});
  label.addEventListener('keydown',function(ev){if(!label.isContentEditable)return;if(ev.key==='Enter'){ev.preventDefault();finish()}else if(ev.key==='Escape'){ev.preventDefault();label.textContent=label.dataset.originalText||DEFAULT;label.contentEditable='false';label.style.setProperty('border-bottom','1px solid transparent','important');label.title='Clique para editar';label.blur()}});
  label.addEventListener('blur',function(){if(label.isContentEditable)finish()});
 }
 setInterval(bind,500);bind();
})();

/* 3.3.4 focused regression corrections */
;(function(){
 var style=document.createElement('style');
 style.textContent=
 '.up-chat-bubble{display:flex!important;flex-direction:column!important;align-items:stretch!important;min-width:0!important}'+
 '.up-chat-bubble>.up-chat-text{display:block!important;flex:0 0 auto!important;width:100%!important;min-width:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important;box-sizing:border-box!important}'+
 '.up-chat-bubble>.up-chat-own-meta,.up-chat-bubble>.up-chat-incoming-time{position:static!important;display:flex!important;flex:0 0 auto!important;align-self:stretch!important;width:100%!important;max-width:100%!important;min-width:0!important;justify-content:flex-end!important;align-items:center!important;float:none!important;clear:both!important;text-align:right!important;white-space:nowrap!important;box-sizing:border-box!important;margin:5px 0 0!important;padding:0!important;order:90!important}'+
 '.up-chat-own-meta .up-chat-own-time,.up-chat-own-meta .up-chat-read{display:inline-block!important;flex:0 0 auto!important;white-space:nowrap!important}'+
 '.up-chat-bubble>.up-chat-reactions{order:100!important}'+
 '.up-chat-recording-label{position:static!important;inset:auto!important;transform:none!important;display:none!important;flex:1 1 auto!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#a9c7ef!important;padding:0 4px!important;margin:0!important;font-size:12px!important;line-height:1.2!important;pointer-events:none!important}'+
 '.up-chat-recording-label.show{display:block!important}'+
 '.up-chat-input-wrap:has(.up-chat-recording-label.show) .up-chat-input{color:transparent!important;text-shadow:none!important;caret-color:transparent!important}'+
 '.up-chat-input-wrap>.up-chat-record{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;padding:0!important;vertical-align:middle!important;transition:transform .18s ease,background-color .18s ease,color .18s ease!important}'+
 '.up-chat-input-wrap>.up-chat-send{transition:transform .18s ease,background-color .18s ease!important}'+
 '.up-chat-emoji-categories button{font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;color:#98a5b9!important;filter:none!important;opacity:.9!important}'+
 '.up-chat-emoji-categories button svg{width:18px!important;height:18px!important;display:block!important;stroke:currentColor!important;fill:none!important;stroke-width:1.8!important;stroke-linecap:round!important;stroke-linejoin:round!important}'+
 '.up-chat-emoji-categories button:hover,.up-chat-emoji-categories button.active{color:#d1dbea!important;background:#273247!important;opacity:1!important}'+
 '.session-detail__empty-text{display:inline-block!important;width:auto!important;cursor:default!important;transition:color .15s ease!important}'+
 '.session-detail__empty-text:hover{color:#4f8cff!important}';
 (document.head||document.documentElement).appendChild(style);
 var icons=[
 '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14c1.8 2 5.2 2 7 0"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7c0 4-2.5 6-6 6h-2c-2 0-3-1-4-2l-3-4a1.7 1.7 0 0 1 2.5-2.2L9 14"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12C10 8 6 4 3.5 5.5 1 7 3 11 8.5 12 3 13 1 17 3.5 18.5 6 20 10 16 12 12Zm0 0c2-4 6-8 8.5-6.5 2.5 1.5.5 5.5-5 6.5 5.5 1 7.5 5 5 6.5C18 20 14 16 12 12Z"/><path d="M12 7v10M9 5 7 3M15 5l2-2"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 5.5 9.2 7.8 20h8.4l2.3-10.8L12 3.5Z"/><path d="M12 3.5v5M12 8.5l-4-2M12 8.5l4-2"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13 22 5l-7 17-3-7-10-2Z"/><path d="m12 15 4-5M2 13l6-1"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2M12 3v2M21 12h-2M5 12H3M12 21v-2"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>'
 ];
 function fixCategories(){
  var c=document.querySelector('.up-chat-emoji-categories');if(!c)return;
  Array.prototype.forEach.call(c.querySelectorAll('button'),function(btn,i){
   var label=(btn.getAttribute('aria-label')||btn.title||btn.textContent||'Categoria '+(i+1)).trim();btn.setAttribute('aria-label',label);if(!btn.title)btn.title=label;
   if(btn.dataset.svgCategory==='3.3.15')return;btn.dataset.svgCategory='3.3.15';btn.innerHTML=icons[i]||icons[0];
  });
 }
  function fixEmpty(){
  var e=document.querySelector('.session-detail__empty-text');if(!e)return;
  var p=e.parentElement;if(!p)return;
  var b=p.querySelector('button[title="Editar mensagem"],button[title="Confirmar"]');if(!b)return;
  e.style.setProperty('display','inline-block','important');e.style.setProperty('width','auto','important');e.style.removeProperty('color');
  b.style.cssText='position:static!important;display:none;width:auto!important;height:auto!important;transform:none!important;padding:0!important;margin:0 0 0 7px!important;border:0!important;border-radius:0!important;background:transparent!important;color:#9aa8bd!important;font-size:13px!important;line-height:1!important;cursor:pointer!important;vertical-align:middle!important;box-shadow:none!important';
  if(!e.dataset.upHoverBound334){
   e.dataset.upHoverBound334='1';
   e.addEventListener('mouseenter',function(){if(e.isContentEditable)return;e.style.setProperty('color','#4f8cff','important');b.style.setProperty('display','inline-flex','important')});
   e.addEventListener('mouseleave',function(){if(e.isContentEditable)return;e.style.removeProperty('color');b.style.setProperty('display','none','important')});
  }
  if(e.isContentEditable){b.style.setProperty('display','inline-flex','important');b.textContent='✓';b.title='Confirmar';}
 }
 function fixRecording(){
  var wrap=document.querySelector('.up-chat-input-wrap'),label=wrap&&wrap.querySelector('.up-chat-recording-label'),record=wrap&&wrap.querySelector('.up-chat-record');
  if(!wrap||!label)return;
  if(label.parentElement!==wrap){wrap.insertBefore(label,record||null);}
  var active=label.classList.contains('show')||(record&&record.classList.contains('recording'));
  label.style.setProperty('display',active?'block':'none','important');
  if(record){record.style.setProperty('align-items','center','important');record.style.setProperty('justify-content','center','important');record.style.setProperty('line-height','1','important');}
 }
 function run(){fixEmpty();fixRecording();}
 run();
 fixCategories();
 var categoryRoot=document.querySelector('#upstatus-root')||document.documentElement;
 if(categoryRoot&&typeof MutationObserver!=='undefined'){
   var categoryObserver=new MutationObserver(function(records){
     if(records.some(function(r){return Array.from(r.addedNodes||[]).some(function(n){return n.nodeType===1&&((n.matches&&n.matches('.up-chat-emoji-categories'))||(n.querySelector&&n.querySelector('.up-chat-emoji-categories')));});}))fixCategories();
   });
   categoryObserver.observe(categoryRoot,{childList:true,subtree:true});
 }
})();

;(function(){
 if(document.getElementById('upstatus-336-final-fixes'))return;
 var st=document.createElement('style');st.id='upstatus-336-final-fixes';
 st.textContent=
 '#upstatus-root .up-chat-input-wrap{position:relative!important}'+
 '#upstatus-root .up-chat-recording-label{left:50%!important;right:auto!important;top:50%!important;bottom:auto!important;transform:translate(-50%,-50%)!important;z-index:12!important;pointer-events:none!important;max-width:calc(100% - 150px)!important;text-align:center!important;display:none!important;opacity:0;transition:opacity .18s ease}'+
 '#upstatus-root .up-chat-recording-label.show{display:block!important;opacity:1}'+
 '#upstatus-root .up-chat-record-cancel{display:none!important}'+
 '#upstatus-root .up-chat-send,#upstatus-root .up-chat-record{transition:transform .2s ease,background-color .22s ease,color .22s ease,box-shadow .22s ease,opacity .18s ease!important}'+
 '#upstatus-root .up-chat-send svg,#upstatus-root .up-chat-record svg{animation:up336IconIn .18s ease both}'+
 '@keyframes up336IconIn{from{opacity:0;transform:scale(.72)}to{opacity:1;transform:scale(1)}}'+
 '#upstatus-root .up-chat-bubble.has-text{display:flex!important;flex-direction:column!important;align-items:stretch!important;position:relative!important;padding-bottom:18px!important;min-width:52px!important}'+
 '#upstatus-root .up-chat-bubble.has-text>.up-chat-text{display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;padding-bottom:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important}'+
 '#upstatus-root .up-chat-bubble.has-text>.up-chat-own-meta,#upstatus-root .up-chat-bubble.has-text>.up-chat-incoming-time,#upstatus-root .up-chat-bubble.has-link>.up-chat-own-meta,#upstatus-root .up-chat-bubble.has-link>.up-chat-incoming-time{position:absolute!important;right:8px!important;bottom:5px!important;left:auto!important;top:auto!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;align-self:auto!important;width:max-content!important;max-width:calc(100% - 16px)!important;min-height:10px!important;float:none!important;clear:none!important;margin:0!important;line-height:1!important;box-sizing:border-box!important;text-align:right!important}'+
 '#upstatus-root .up-chat-bubble.has-text>.up-chat-own-meta{gap:3px!important}'+
 '.up-chat-emoji-menu{display:flex!important;flex-direction:column!important;height:300px!important;max-height:calc(100vh - 32px)!important;overflow:hidden!important;gap:6px!important;padding:8px!important;box-sizing:border-box!important}.up-chat-emoji-menu.hidden{display:none!important}'+
 '.up-chat-emoji-search{flex:0 0 auto!important;min-width:0!important}'+
 '.up-chat-emoji-categories{display:flex!important;flex-direction:row!important;justify-content:space-between!important;align-items:center!important;gap:3px!important;overflow-x:auto!important;overflow-y:hidden!important;border-bottom:1px solid #334158!important;border-right:0!important;padding:0 0 5px!important;min-height:0!important}'+
 '.up-chat-emoji-categories button{width:28px!important;height:28px!important;min-width:28px!important;padding:5px!important;flex:0 0 28px!important;border-radius:7px!important}'+
 '.up-chat-emoji-categories button.is-active{color:#cfe0ff!important;background:#273d5c!important;border-color:#5579a9!important;opacity:1!important;filter:none!important}'+
 '.up-chat-emoji-grid{min-width:0!important;min-height:0!important;flex:1 1 auto!important;overflow:auto!important;scroll-behavior:smooth!important}';
 (document.head||document.documentElement).appendChild(st);
})();

;(function(){if(document.getElementById('upstatus-3310-layout-fixes'))return;var st=document.createElement('style');st.id='upstatus-3310-layout-fixes';st.textContent=
'#upstatus-root .up-chat-bubble.has-text,#upstatus-root .up-chat-bubble.has-link{position:relative!important;display:block!important;box-sizing:border-box!important;padding-bottom:19px!important;min-width:52px!important}'+
'#upstatus-root .up-chat-bubble.has-text>.up-chat-text{display:block!important;width:100%!important;box-sizing:border-box!important;padding-bottom:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important}'+
'#upstatus-root .up-chat-bubble.has-text>.up-chat-own-meta,#upstatus-root .up-chat-bubble.has-text>.up-chat-incoming-time,#upstatus-root .up-chat-bubble.has-link>.up-chat-own-meta,#upstatus-root .up-chat-bubble.has-link>.up-chat-incoming-time{position:absolute!important;right:8px!important;bottom:5px!important;left:auto!important;top:auto!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;width:max-content!important;max-width:calc(100% - 16px)!important;margin:0!important;float:none!important;clear:none!important;line-height:1!important;text-align:right!important;z-index:2!important}'+
'#upstatus-root .up-chat-link-card{max-width:100%!important}'+
'#upstatus-root .up-chat-input-wrap{position:relative!important;min-height:42px!important;box-sizing:border-box!important;overflow:visible!important}'+
'#upstatus-root .up-chat-recording-label{position:absolute!important;left:50%!important;right:auto!important;top:50%!important;bottom:auto!important;transform:translate(-50%,-50%)!important;max-width:calc(100% - 150px)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;pointer-events:none!important;z-index:5!important;margin:0!important;box-sizing:border-box!important}'+
'#upstatus-root .up-chat-input-wrap:has(.up-chat-recording-label.show) .up-chat-input{display:none!important}'+
'#upstatus-root .up-chat-input-wrap:has(.up-chat-recording-label.show) .up-chat-emoji-btn,#upstatus-root .up-chat-input-wrap:has(.up-chat-recording-label.show) .up-chat-attach{opacity:0!important;pointer-events:none!important;width:0!important;flex-basis:0!important;margin:0!important;padding:0!important}'+
'#upstatus-root .up-chat-emoji-menu{position:absolute!important;bottom:calc(100% + 8px)!important;top:auto!important;left:0!important;right:auto!important;z-index:2147483000!important;display:flex!important;flex-direction:column!important;width:min(320px,calc(100vw - 32px))!important;height:300px!important;max-height:calc(100vh - 100px)!important;overflow:hidden!important}'+
'#upstatus-root .up-chat-emoji-menu.hidden{display:none!important}'+
'#upstatus-root .up-chat-emoji-categories{display:flex!important;flex-direction:row!important;justify-content:space-between!important;align-items:center!important;gap:3px!important;overflow-x:auto!important;overflow-y:hidden!important;flex:0 0 auto!important}'+
'#upstatus-root .up-chat-emoji-categories button{flex:0 0 28px!important;width:28px!important;height:28px!important;min-width:28px!important}'+
'#upstatus-root .up-chat-emoji-grid{flex:1 1 auto!important;min-height:0!important;overflow:auto!important}'+
'.upstatus-empty-label{white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important}';
(document.head||document.documentElement).appendChild(st);})();

;(function(){if(document.getElementById('upstatus-3312-fix'))return;var st=document.createElement('style');st.id='upstatus-3312-fix';st.textContent=
'#upstatus-root .up-chat-emoji-menu{position:fixed!important;left:auto;right:auto;top:auto;bottom:auto;width:270px!important;max-width:calc(100vw - 16px)!important;height:300px!important;max-height:calc(100vh - 100px)!important;z-index:2147483647!important;display:flex;flex-direction:column;overflow:hidden!important;transform:none!important}'+
'#upstatus-root .up-chat-emoji-menu.hidden{display:none!important}'+
'#upstatus-root .up-chat-emoji-categories{display:flex!important;flex-direction:row!important;flex:0 0 auto!important;overflow-x:auto!important;overflow-y:hidden!important;gap:5px!important;justify-content:flex-start!important}'+
'#upstatus-root .up-chat-emoji-categories button{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 30px!important;width:30px!important;height:30px!important;padding:5px!important}'+
'#upstatus-root .up-chat-emoji-categories button svg{width:20px!important;height:20px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.8!important;stroke-linecap:round!important;stroke-linejoin:round!important}'+
'#upstatus-root .up-chat-bubble.has-text,#upstatus-root .up-chat-bubble.has-link{position:relative!important;display:block!important;padding-bottom:22px!important;box-sizing:border-box!important}'+
'#upstatus-root .up-chat-bubble.has-text .up-chat-own-meta,#upstatus-root .up-chat-bubble.has-text .up-chat-incoming-time,#upstatus-root .up-chat-bubble.has-link .up-chat-own-meta,#upstatus-root .up-chat-bubble.has-link .up-chat-incoming-time{position:absolute!important;right:8px!important;bottom:5px!important;left:auto!important;top:auto!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;width:max-content!important;max-width:calc(100% - 16px)!important;margin:0!important;float:none!important;clear:none!important;text-align:right!important;white-space:nowrap!important}'+
'#upstatus-root .up-chat-bubble.has-text .up-chat-text{display:block!important;width:100%!important;box-sizing:border-box!important;padding-bottom:0!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important}';document.head.appendChild(st);
function place(){var root=document.querySelector('#upstatus-root');if(!root)return;root.querySelectorAll('.up-chat-emoji-menu:not(.hidden)').forEach(function(menu){var btn=menu.__upstatusEmojiButton||root.querySelector('.up-chat-emoji-btn');if(!btn)return;var r=btn.getBoundingClientRect(),w=Math.min(270,window.innerWidth-16),h=Math.min(300,window.innerHeight-32);menu.style.setProperty('left',Math.max(8,Math.min(window.innerWidth-w,r.left))+'px','important');menu.style.setProperty('top','auto','important');menu.style.setProperty('bottom',Math.max(8,window.innerHeight-r.top+8)+'px','important');menu.style.setProperty('width',w+'px','important');menu.style.setProperty('height',h+'px','important');});}
document.addEventListener('click',function(ev){if(ev.target&&ev.target.closest&&ev.target.closest('.up-chat-emoji-btn'))requestAnimationFrame(place)},true);window.addEventListener('resize',place);window.addEventListener('scroll',place,true);})();
(function(){if(document.getElementById('upstatus-emoji-category-fit-3316'))return;var s=document.createElement('style');s.id='upstatus-emoji-category-fit-3316';s.textContent='.up-chat-emoji-menu .up-chat-emoji-categories{display:grid!important;grid-template-columns:repeat(7,minmax(0,1fr))!important;gap:3px!important;justify-content:stretch!important;align-items:center!important;overflow:hidden!important;width:100%!important;box-sizing:border-box!important}.up-chat-emoji-menu .up-chat-emoji-categories button{width:100%!important;min-width:0!important;max-width:100%!important;flex:1 1 0!important;padding:4px 0!important;box-sizing:border-box!important}.up-chat-emoji-menu .up-chat-emoji-categories button svg{width:18px!important;height:18px!important;max-width:100%!important}';(document.head||document.documentElement).appendChild(s);})();

/* 3.3.22: resolve legacy inline timestamp CSS conflicts */
;(function(){
  if(document.getElementById('upstatus-3322-message-footer'))return;
  var st=document.createElement('style');
  st.id='upstatus-3322-message-footer';
  st.textContent=
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble.has-text:has(>.up-chat-text){display:flex!important;flex-direction:column!important;align-items:stretch!important;position:relative!important;box-sizing:border-box!important;min-width:76px!important;padding:6px 9px 7px!important;width:fit-content!important;max-width:min(86%,520px)!important;white-space:normal!important}'+
    '#upstatus-root .up-chat-item.own .up-chat-bubble.has-text:has(>.up-chat-text){display:flex!important;flex-direction:column!important;align-items:stretch!important;position:relative!important;box-sizing:border-box!important;min-width:76px!important;padding:6px 9px 7px!important;padding-bottom:7px!important;width:fit-content!important;max-width:min(86%,520px)!important;white-space:normal!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-text,#upstatus-root .up-chat-item.own .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-text{display:block!important;flex:0 1 auto!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:0!important;box-sizing:border-box!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important;line-height:1.25!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-incoming-time,#upstatus-root .up-chat-item.own .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-own-meta{position:static!important;inset:auto!important;display:flex!important;flex:0 0 auto!important;align-self:stretch!important;justify-content:flex-end!important;align-items:center!important;width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;margin:5px 0 0!important;padding:0!important;float:none!important;clear:none!important;white-space:nowrap!important;text-align:right!important;line-height:1!important;vertical-align:baseline!important;order:90!important}'+
    '#upstatus-root .up-chat-item.own .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-own-meta{gap:3px!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-meta{display:flex!important;flex:0 0 auto!important;width:100%!important;margin:0 0 2px!important}'+
    '#upstatus-root .up-chat-item:not(.own) .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-reactions,#upstatus-root .up-chat-item.own .up-chat-bubble.has-text:has(>.up-chat-text)>.up-chat-reactions{flex:0 0 auto!important;width:100%!important;order:100!important}';
  (document.head||document.documentElement).appendChild(st);

})();


/* UpStatus 3.5.1-beta.2: responsive empty-state artwork, call controls and agenda UI. */
(function upStatus351Beta2Styles(){
  if(document.getElementById('upstatus-351-beta2-styles'))return;
  var s=document.createElement('style');s.id='upstatus-351-beta2-styles';
  s.textContent=
    '#upstatus-root .up-login-update{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:4px!important;width:100%!important;min-width:0!important;overflow:hidden!important;white-space:nowrap!important;box-sizing:border-box!important}'+
    '#upstatus-root .up-login-update>div:first-child{display:flex!important;align-items:center!important;flex:1 1 auto!important;min-width:0!important;gap:4px!important;flex-wrap:nowrap!important;overflow:hidden!important;white-space:nowrap!important}'+
    '#upstatus-root .up-login-update>div:first-child>span,#upstatus-root .up-login-update>div:first-child>a{flex:0 0 auto!important;white-space:nowrap!important;font-size:8px!important}'+
    '#upstatus-root .up-login-update>div:nth-child(2){display:flex!important;align-items:center!important;gap:2px!important;flex:0 0 auto!important;white-space:nowrap!important}'+
    '#upstatus-root .up-login-update .up-update-status{display:block!important;flex:0 1 auto!important;min-width:0!important;max-width:54px!important;margin:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:7px!important}'+
    '#upstatus-root .up-login-update button{flex:0 0 auto!important;margin:0!important;padding:2px 3px!important;font-size:7.5px!important;line-height:1.15!important;white-space:nowrap!important}'+
    '#upstatus-root .up-chat-input-wrap>.up-chat-record.recording{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 34px!important;width:34px!important;height:34px!important;min-width:34px!important;box-sizing:border-box!important;padding:0!important;font-size:0!important;line-height:1!important}'+
    '#upstatus-root .up-chat-input-wrap>.up-chat-record.recording .up-chat-record-cancel-icon{display:block!important;flex:0 0 18px!important;width:18px!important;height:18px!important;max-width:18px!important;max-height:18px!important;margin:0!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute:not(.hidden),#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers:not(.hidden),#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle:not(.hidden),#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute:not(.hidden),#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers:not(.hidden),#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen:not(.hidden){display:inline-flex!important;align-items:center!important;justify-content:center!important;background:#e8eef7!important;border:1px solid #bfcee1!important;color:#263750!important;opacity:1!important;box-shadow:0 1px 3px rgba(24,39,60,.10)!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions .up-voice-join{background:#18794e!important;border-color:#18794e!important;color:#fff!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions .up-voice-mute.is-muted,#upstatus-root.up-theme-light .up-voice-actions .up-voice-speakers.is-muted,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-mute.is-muted,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-speakers.is-muted{background:#b4233d!important;border-color:#e34b62!important;color:#fff!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions .up-screen-share-toggle.is-sharing,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-screen.is-sharing{background:#16845a!important;border-color:#26a875!important;color:#fff!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions .up-voice-leave,#upstatus-root.up-theme-light .up-voice-control-bubble .up-voice-control-leave{background:#c62845!important;border-color:#e34b62!important;color:#fff!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions button svg,#upstatus-root.up-theme-light .up-voice-control-bubble button svg{display:block!important;visibility:visible!important;opacity:1!important;color:currentColor!important;pointer-events:none!important;flex:0 0 18px!important;width:18px!important;height:18px!important;max-width:100%!important;max-height:100%!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions button:focus-visible,#upstatus-root.up-theme-light .up-voice-control-bubble button:focus-visible{outline:2px solid #2563eb!important;outline-offset:2px!important}'+
    '#upstatus-root.up-theme-light .up-voice-actions button:hover,#upstatus-root.up-theme-light .up-voice-control-bubble button:hover{filter:brightness(.97)!important}'+
    '#upstatus-agenda{position:absolute!important;right:0!important;bottom:55px!important;width:365px!important;max-width:calc(100vw - 32px)!important;height:520px!important;max-height:calc(100vh - 79px)!important;min-width:320px!important;min-height:420px!important;box-sizing:border-box!important;padding:14px!important;overflow:auto!important;display:flex!important;flex-direction:column!important;gap:12px!important;background:#182130!important;color:#edf2fb!important;border:1px solid #354258!important;border-radius:16px!important;box-shadow:0 16px 42px #000b!important;z-index:110!important}'+
    '#upstatus-agenda.hidden{display:none!important}'+
    '.up-agenda-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;flex:0 0 auto!important}'+
    '.up-agenda-head>div{display:flex!important;flex-direction:column!important;gap:2px!important;min-width:0!important}'+
    '.up-agenda-head b{font-size:15px!important;font-weight:850!important}'+
    '.up-agenda-head small{font-size:10px!important;color:#91a2ba!important}'+
    '.up-agenda-close{border:0!important;border-radius:7px!important;padding:7px 9px!important;background:#273247!important;color:#dbe5f5!important;cursor:pointer!important}'+
    '.up-agenda-section{display:flex!important;flex-direction:column!important;gap:6px!important;padding:10px!important;border:1px solid #344158!important;border-radius:10px!important;background:#111722!important;min-width:0!important}'+
    '.up-agenda-section-title{display:flex!important;flex-direction:column!important;gap:2px!important;font-size:12px!important;font-weight:800!important}'+
    '.up-agenda-section-title span{font-size:9px!important;font-weight:400!important;color:#8798b1!important}'+
    '.up-agenda-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;min-width:0!important;padding:5px 0!important}'+
    '.up-agenda-person,.up-agenda-time{font-size:11px!important;font-weight:700!important;color:#dce6f5!important;min-width:0!important}'+
    '.up-agenda-person small{font-size:9px!important;color:#87a9df!important;font-weight:500!important}'+
    '.up-agenda-row select{width:142px!important;max-width:55%!important;min-width:0!important;height:32px!important;padding:5px 8px!important;border:1px solid #40516c!important;border-radius:7px!important;background:#202d40!important;color:#e7eef9!important;font:11px Segoe UI,Arial,sans-serif!important;box-sizing:border-box!important}'+
    '.up-agenda-row select:disabled{opacity:.72!important;cursor:not-allowed!important;background:#1a2433!important;color:#a9b5c8!important}'+
    '.up-agenda-permissions{font-size:10px!important;color:#92a3bc!important;line-height:1.4!important;padding:2px 2px 0!important}'+
    '.up-agenda-message{font-size:10px!important;color:#74d8a2!important;min-height:14px!important}'+
    '.up-agenda-message.error{color:#ff9aaa!important}'+
    '#upstatus-root.up-theme-light #upstatus-agenda{background:#f7faff!important;color:#1e293b!important;border-color:#c7d5e5!important;box-shadow:0 16px 42px rgba(15,23,42,.2)!important}'+
    '#upstatus-root.up-theme-light .up-agenda-close{background:#e5edf7!important;color:#334155!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section{background:#fff!important;border-color:#d2ddea!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-title{color:#1e293b!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-title span,#upstatus-root.up-theme-light .up-agenda-head small,#upstatus-root.up-theme-light .up-agenda-permissions{color:#64748b!important}'+
    '#upstatus-root.up-theme-light .up-agenda-person,#upstatus-root.up-theme-light .up-agenda-time{color:#334155!important}'+
    '#upstatus-root.up-theme-light .up-agenda-row select{background:#f1f5f9!important;color:#1e293b!important;border-color:#cbd5e1!important}'+
    '#upstatus-root.up-theme-light .up-agenda-row select:disabled{background:#f8fafc!important;color:#94a3b8!important}'+
    '@media(max-width:420px){#upstatus-agenda{width:calc(100vw - 20px)!important;right:-5px!important;padding:11px!important}.up-agenda-section{padding:8px!important}.up-agenda-row select{width:130px!important}}'+
    '#upstatus-agenda{gap:10px!important;padding:15px!important;background:linear-gradient(155deg,#1d2b40 0%,#172131 48%,#121b29 100%)!important;border:1px solid #3a4d68!important;border-radius:18px!important;box-shadow:0 20px 48px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.035)!important}'+
    '.up-agenda-topline{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;min-width:0!important}'+
    '.up-agenda-eyebrow{display:flex!important;align-items:center!important;gap:6px!important;font-size:8px!important;font-weight:850!important;letter-spacing:1.25px!important;color:#8ea4c2!important}'+
    '.up-agenda-eyebrow i{width:4px!important;height:4px!important;border-radius:50%!important;background:#6e9ff0!important;box-shadow:0 0 8px rgba(110,159,240,.55)!important}'+
    '.up-agenda-week-chip{display:inline-flex!important;align-items:center!important;gap:5px!important;max-width:65%!important;padding:5px 8px!important;border:1px solid #394b64!important;border-radius:999px!important;background:#202e43!important;color:#c0cfe3!important;font-size:9px!important;font-weight:700!important;white-space:nowrap!important}'+
    '.up-agenda-week-chip svg{width:12px!important;height:12px!important;color:#8bb5ff!important;flex:0 0 12px!important}'+
    '.up-agenda-head{padding:1px 0 10px!important;border-bottom:1px solid rgba(124,149,181,.18)!important}'+
    '.up-agenda-head-main{display:flex!important;align-items:center!important;gap:10px!important;min-width:0!important}'+
    '.up-agenda-title-mark{display:flex!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;flex:0 0 36px!important;border:1px solid rgba(143,181,242,.28)!important;border-radius:11px!important;background:linear-gradient(145deg,#2d4b75,#24364e)!important;color:#a8caff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)!important}'+
    '.up-agenda-title-mark svg{width:19px!important;height:19px!important}'+
    '.up-agenda-head b{font-size:16px!important;letter-spacing:-.25px!important;color:#f0f5ff!important}'+
    '.up-agenda-head small{font-size:10px!important;color:#9eafc7!important;text-transform:capitalize!important}'+
    '.up-agenda-close{display:flex!important;align-items:center!important;justify-content:center!important;width:29px!important;height:29px!important;padding:0!important;border:1px solid #394a60!important;border-radius:9px!important;background:#253348!important;color:#aebed3!important;font-size:20px!important;line-height:1!important;transition:background .16s ease,border-color .16s ease,color .16s ease!important}'+
    '.up-agenda-close:hover{background:#34465f!important;border-color:#58739a!important;color:#fff!important}'+
    '.up-agenda-section{position:relative!important;gap:8px!important;padding:11px 12px!important;border:1px solid #33445b!important;border-radius:13px!important;background:linear-gradient(145deg,rgba(29,42,60,.98),rgba(22,32,46,.98))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important;overflow:hidden!important}'+
    '.up-agenda-section:before{content:""!important;position:absolute!important;left:0!important;top:12px!important;bottom:12px!important;width:3px!important;border-radius:0 4px 4px 0!important;background:#638fd0!important;opacity:.9!important}'+
    '.up-agenda-section-training:before{background:#43a99a!important}'+
    '.up-agenda-section-aulao{border-color:#475372!important;background:linear-gradient(145deg,rgba(39,47,70,.98),rgba(24,34,52,.98))!important}'+
    '.up-agenda-section-aulao:before{background:#9a86e8!important}'+
    '.up-agenda-section-head{display:flex!important;align-items:center!important;gap:8px!important;min-width:0!important;margin-bottom:2px!important}'+
    '.up-agenda-section-icon{display:flex!important;align-items:center!important;justify-content:center!important;width:29px!important;height:29px!important;flex:0 0 29px!important;border:1px solid #3b506b!important;border-radius:9px!important;background:#25374e!important;color:#9dc1f7!important}'+
    '.up-agenda-section-icon svg{width:15px!important;height:15px!important}'+
    '.up-agenda-section-training .up-agenda-section-icon{background:#203d40!important;border-color:#31595a!important;color:#8dd2c5!important}'+
    '.up-agenda-section-aulao .up-agenda-section-icon{background:#373451!important;border-color:#514c78!important;color:#c2b6ff!important}'+
    '.up-agenda-section-title{display:flex!important;flex:1 1 auto!important;flex-direction:column!important;gap:2px!important;min-width:0!important;color:#e9f0fb!important}'+
    '.up-agenda-section-title b{font-size:11px!important;font-weight:850!important;letter-spacing:.1px!important}'+
    '.up-agenda-section-title small{font-size:9px!important;font-weight:450!important;line-height:1.35!important;color:#93a5bd!important}'+
    '.up-agenda-section-tag{flex:0 0 auto!important;padding:4px 6px!important;border:1px solid #3b506a!important;border-radius:999px!important;background:#26384f!important;color:#a9c7f3!important;font-size:7px!important;font-weight:850!important;letter-spacing:.65px!important}'+
    '.up-agenda-weekly-tag{border-color:#514b77!important;background:#332f50!important;color:#c4b9ff!important}'+
    '.up-agenda-row{padding:7px 0!important;border-top:1px solid rgba(120,145,176,.12)!important}'+
    '.up-agenda-row:first-of-type{border-top:0!important}'+
    '.up-agenda-person,.up-agenda-time{font-size:10px!important;font-weight:750!important;color:#dce7f7!important}'+
    '.up-agenda-person small{display:inline-flex!important;align-items:center!important;margin-left:4px!important;padding:2px 5px!important;border-radius:999px!important;background:#263f5e!important;color:#a8cbff!important;font-size:8px!important;font-weight:750!important;text-transform:uppercase!important;letter-spacing:.3px!important}'+
    '.up-agenda-row select{width:148px!important;height:31px!important;padding:5px 9px!important;border:1px solid #40536d!important;border-radius:8px!important;background:#202f44!important;color:#edf4ff!important;font-size:10px!important;font-weight:650!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important;transition:border-color .15s ease,background .15s ease!important}'+
    '.up-agenda-row select:not(:disabled):hover{border-color:#7298ca!important;background:#263b55!important}'+
    '.up-agenda-row select:focus-visible{outline:2px solid #76a8f0!important;outline-offset:2px!important;border-color:#8db7f7!important}'+
    '.up-agenda-row select:disabled{opacity:.76!important;cursor:not-allowed!important;background:#1b293a!important;color:#aab8cb!important;border-style:dashed!important}'+
    '.up-agenda-weekly-note{padding:8px 9px!important;border:1px solid rgba(147,132,220,.2)!important;border-radius:9px!important;background:rgba(107,91,168,.12)!important;color:#bbc5da!important;font-size:9px!important;line-height:1.45!important}'+
    '.up-agenda-weekly-note b{color:#d7ccff!important;font-weight:800!important}'+
    '.up-agenda-permissions{padding:8px 10px!important;border:1px solid rgba(116,144,179,.2)!important;border-radius:10px!important;background:rgba(41,59,82,.42)!important;color:#aebdd1!important;font-size:9px!important;line-height:1.45!important}'+
    '.up-agenda-message{font-size:9px!important;min-height:12px!important;padding-left:2px!important}'+
    '#upstatus-root.up-theme-light #upstatus-agenda{background:linear-gradient(155deg,#f8fbff,#edf3fb)!important;border-color:#c9d7e8!important;box-shadow:0 20px 48px rgba(26,46,76,.2)!important}'+
    '#upstatus-root.up-theme-light .up-agenda-eyebrow{color:#647b98!important}'+
    '#upstatus-root.up-theme-light .up-agenda-week-chip{background:#e8eff9!important;border-color:#d0dcec!important;color:#526b8b!important}'+
    '#upstatus-root.up-theme-light .up-agenda-head{border-bottom-color:#dce5f0!important}'+
    '#upstatus-root.up-theme-light .up-agenda-title-mark{background:linear-gradient(145deg,#e0edff,#cfdef3)!important;border-color:#c2d5f0!important;color:#416a9e!important}'+
    '#upstatus-root.up-theme-light .up-agenda-head b{color:#1e344f!important}'+
    '#upstatus-root.up-theme-light .up-agenda-close{background:#edf2f8!important;border-color:#d1dce9!important;color:#52657f!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section{background:linear-gradient(145deg,#fff,#f7faff)!important;border-color:#d8e2ef!important;box-shadow:0 3px 10px rgba(39,64,99,.04)!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-aulao{background:linear-gradient(145deg,#fbfaff,#f5f2ff)!important;border-color:#ded8f5!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-title{color:#263c59!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-title small{color:#6b7c94!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-icon{background:#edf4fd!important;border-color:#d7e4f4!important;color:#4b78b3!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-training .up-agenda-section-icon{background:#e9f7f4!important;border-color:#cdeae4!important;color:#287e73!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-aulao .up-agenda-section-icon{background:#f0edff!important;border-color:#dfd9fb!important;color:#6b5aaa!important}'+
    '#upstatus-root.up-theme-light .up-agenda-section-tag{background:#edf3fb!important;border-color:#d8e3f0!important;color:#5a7292!important}'+
    '#upstatus-root.up-theme-light .up-agenda-weekly-tag{background:#f0edff!important;border-color:#ded7fa!important;color:#6d5aa8!important}'+
    '#upstatus-root.up-theme-light .up-agenda-row{border-top-color:#e8eef5!important}'+
    '#upstatus-root.up-theme-light .up-agenda-person,#upstatus-root.up-theme-light .up-agenda-time{color:#334a68!important}'+
    '#upstatus-root.up-theme-light .up-agenda-person small{background:#e5effb!important;color:#4771a6!important}'+
    '#upstatus-root.up-theme-light .up-agenda-row select{background:#f7faff!important;color:#2b4260!important;border-color:#d3dfed!important}'+
    '#upstatus-root.up-theme-light .up-agenda-row select:disabled{background:#f0f4f9!important;color:#8293aa!important}'+
    '#upstatus-root.up-theme-light .up-agenda-weekly-note{background:#f3f0ff!important;border-color:#e2dcfa!important;color:#655e86!important}'+
    '#upstatus-root.up-theme-light .up-agenda-weekly-note b{color:#51417f!important}'+
    '#upstatus-root.up-theme-light .up-agenda-permissions{background:#f1f5fa!important;border-color:#dce5ef!important;color:#61738a!important}'+
    '@media(max-width:420px){.up-agenda-week-chip{font-size:8px!important}.up-agenda-section{padding:9px 10px!important}.up-agenda-row select{width:130px!important}}';
  (document.head||document.documentElement).appendChild(s);
})();

/* Keep the Sale Smartly waiting artwork in normal document flow beside its empty-state message. */
(function upStatusBeta2EmptyArtworkLayout(){
  var style=document.createElement('style');
  style.textContent=
    '.upstatus-351-empty-layout{position:relative!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:12px!important;max-width:100%!important;min-width:0!important;overflow:hidden!important;box-sizing:border-box!important;isolation:isolate!important}'+
    '.upstatus-351-empty-art-wrap{position:relative!important;inset:auto!important;transform:none!important;display:flex!important;align-items:center!important;justify-content:center!important;flex:0 1 auto!important;width:min(76%,320px)!important;max-width:calc(100% - 16px)!important;max-height:min(34vh,260px)!important;margin:0 auto!important;overflow:hidden!important;pointer-events:none!important;z-index:0!important;box-sizing:border-box!important}'+
    '.upstatus-351-empty-art{position:relative!important;inset:auto!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;transform:none!important;display:block!important;max-width:100%!important;max-height:min(34vh,260px)!important;width:auto!important;height:auto!important;object-fit:contain!important;pointer-events:none!important;z-index:0!important;box-sizing:border-box!important}'+
    '.upstatus-351-empty-layout .session-detail__empty-text{position:relative!important;inset:auto!important;transform:none!important;display:block!important;max-width:100%!important;min-width:0!important;margin:0 auto!important;white-space:normal!important;overflow-wrap:anywhere!important;z-index:1!important;box-sizing:border-box!important}';
  (document.head||document.documentElement).appendChild(style);
  function findGif(node){
    if(!node||node.nodeType!==1)return false;
    var tag=String(node.tagName||'').toLowerCase();
    var src=String(node.currentSrc||node.src||node.getAttribute('src')||'');
    if((tag==='img'||tag==='video'||tag==='canvas')&&(/\.gif(?:[?#]|$)/i.test(src)||tag!=='img'))return true;
    try{var bg=getComputedStyle(node).backgroundImage;if(bg&&bg!=='none'&&/\.gif(?:[?#]|\))/i.test(bg))return true;}catch(e){}
    return false;
  }
  function bind(){
    var textNode=document.querySelector('.session-detail__empty-text');
    if(!textNode)return;
    var ancestors=[],node=textNode.parentElement;
    for(var depth=0;node&&depth<8;depth++,node=node.parentElement){ancestors.push(node);}
    var image=null,container=null;
    for(var i=0;i<ancestors.length&&!image;i++){
      var candidateNodes=ancestors[i].querySelectorAll('img,video,canvas,[style*="background"]');
      for(var j=0;j<candidateNodes.length;j++){
        var candidate=candidateNodes[j];
        if(candidate===textNode||candidate.contains(textNode)||candidate.closest('button,a,[contenteditable="true"]'))continue;
        if(!findGif(candidate))continue;
        var rect=candidate.getBoundingClientRect();
        if(rect.width<24||rect.height<24)continue;
        image=candidate;container=ancestors[i];break;
      }
    }
    if(!image||!container)return;
    var common=image.parentElement;
    while(common&&common!==container&&!common.contains(textNode))common=common.parentElement;
    if(!common||!common.contains(textNode))common=container;
    common.classList.add('upstatus-351-empty-layout');
    var wrap=image.parentElement;
    if(wrap&&wrap!==common&&!wrap.contains(textNode)){
      wrap.classList.add('upstatus-351-empty-art-wrap');
    }
    image.classList.add('upstatus-351-empty-art');
    textNode.style.setProperty('pointer-events','auto','important');
  }
  var queued=false;
  function schedule(){if(queued)return;queued=true;setTimeout(function(){queued=false;try{bind();}catch(e){}},80);}
  if(typeof MutationObserver!=='undefined'&&document.documentElement){
    var observer=new MutationObserver(schedule);
    observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','style','class']});
  }
  bind();
})();



/* 3.5.3-beta.2: keep the agenda attached to the viewport and readable on narrow/short windows. */
(function upStatusBeta2AgendaViewportLayout(){
  var id='upstatus-beta2-agenda-viewport-layout';
  if(document.getElementById(id))return;
  var style=document.createElement('style');
  style.id=id;
  style.textContent=
    '#upstatus-root #upstatus-agenda{position:fixed!important;left:auto!important;top:auto!important;right:16px!important;bottom:80px!important;width:min(365px,calc(100vw - 32px))!important;max-width:calc(100vw - 32px)!important;height:min(520px,calc(100dvh - 112px))!important;max-height:calc(100dvh - 112px)!important;min-width:0!important;min-height:0!important;box-sizing:border-box!important;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain!important}'+
    '#upstatus-root .up-agenda-head>div.up-agenda-head-main{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;min-width:0!important}'+
    '#upstatus-root .up-agenda-head-main>div{display:flex!important;flex:1 1 auto!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:2px!important;min-width:0!important}'+
    '#upstatus-root .up-agenda-head-main>div b,#upstatus-root .up-agenda-head-main>div small{display:block!important;max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important}'+
    '#upstatus-root #upstatus-agenda .up-agenda-topline,#upstatus-root #upstatus-agenda .up-agenda-head,#upstatus-root #upstatus-agenda .up-agenda-section,#upstatus-root #upstatus-agenda .up-agenda-permissions,#upstatus-root #upstatus-agenda .up-agenda-message{flex-shrink:0!important}'+
    '@media(max-width:480px){#upstatus-root #upstatus-agenda{right:12px!important;bottom:80px!important;width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;height:calc(100dvh - 104px)!important;max-height:calc(100dvh - 104px)!important;padding:12px!important;gap:9px!important}}'+
    '@media(max-height:600px){#upstatus-root #upstatus-agenda{bottom:72px!important;height:calc(100dvh - 88px)!important;max-height:calc(100dvh - 88px)!important;padding:10px!important;gap:8px!important}}';
  (document.head||document.documentElement).appendChild(style);
})();

(function upStatus361UnreadHalo(){
  if(document.getElementById('upstatus-361-unread-halo'))return;
  function install(){
    if(document.getElementById('upstatus-361-unread-halo'))return;
    var style=document.createElement('style');style.id='upstatus-361-unread-halo';
    style.textContent=
      '#upstatus-bubble{isolation:isolate!important}'+
      '#upstatus-bubble.has-unread-notification::before{content:"";position:absolute;inset:-10px;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(circle,rgba(244,43,65,.46) 0%,rgba(244,43,65,.24) 42%,rgba(244,43,65,0) 74%);filter:blur(3px);opacity:.72;transform:scale(.94);animation:upStatus361UnreadGlow 2.4s ease-in-out infinite}'+
      '@keyframes upStatus361UnreadGlow{0%,100%{opacity:.48;transform:scale(.94)}50%{opacity:.92;transform:scale(1.08)}}'+
      '@media(prefers-reduced-motion:reduce){#upstatus-bubble.has-unread-notification::before{animation:none;opacity:.66}}';
    (document.head||document.documentElement).appendChild(style);
  }
  if(document.head)install();else document.addEventListener('DOMContentLoaded',install,{once:true});
})();


/* 3.6.2-beta.2: deterministic order for minimized voice-call controls. */
(function upStatus362VoiceControlOrder(){
  var styleId='upstatus-voice-control-order-fix-beta2';
  function apply(){
    // Remove the beta.1 style block so an older order declaration cannot win.
    var legacy=document.getElementById('upstatus-voice-control-order-fix');
    if(legacy)legacy.remove();

    if(!document.getElementById(styleId)){
      var style=document.createElement('style');
      style.id=styleId;
      style.textContent=
        '#upstatus-root .up-voice-control-bubble{display:flex!important;flex-direction:row!important;direction:ltr!important}'+
        '#upstatus-root .up-voice-control-bubble>.up-voice-control-settings{order:2147483646!important}'+
        '#upstatus-root .up-voice-control-bubble>.up-voice-control-leave{order:2147483647!important}';
      (document.head||document.documentElement).appendChild(style);
    }

    // Keep the existing button nodes and handlers; only repair their sequence.
    var root=document.getElementById('upstatus-root');
    var bubble=root&&root.querySelector('.up-voice-control-bubble');
    if(!bubble)return;
    var gear=bubble.querySelector('.up-voice-control-settings');
    var leave=bubble.querySelector('.up-voice-control-leave');
    if(gear&&leave&&gear.parentElement===bubble&&leave.parentElement===bubble&&gear.nextElementSibling!==leave){
      bubble.insertBefore(gear,leave);
    }
  }
  if(document.documentElement)apply();
  else document.addEventListener('DOMContentLoaded',apply,{once:true});
})();


/* 3.6.2-beta.3: swap the audio-settings gear with hang-up in the visible call card. */
(function upStatus362VoiceActionsOrder(){
  function apply(){
    var root=document.getElementById('upstatus-root');
    if(!root)return;
    root.querySelectorAll('.up-voice-actions').forEach(function(actions){
      var gear=actions.querySelector(':scope > .up-voice-device-settings');
      var leave=actions.querySelector(':scope > .up-voice-leave');
      if(!gear||!leave)return;
      // Preserve the actual button nodes and handlers. Only move the gear
      // immediately before hang-up, leaving every other control untouched.
      if(gear.parentElement===actions&&leave.parentElement===actions&&gear.nextElementSibling!==leave){
        actions.insertBefore(gear,leave);
      }
    });
  }
  apply();
  var root=document.getElementById('upstatus-root');
  if(root&&typeof MutationObserver!=='undefined'){
    var observer=new MutationObserver(apply);
    observer.observe(root,{childList:true,subtree:true});
  }else if(document.documentElement){
    document.addEventListener('DOMContentLoaded',apply,{once:true});
  }
})();
