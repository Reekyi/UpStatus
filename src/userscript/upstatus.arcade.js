// UpStatus Arcade beta: secret launcher, lobby and multiplayer Tic-Tac-Toe.
var upArcadeState={panel:null,indicator:null,content:null,room:null,roomId:(GM_getValue(key+'arcade_room_owner','')&&GM_getValue(key+'arcade_room_owner','')!==member)?'':(GM_getValue(key+'arcade_room','')||''),lobbyChannel:null,roomChannel:null,boundRoomId:'',channelClient:null,titleClicks:0,titleClickTimer:null,loading:false,recovering:false};
function upArcadeEsc(value){return String(value==null?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function upArcadeRememberRoom(id){upArcadeState.roomId=id||'';try{GM_setValue(key+'arcade_room',upArcadeState.roomId);GM_setValue(key+'arcade_room_owner',id?member:'');}catch(e){}upArcadeUpdateIndicator();}
function upArcadeUpdateIndicator(){
  var s=upArcadeState,r=s.room;
  if(!s.indicator)return;
  if(!s.roomId){s.indicator.classList.add('up-arcade-hidden');return;}
  if(!r){s.indicator.textContent='🎮 Recuperando partida...';s.indicator.classList.remove('up-arcade-hidden');return;}
  var total=Array.isArray(r.players)?r.players.length:0;
  s.indicator.textContent='🎮 Partida em andamento • '+total+'/2';
  s.indicator.classList.remove('up-arcade-hidden');
}
function upArcadeMinimize(){
  var s=upArcadeState;
  if(!s.panel)return;
  s.panel.classList.add('up-arcade-hidden');
  document.removeEventListener('pointerdown',upArcadeOutsidePointer,true);
}
function upArcadeOutsidePointer(event){
  var s=upArcadeState;
  if(!s.panel||s.panel.classList.contains('up-arcade-hidden'))return;
  if(s.panel.contains(event.target)||(s.indicator&&s.indicator.contains(event.target)))return;
  upArcadeMinimize();
}
function upArcadeShow(){
  var s=upArcadeState;
  if(!s.panel)return;
  s.panel.classList.remove('up-arcade-hidden');
  document.removeEventListener('pointerdown',upArcadeOutsidePointer,true);
  document.addEventListener('pointerdown',upArcadeOutsidePointer,true);
  if(s.roomId)upArcadeLoadRoom();else upArcadeLoadLobby();
}
function upArcadeOpen(){upArcadeInit();upArcadeShow();}
function upArcadeEnsureRealtime(){
  if(!realtimeClient&&token&&typeof startRealtime==='function')startRealtime();
  if(realtimeClient)upArcadeBindRealtime();
}
function upArcadeBindRealtime(){
  var s=upArcadeState,client=realtimeClient;
  if(!client||s.channelClient===client)return;
  if(s.channelClient){
    try{if(s.lobbyChannel)s.channelClient.removeChannel(s.lobbyChannel);if(s.roomChannel)s.channelClient.removeChannel(s.roomChannel);}catch(e){}
  }
  s.channelClient=client;s.lobbyChannel=null;s.roomChannel=null;s.boundRoomId='';
  s.lobbyChannel=client.channel('upstatus-arcade-lobby')
    .on('broadcast',{event:'room_changed'},function(){if(s.panel&&!s.panel.classList.contains('up-arcade-hidden')&&!s.roomId)upArcadeLoadLobby();})
    .subscribe();
  if(s.roomId)upArcadeBindRoom(s.roomId);
}
function upArcadeBindRoom(id){
  var s=upArcadeState;
  if(!realtimeClient){upArcadeEnsureRealtime();return;}
  if(s.roomChannel&&s.boundRoomId===id)return;
  if(s.roomChannel){try{realtimeClient.removeChannel(s.roomChannel);}catch(e){}s.roomChannel=null;}
  s.roomChannel=realtimeClient.channel('upstatus-arcade-room:'+id)
    .on('broadcast',{event:'room_changed'},function(){upArcadeLoadRoom();})
    .subscribe();
}
function upArcadeRecover(){
  var s=upArcadeState;
  if(!token||!s.roomId||s.recovering)return;
  s.recovering=true;
  api('GET','/api/arcade/rooms/'+encodeURIComponent(s.roomId)).then(function(result){
    s.room=result.room||null;
    upArcadeBindRealtime();upArcadeBindRoom(s.roomId);upArcadeUpdateIndicator();
    if(s.panel&&!s.panel.classList.contains('up-arcade-hidden'))upArcadeRenderRoom();
  }).catch(function(error){s.room=null;upArcadeUpdateIndicator();if(s.panel&&!s.panel.classList.contains('up-arcade-hidden'))upArcadeShowError(error.message||'Não foi possível recuperar a partida.');}).finally(function(){s.recovering=false;});
}
function upArcadeInit(){
  var s=upArcadeState;
  if(!token||!chat||!chat.querySelector('.up-chat-compose'))return;
  if(!s.panel){
    var style=document.getElementById('upstatus-arcade-style');
    if(!style){
      style=document.createElement('style');style.id='upstatus-arcade-style';
      style.textContent='.up-arcade-hidden{display:none!important}#upstatus-chat .up-arcade-panel{width:100%;max-height:310px;overflow:auto;margin:0 0 9px;padding:10px;border:1px solid #33445e;border-radius:13px;background:linear-gradient(145deg,#1a2638,#121b29);box-shadow:0 8px 24px #0004;color:#edf4ff;font:12px Segoe UI,Arial,sans-serif}#upstatus-chat .up-arcade-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px}#upstatus-chat .up-arcade-brand{font-size:11px;font-weight:850;letter-spacing:1.4px;color:#9ebcff}#upstatus-chat .up-arcade-sub{display:block;margin-top:2px;color:#8698b2;font-size:10px;font-weight:500;letter-spacing:0}#upstatus-chat .up-arcade-panel button,#upstatus-chat .up-arcade-panel select{font:inherit}#upstatus-chat .up-arcade-close{width:27px;height:27px;border:1px solid #3a4a63;border-radius:8px;background:#202d40;color:#dce8f9;font-size:18px;line-height:1}#upstatus-chat .up-arcade-actions{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:8px 0}#upstatus-chat .up-arcade-btn{padding:7px 10px;border:1px solid #405575;border-radius:8px;background:#263853;color:#eaf2ff;cursor:pointer}#upstatus-chat .up-arcade-btn.primary{border-color:#4d81ff;background:#3268e8;color:white;font-weight:750}#upstatus-chat .up-arcade-btn:disabled{opacity:.45;cursor:not-allowed}#upstatus-chat .up-arcade-select{min-width:130px;max-width:100%;padding:7px 9px;border:1px solid #405575;border-radius:8px;background:#101a29;color:#eaf2ff}#upstatus-chat .up-arcade-muted{color:#8fa0b8;font-size:11px}#upstatus-chat .up-arcade-list{display:grid;gap:6px;margin-top:8px}#upstatus-chat .up-arcade-room-card{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 9px;border:1px solid #30415a;border-radius:9px;background:#172438}#upstatus-chat .up-arcade-room-copy{min-width:0;display:grid;gap:3px}#upstatus-chat .up-arcade-room-copy strong{font-size:11px}#upstatus-chat .up-arcade-room-copy span{color:#91a3bc;font-size:10px}#upstatus-chat .up-arcade-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(210px,100%);margin:11px auto}#upstatus-chat .up-arcade-cell{aspect-ratio:1;border:1px solid #405675;border-radius:10px;background:#202e43;color:#fff;font-size:30px;font-weight:850;cursor:pointer}#upstatus-chat .up-arcade-cell:disabled{cursor:default;opacity:.94}#upstatus-chat .up-arcade-status{text-align:center;color:#d5e2f5;font-size:11px;min-height:18px;margin:8px 0}#upstatus-chat .up-arcade-footer{display:flex;justify-content:center;gap:8px;margin-top:8px}#upstatus-chat .up-arcade-indicator{display:block;width:100%;margin:0 0 7px;padding:6px 9px;border:1px solid #3a5275;border-radius:8px;background:#1b2c45;color:#bad0ff;text-align:left;font-size:11px;cursor:pointer}#upstatus-chat .up-history-title{cursor:default}#upstatus-chat .up-history-title.up-arcade-secret{cursor:pointer}#upstatus-chat .up-arcade-error{color:#ff9eaa;margin:6px 0;font-size:10px}#upstatus-chat .up-arcade-success{color:#7de4ab;margin:6px 0;font-size:10px}';
      document.head.appendChild(style);
    }
    s.panel=document.createElement('section');s.panel.className='up-arcade-panel up-arcade-hidden';s.panel.setAttribute('aria-label','UpStatus Arcade');
    s.panel.innerHTML='<div class="up-arcade-head"><div><div class="up-arcade-brand">UPSTATUS ARCADE<span class="up-arcade-sub">Mini jogos da equipe</span></div></div><button type="button" class="up-arcade-close" data-arcade-action="minimize" aria-label="Minimizar Arcade" title="Minimizar">×</button></div><div class="up-arcade-content"></div>';
    s.content=s.panel.querySelector('.up-arcade-content');
    var compose=chat.querySelector('.up-chat-compose');
    compose.insertBefore(s.panel,compose.firstChild);
    s.indicator=document.createElement('button');s.indicator.type='button';s.indicator.className='up-arcade-indicator up-arcade-hidden';s.indicator.addEventListener('click',function(){upArcadeShow();});
    var inputWrap=compose.querySelector('.up-chat-input-wrap');if(inputWrap)compose.insertBefore(s.indicator,inputWrap);
    s.panel.addEventListener('click',upArcadeClick);
  }
  var title=chat.querySelector('.up-history-title');
  if(title&&!title.getAttribute('data-arcade-secret')){
    title.setAttribute('data-arcade-secret','1');title.classList.add('up-arcade-secret');
    title.addEventListener('click',function(){
      s.titleClicks++;
      if(s.titleClickTimer)clearTimeout(s.titleClickTimer);
      if(s.titleClicks>=5){s.titleClicks=0;upArcadeOpen();return;}
      s.titleClickTimer=setTimeout(function(){s.titleClicks=0;},1600);
    });
  }
  upArcadeUpdateIndicator();upArcadeEnsureRealtime();
  if(s.roomId&&!s.room)upArcadeRecover();
}
function upArcadeClick(event){
  var button=event.target.closest('[data-arcade-action],[data-arcade-move]');
  if(!button)return;
  event.preventDefault();event.stopPropagation();
  var action=button.getAttribute('data-arcade-action'),id=button.getAttribute('data-id')||'';
  if(action==='minimize'){upArcadeMinimize();return;}
  if(action==='create-public'){upArcadeCreate('public','');return;}
  if(action==='create-private'){
    var select=upArcadeState.panel.querySelector('.up-arcade-invitee'),invitee=select&&select.value||'';
    if(!invitee){upArcadeShowError('Escolha quem receberá o convite.');return;}
    upArcadeCreate('private',invitee);return;
  }
  if(action==='join'){upArcadeJoin(id);return;}
  if(action==='accept'){upArcadeJoin(id);return;}
  if(action==='decline'){upArcadeDecline(id);return;}
  if(action==='open'){upArcadeRememberRoom(id);upArcadeLoadRoom();return;}
  if(action==='leave'){upArcadeLeave();return;}
  if(button.hasAttribute('data-arcade-move')){upArcadeMove(Number(button.getAttribute('data-arcade-move')));return;}
}
function upArcadeShowError(message){
  var content=upArcadeState.content;if(!content)return;
  var box=content.querySelector('.up-arcade-error');if(!box){box=document.createElement('div');box.className='up-arcade-error';content.appendChild(box);}box.textContent=message;
}
function upArcadeSetRoom(room){
  if(!room)return;
  upArcadeState.room=room;upArcadeRememberRoom(room.id);upArcadeEnsureRealtime();upArcadeBindRoom(room.id);
  if(upArcadeState.panel&&!upArcadeState.panel.classList.contains('up-arcade-hidden'))upArcadeRenderRoom();
}
function upArcadeCreate(visibility,invitee){
  var body={visibility:visibility,invitee:invitee};
  api('POST','/api/arcade/rooms',body).then(function(result){upArcadeSetRoom(result.room);}).catch(function(error){upArcadeShowError(error.message||'Não foi possível criar a sala.');});
}
function upArcadeJoin(id){
  api('POST','/api/arcade/rooms/'+encodeURIComponent(id)+'/join',{}).then(function(result){upArcadeSetRoom(result.room);}).catch(function(error){upArcadeShowError(error.message||'Não foi possível entrar na sala.');});
}
function upArcadeDecline(id){
  api('POST','/api/arcade/rooms/'+encodeURIComponent(id)+'/decline',{}).then(function(){upArcadeLoadLobby();}).catch(function(error){upArcadeShowError(error.message||'Não foi possível recusar o convite.');});
}
function upArcadeMove(index){
  var room=upArcadeState.room;if(!room||!Number.isInteger(index))return;
  api('POST','/api/arcade/rooms/'+encodeURIComponent(room.id)+'/move',{index:index}).then(function(result){upArcadeSetRoom(result.room);}).catch(function(error){upArcadeShowError(error.message||'Jogada não permitida.');upArcadeLoadRoom();});
}
function upArcadeLeave(){
  var id=upArcadeState.roomId;if(!id)return;
  api('POST','/api/arcade/rooms/'+encodeURIComponent(id)+'/leave',{}).then(function(){
      var s=upArcadeState;
      if(s.roomChannel&&realtimeClient){try{realtimeClient.removeChannel(s.roomChannel);}catch(e){}s.roomChannel=null;s.boundRoomId='';}
      s.room=null;upArcadeRememberRoom('');upArcadeRenderLobby();
    }).catch(function(error){upArcadeShowError(error.message||'Não foi possível sair da partida.');});
}
function upArcadeLoadRoom(){
  var s=upArcadeState,id=s.roomId;if(!id)return;
  api('GET','/api/arcade/rooms/'+encodeURIComponent(id)).then(function(result){
    upArcadeSetRoom(result.room);
    if(s.panel&&!s.panel.classList.contains('up-arcade-hidden'))upArcadeRenderRoom();
  }).catch(function(error){s.room=null;upArcadeUpdateIndicator();if(s.panel&&!s.panel.classList.contains('up-arcade-hidden'))upArcadeShowError(error.message||'Não foi possível recuperar a partida.');});
}
function upArcadeLoadLobby(){
  var s=upArcadeState;if(!s.content)return;
  s.content.innerHTML='<div class="up-arcade-muted">Escolha uma sala ou crie uma nova. A primeira versão traz Jogo da Velha multiplayer.</div><div class="up-arcade-actions"><button type="button" class="up-arcade-btn primary" data-arcade-action="create-public">Criar sala pública</button></div><div class="up-arcade-actions"><select class="up-arcade-select up-arcade-invitee" aria-label="Colega para convidar"></select><button type="button" class="up-arcade-btn" data-arcade-action="create-private">Criar sala privada</button></div><div class="up-arcade-list"></div>';
  var select=s.content.querySelector('.up-arcade-invitee');
  (UP_ALLOWED_MEMBERS||[]).forEach(function(name){if(name===member)return;var option=document.createElement('option');option.value=name;option.textContent=name;select.appendChild(option);});
  var list=s.content.querySelector('.up-arcade-list');
  list.textContent='Carregando salas...';
  api('GET','/api/arcade/rooms').then(function(result){
    var rooms=result.rooms||[];
    if(!rooms.length){list.innerHTML='<div class="up-arcade-muted">Nenhuma sala disponível agora. Crie uma e chame alguém.</div>';return;}
    list.innerHTML=rooms.map(function(room){
      var isInvite=(room.invited_players||[]).indexOf(member)>=0;
      var isPlayer=(room.players||[]).indexOf(member)>=0;
      var status=room.status==='playing'?'Em andamento':'Aguardando jogador';
      var detail=(room.visibility==='private'?'Privada':'Pública')+' · '+(room.players||[]).length+'/2 · '+status;
      var action=isInvite?'<button class="up-arcade-btn primary" data-arcade-action="accept" data-id="'+upArcadeEsc(room.id)+'">Aceitar</button><button class="up-arcade-btn" data-arcade-action="decline" data-id="'+upArcadeEsc(room.id)+'">Recusar</button>':isPlayer?'<button class="up-arcade-btn primary" data-arcade-action="open" data-id="'+upArcadeEsc(room.id)+'">Abrir</button>':room.visibility==='public'&&room.status==='waiting'&&(room.players||[]).length<2?'<button class="up-arcade-btn primary" data-arcade-action="join" data-id="'+upArcadeEsc(room.id)+'">Entrar</button>':'';
      return '<div class="up-arcade-room-card"><div class="up-arcade-room-copy"><strong>'+upArcadeEsc(room.created_by||'Colega')+' · Jogo da Velha</strong><span>'+upArcadeEsc(detail)+'</span></div><div class="up-arcade-actions">'+action+'</div></div>';
    }).join('');
  }).catch(function(error){list.textContent='Não foi possível carregar as salas: '+(error.message||'erro de conexão');});
}
function upArcadeRenderRoom(){
  var s=upArcadeState,room=s.room,content=s.content;if(!room||!content)return;
  var players=room.players||[],state=room.state||{},board=Array.isArray(state.board)?state.board:Array(9).fill(null),myTurn=room.status==='playing'&&players[state.turn]===member&&!state.winner;
  var statusText=state.winner?(state.winner==='draw'?'Deu velha!':state.winner===member?'Você venceu!':state.reason==='opponent_left'?'O outro jogador saiu. Você venceu!':'Você perdeu!'):(room.status==='playing'?(myTurn?'Sua vez. Escolha uma casa.':'Vez de '+(players[state.turn]||'outro jogador')+'.'):'Sala criada. Aguardando alguém entrar...');
  var marks={};if(players[0])marks[players[0]]='X';if(players[1])marks[players[1]]='O';
  content.innerHTML='<div class="up-arcade-muted">JOGO DA VELHA · '+upArcadeEsc(room.visibility==='private'?'SALA PRIVADA':'SALA PÚBLICA')+'</div><div class="up-arcade-status">'+upArcadeEsc(statusText)+'</div><div class="up-arcade-muted" style="text-align:center">'+upArcadeEsc(players.map(function(p){return p+' ('+(marks[p]||'')+')';}).join('  ×  ')||'Sem jogadores')+'</div><div class="up-arcade-board">'+board.map(function(cell,index){return '<button type="button" class="up-arcade-cell" data-arcade-move="'+index+'" '+(cell||!myTurn?'disabled':'')+'>'+upArcadeEsc(cell?(marks[cell]||'•'):'')+'</button>';}).join('')+'</div><div class="up-arcade-footer"><button type="button" class="up-arcade-btn" data-arcade-action="leave">Sair da partida</button><button type="button" class="up-arcade-btn" data-arcade-action="minimize">Minimizar</button></div>';
  upArcadeUpdateIndicator();
}
function upArcadeInitFromChat(){
  upArcadeInit();
  if(upArcadeState.roomId&&!upArcadeState.room)upArcadeRecover();
}
