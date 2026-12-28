(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const SAVE_KEY = 'ringcraft-save-v1';
  const freshSave = () => ({name:'JAY CARTER',nickname:'THE CROWN',age:24,nationality:'USA',weight:'Welterweight',style:'Orthodox',skin:'#9b6849',wins:0,losses:0,draws:0,knockouts:0,fights:0,xp:0,level:1,cash:1250,rank:48,training:0,careerDay:1,history:[],settings:{sound:true,rounds:2,difficulty:'Contender'}});
  let save;
  try { save = {...freshSave(), ...JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')}; save.settings = {...freshSave().settings, ...(save.settings || {})}; } catch { save = freshSave(); }
  const persist = () => { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); updateHeader(); };
  const initials = (n) => (n || 'J C').split(/\s+/).slice(0,2).map(x => x[0]).join('').toUpperCase();
  const shortName = (n) => (n || 'JAY CARTER').split(' ').map(x => x[0] + '.').join(' ');
  function updateHeader(){ $('#headerName').textContent=shortName(save.name); $('.profile-rank').textContent=save.level > 4 ? 'PRO' : 'AMATEUR'; $('.avatar').textContent=initials(save.name); }
  function showScreen(id){ $$('.screen').forEach(x=>x.classList.remove('active')); $('#'+id).classList.add('active'); }
  let toastTimer;
  function toast(msg){ const el=$('#appToast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2100); }
  function setHub(title,tag,main,side){ $('#hubTitle').textContent=title; $('#hubTag').textContent=tag; $('#hubMain').innerHTML=main; $('#hubSide').innerHTML=side; showScreen('hubScreen'); }
  const attribute=(name,val)=>`<div class="attribute"><span>${name}</span><i><b style="width:${val}%"></b></i><strong>${val}</strong></div>`;
  function boxerPanel(){
    const rating=Math.min(99,60+save.level*3+save.training);
    return `<article class="panel profile-card"><div class="profile-art">${initials(save.name)}</div><div class="profile-info"><div class="rating">${rating} <span>OVERALL · LVL ${save.level}</span></div><h3>${escapeHTML(save.name)}</h3><div class="panel-kicker">${escapeHTML(save.nickname)} · ${save.weight.toUpperCase()}</div></div></article>
      <article class="panel"><div class="panel-kicker">FIGHTER PROFILE</div>${attribute('POWER',Math.min(96,65+save.level*2))}${attribute('SPEED',Math.min(96,70+save.level))}${attribute('STAMINA',Math.min(96,68+save.training))}${attribute('DEFENSE',Math.min(96,63+save.level+save.training))}</article>
      <article class="panel"><div class="panel-kicker">CAREER RECORD</div><div class="stat-grid"><div class="stat-box"><b>${save.wins}</b><span>WINS</span></div><div class="stat-box"><b>${save.losses}</b><span>LOSSES</span></div><div class="stat-box"><b>${save.knockouts}</b><span>KOs</span></div></div></article>`;
  }
  function careerHub(){
    const opponents=[{name:'MATEO VEGA',place:'QUEENS, NY',record:'4–1–0 · 3 KOs',rating:61,purse:850,style:'Counter puncher'},{name:'DARIUS KING',place:'NEWARK, NJ',record:'6–2–0 · 2 KOs',rating:66,purse:1200,style:'Pressure fighter'},{name:'ELI TURNER',place:'BRONX, NY',record:'8–3–1 · 4 KOs',rating:70,purse:1750,style:'Technical boxer'}];
    return {main:`<article class="panel feature-panel"><div class="feature-content"><div class="panel-kicker">CAREER DAY ${save.careerDay} · BROOKLYN, NEW YORK</div><h3>The next chapter starts here.</h3><p>Every fighter has a first night. Build your record, earn the crowd, and climb the welterweight ranks. Your next bout is waiting.</p><button class="btn btn-primary" data-action="start-career-fight">ACCEPT THE MAIN EVENT <span>↗</span></button></div></article><div class="panel"><div class="panel-kicker">AVAILABLE BOUTS</div><div class="offer-list">${opponents.map((o,i)=>`<div class="offer-card" data-action="offer" data-index="${i}"><span class="card-index">BOUT 0${i+1} · $${o.purse.toLocaleString()}</span><h4>${o.name}</h4><p>${o.place} &nbsp;·&nbsp; ${o.record} &nbsp;·&nbsp; ${o.style}</p></div>`).join('')}</div></div><article class="panel"><div class="panel-kicker">FIGHT WEEK</div><div class="data-row"><span>MON · DAY ${save.careerDay}</span><b>Training session</b></div><div class="data-row"><span>WED · DAY ${save.careerDay+2}</span><b>Media day</b></div><div class="data-row"><span>FRI · DAY ${save.careerDay+4}</span><b>Official weigh-in</b></div><div class="data-row"><span>SAT · DAY ${save.careerDay+5}</span><b>Main event · 8:00 PM</b></div></article>`,side:boxerPanel()};
  }
  function openCareer(){const h=careerHub();setHub('MY CAREER',`CAREER MODE · ${save.weight.toUpperCase()}`,h.main,h.side);}
  function openFight(){prepareFight({career:false,opponent:{name:'MATEO VEGA',rating:64,style:'COUNTER PUNCHER',record:'4–1–0'}});}
  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function openCreate(){
    $('#modalContent').innerHTML=`<div class="panel-kicker">YOUR FIGHTER · YOUR STORY</div><h3>BUILD YOUR BOXER</h3><p>Set your identity before you step through the ropes. Your fighter is saved on this device.</p><form id="createForm"><div class="form-grid"><div class="form-field"><label>FIGHTER NAME</label><input name="name" maxlength="24" value="${escapeHTML(save.name)}" required></div><div class="form-field"><label>RING NICKNAME</label><input name="nickname" maxlength="20" value="${escapeHTML(save.nickname)}"></div><div class="form-field"><label>AGE</label><input name="age" type="number" min="18" max="45" value="${save.age}"></div><div class="form-field"><label>NATIONALITY</label><select name="nationality"><option>USA</option><option>Mexico</option><option>United Kingdom</option><option>Japan</option><option>Canada</option><option>Puerto Rico</option></select></div><div class="form-field"><label>WEIGHT CLASS</label><select name="weight"><option>Lightweight</option><option ${save.weight==='Welterweight'?'selected':''}>Welterweight</option><option>Middleweight</option><option>Heavyweight</option></select></div><div class="form-field"><label>STANCE</label><select name="style"><option>Orthodox</option><option>Southpaw</option></select></div></div><div class="action-row"><button class="btn btn-primary" type="submit">SAVE FIGHTER <span>↗</span></button></div></form>`;
    openModal(); $('#createForm [name=nationality]').value=save.nationality;
    $('#createForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);save.name=String(d.get('name')).trim().toUpperCase();save.nickname=String(d.get('nickname')).trim().toUpperCase()||'THE UNKNOWN';save.age=+d.get('age');save.nationality=d.get('nationality');save.weight=d.get('weight');save.style=d.get('style');persist();closeModal();toast('Fighter profile updated.');});
  }
  function openGym(){
    const drills=[{name:'Heavy bag rounds',desc:'Build power and conditioning',xp:35,cash:0},{name:'Speed bag intervals',desc:'Hand speed and rhythm',xp:30,cash:0},{name:'Footwork ladder',desc:'Balance, angles and ring craft',xp:32,cash:0},{name:'Coach-led sparring',desc:'Sharpen defense under pressure',xp:45,cash:50}];
    setHub('THE GYM','SOUTH BROOKLYN BOXING CLUB',`<article class="panel feature-panel"><div class="feature-content"><div class="panel-kicker">TRAINING CAMP · WEEK ${Math.ceil(save.careerDay/7)}</div><h3>Greatness is built between fights.</h3><p>Get your rounds in. Training boosts your attributes and earns experience. You can train twice before you need to recover.</p><div class="action-row"><button class="btn btn-primary" data-action="rest">REST & RECOVER</button></div></div></article><div class="panel"><div class="panel-kicker">TODAY'S DRILLS · ${Math.max(0,2-(save.trainingSessions||0))} SESSIONS AVAILABLE</div><div class="offer-list">${drills.map((d,i)=>`<div class="offer-card" data-action="train" data-index="${i}"><span class="card-index">+${d.xp} XP ${d.cash?`· $${d.cash}`:''}</span><h4>${d.name}</h4><p>${d.desc}</p></div>`).join('')}</div></div>`,`${boxerPanel()}`);
  }
  function openRecords(){
    const rows=save.history.length?save.history.slice(0,10).map(f=>`<div class="data-row"><span>${f.date} · ${f.opponent}</span><b style="color:${f.result==='WIN'?'var(--gold)':'#aaa'}">${f.result} ${f.method}</b></div>`).join(''):'<p>No bouts on the record yet. First bell is waiting.</p>';
    setHub('FIGHT RECORD','YOUR LEGACY, IN BLACK AND WHITE',`<article class="panel"><div class="panel-kicker">OFFICIAL RECORD</div><h3>${save.wins}–${save.losses}–${save.draws}</h3><p>${save.knockouts} knockouts · ${save.fights?Math.round(save.knockouts/save.fights*100):0}% KO rate · Rank #${save.rank}</p><div class="stat-grid"><div class="stat-box"><b>${save.fights}</b><span>TOTAL BOUTS</span></div><div class="stat-box"><b>$${save.cash.toLocaleString()}</b><span>CAREER PURSE</span></div><div class="stat-box"><b>${save.xp}</b><span>CAREER XP</span></div></div></article><article class="panel"><div class="panel-kicker">RECENT FIGHT HISTORY</div>${rows}</article>`,boxerPanel());
  }
  function openSettings(){
    $('#modalContent').innerHTML=`<div class="panel-kicker">FIGHT YOUR WAY</div><h3>SETTINGS</h3><p>Make fight night feel right. Changes are saved automatically.</p><div class="form-grid"><div class="form-field"><label>ROUND LENGTH</label><select id="settingRounds"><option value="2">2 minutes</option><option value="3">3 minutes</option></select></div><div class="form-field"><label>OPPONENT DIFFICULTY</label><select id="settingDifficulty"><option>Contender</option><option>Challenger</option><option>Champion</option></select></div></div><div class="action-row"><button class="btn btn-ghost" data-action="toggle-sound">SOUND: ${save.settings.sound?'ON':'OFF'}</button><button class="btn btn-ghost" data-action="reset-save">RESET CAREER</button><button class="btn btn-primary" data-action="close-modal">DONE</button></div>`;
    openModal();$('#settingRounds').value=save.settings.rounds;$('#settingDifficulty').value=save.settings.difficulty;
    $('#settingRounds').onchange=e=>{save.settings.rounds=+e.target.value;persist();};$('#settingDifficulty').onchange=e=>{save.settings.difficulty=e.target.value;persist();};
  }
  function openModal(){ $('#modalBackdrop').hidden=false; }
  function closeModal(){ $('#modalBackdrop').hidden=true; }

  // Canvas bout simulation: movement, stamina, guard, counters, knockdowns and round scoring.
  const canvas=$('#fightCanvas'), ctx=canvas.getContext('2d');
  const keys=new Set();
  let game=null, lastFrame=0, raf=0, arenaSeed=11;
  const rand=(a,b)=>a+Math.random()*(b-a);
  function resizeCanvas(){const r=canvas.getBoundingClientRect();const d=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(1,Math.floor(r.width*d));canvas.height=Math.max(1,Math.floor(r.height*d));ctx.setTransform(d,0,0,d,0,0);}
  window.addEventListener('resize',()=>{if($('#fightScreen').classList.contains('active'))resizeCanvas();});
  function prepareFight({career,opponent}){
    closeModal();const roundSeconds=save.settings.rounds*60;game={career,opponent,active:true,paused:false,round:1,roundCount:4,roundSeconds,remaining:roundSeconds,elapsed:0,rounds:[{p:0,o:0,kp:0,ko:0}],pHits:0,pThrown:0,oppHits:0,oppThrown:0,toastUntil:performance.now()+1900,knockdown:null,finish:null,combatant:{x:.37,hp:100,stamina:100,guard:false,duck:false,slip:0,punch:null,flash:0,down:false,bodyHits:0},rival:{x:.63,hp:100,stamina:100,guard:false,duck:false,slip:0,punch:null,flash:0,down:false,bodyHits:0},playerScore:0,opponentScore:0,lastAI:performance.now()+1200,combo:0,lastPunch:0};
    $('#playerFighterName').textContent=shortName(save.name);$('#opponentName').textContent=opponent.name;$('#roundLabel').innerHTML=`ROUND 1 <span>·</span> ${formatTime(roundSeconds)}`;$('#landedCount').innerHTML='0 <i>/ 0</i>';$('#accuracy').textContent='—';$('#roundScore').textContent='0 — 0';$('#countOverlay').style.display='none';$('#cornerTip').style.display='block';showScreen('fightScreen');resizeCanvas();setFightToast('ROUND 1 — BOX!');lastFrame=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  }
  function setFightToast(text){const t=$('#fightToast');t.textContent=text;t.classList.add('show');if(game)game.toastUntil=performance.now()+1400;}
  function attack(kind,body=false,source='player'){
    if(!game?.active||game.paused||game.knockdown)return;
    const p=source==='player'?game.combatant:game.rival,d=source==='player'?game.rival:game.combatant;
    if(p.down||p.punch&&performance.now()-p.punch.at<p.punch.duration*.58)return;
    const cost={jab:8,cross:12,hook:17,uppercut:19,overhand:22}[kind]||10;
    if(p.stamina<cost*.55){if(source==='player')toast('Too tired — take a breath.');return;}
    p.stamina=Math.max(0,p.stamina-cost);p.punch={kind,body,at:performance.now(),duration:kind==='jab'?330:kind==='cross'?410:480,hit:false};
    if(source==='player'){game.pThrown++;const now=performance.now();game.combo=now-game.lastPunch<1000?game.combo+1:1;game.lastPunch=now;}
    const difficulty={Contender:.82,Challenger:1,Champion:1.18}[save.settings.difficulty]||1;
    const dist=Math.abs(p.x-d.x), chance=(dist<.26?.89:dist<.34?.48:.12)*(d.guard?.44:1)*(d.slip>0?.17:1)*(d.duck&&!body ? .58 : 1)*(body&&d.guard?.72:1)*(source==='ai'?.86+difficulty*.14:1-difficulty*.07);
    const connect=dist<.365&&Math.random()<chance;
    const punchRef=p.punch;
    setTimeout(()=>{
      if(!game?.active||p.punch!==punchRef||p.down)return;
      if(connect){
        const base={jab:5,cross:9,hook:11,uppercut:12,overhand:13}[kind]||6;
        const ratingFactor=Math.max(.84,Math.min(1.16,(game.opponent.rating||64)/64));
        let power=base*(source==='player'?1+(save.level-1)*.025:ratingFactor*difficulty)*(body?1.08:1)*(source==='player'?1+Math.min(.18,game.combo*.025):1);
        if(d.guard)power*=.48;if(d.slip>0)power*=.38;
        d.hp=Math.max(0,d.hp-power);d.flash=performance.now()+130;d.stamina=Math.max(0,d.stamina-(body?7:4));if(body)d.bodyHits++;
        d.x=source==='player'?Math.min(.78,d.x+.018):Math.max(.22,d.x-.018);
        const roundStats=getCurrentRound();if(source==='player'){game.pHits++;roundStats.p++;}else{game.oppHits++;roundStats.o++;}
        if(d.hp<=0||Math.random()<(d.hp<20?.11:d.hp<37?.025:0))knockdown(d,source==='player');
        if(source==='player'&&game.combo>=3&&game.combo%3===0)setFightToast(`${game.combo}-PUNCH COMBINATION`);
        if(source==='player'&&save.settings.sound)playImpact(kind);
      }
      updateHUD();
    },Math.max(100,punchRef.duration*.38));
  }
  function knockdown(fighter,playerScored){
    if(!game?.active||game.knockdown)return;
    fighter.down=true;fighter.hp=Math.max(0,fighter.hp);game.knockdown={fighter,playerScored,count:8,next:performance.now(),until:performance.now()+4400};
    $('#countOverlay').style.display='block';$('#cornerTip').style.display='none';setFightToast('DOWN!');
    if(fighter===game.combatant)toast('You are down — get back up!');
  }
  function resumeAfterCount(){if(!game?.knockdown)return;const f=game.knockdown.fighter;f.down=false;f.hp=Math.max(12,f.hp);f.stamina=Math.max(20,f.stamina);f.x=f===game.combatant ? .37 : .63;f.punch=null;game.knockdown=null;$('#countOverlay').style.display='none';$('#cornerTip').style.display='block';setFightToast('FIGHT ON!');}
  function endBout(reason,winner){
    if(!game?.active)return;game.active=false;game.finish={reason,winner};cancelAnimationFrame(raf);keys.clear();
    const won=winner==='player';save.fights++;if(won)save.wins++;else if(winner==='draw')save.draws++;else save.losses++;
    if(won&&reason==='KO')save.knockouts++;save.cash+=won?(game.opponent.purse||850):350;save.xp+=won?120:55;save.careerDay+=6;save.rank=Math.max(1,save.rank-(won?3:0));
    while(save.xp>=save.level*180){save.xp-=save.level*180;save.level++;}
    const result=winner==='draw'?'DRAW':won?'WIN':'LOSS';save.history.unshift({date:`DAY ${save.careerDay}`,opponent:game.opponent.name,result,method:reason});save.history=save.history.slice(0,20);persist();
    showResult(result,reason);
  }
  function showResult(result,reason){
    const won=result==='WIN';const landed=game.pHits, opp=game.oppHits;
    $('#resultContent').innerHTML=`<div class="result-kicker">OFFICIAL RESULT · ${game.career?'CAREER BOUT':'EXHIBITION'}</div><div class="result-title ${won?'win':'loss'}">${result==='DRAW'?'EVEN':won?'VICTORY':'DEFEAT'}</div><p class="result-detail">${reason==='KO'?'The referee waves it off. A statement finish.':reason==='DECISION'?'The judges have reached their decision after the final bell.':'A hard-fought night under the lights.'} ${reason} · ${game.round===1&&game.remaining>0?'ROUND 1':'ROUND '+game.round}</p><div class="result-score"><div><b>${landed}</b><span>YOUR PUNCHES LANDED</span></div><div><b>${opp}</b><span>OPPONENT PUNCHES LANDED</span></div><div><b>$${(won?(game.opponent.purse||850):350).toLocaleString()}</b><span>FIGHT PURSE</span></div></div><div class="action-row" style="justify-content:center"><button class="btn btn-primary" data-action="career">BACK TO CAREER <span>↗</span></button><button class="btn btn-ghost" data-action="fight">RUN IT BACK</button></div>`;
    showScreen('resultScreen');
  }
  function getCurrentRound(){return game.rounds[game.round-1]||(game.rounds[game.round-1]={p:0,o:0,kp:0,ko:0});}
  function scoreRound(){const r=getCurrentRound();let p=10,o=10;if(r.p>r.o+3)p=10,o=9;else if(r.o>r.p+3)p=9,o=10;p=Math.max(7,p-r.ko);o=Math.max(7,o-r.kp);game.playerScore+=p;game.opponentScore+=o;$('#roundScore').textContent=`${game.playerScore} — ${game.opponentScore}`;}
  function updateHUD(){if(!game)return;const p=game.combatant,o=game.rival;$('#playerHealth').style.width=p.hp+'%';$('#playerHealthText').textContent=Math.round(p.hp);$('#playerStamina').style.width=p.stamina+'%';$('#playerStaminaText').textContent=Math.round(p.stamina);$('#opponentHealth').style.width=o.hp+'%';$('#opponentHealthText').textContent=Math.round(o.hp);$('#opponentStamina').style.width=o.stamina+'%';$('#opponentStaminaText').textContent=Math.round(o.stamina);$('#landedCount').innerHTML=`${game.pHits} <i>/ ${game.pThrown}</i>`;$('#accuracy').textContent=game.pThrown?`${Math.round(game.pHits/game.pThrown*100)}%`:'—';}
  function loop(now){if(!game?.active)return;const dt=Math.min(.05,(now-lastFrame)/1000||0);lastFrame=now;updateBout(dt,now);drawArena(now);if(game?.active)raf=requestAnimationFrame(loop);}
  function updateBout(dt,now){
    const p=game.combatant,o=game.rival;
    if(game.paused){drawArena(now);return;}
    if(game.knockdown){if(now>=game.knockdown.next){$('#countOverlay').textContent=game.knockdown.count;game.knockdown.count--;game.knockdown.next=now+520;if(game.knockdown.count<0||now>=game.knockdown.until){const scoredBy=game.knockdown.playerScored;const down=game.knockdown.fighter;if(down.hp<13){endBout('KO',scoredBy?'player':'opponent');return;}const r=getCurrentRound();if(scoredBy)r.kp++;else r.ko++;resumeAfterCount();}}return;}
    game.elapsed+=dt;game.remaining-=dt*1.55;
    if(game.remaining<=0){scoreRound();if(game.round>=game.roundCount){const winner=game.playerScore===game.opponentScore?'draw':game.playerScore>game.opponentScore?'player':'opponent';endBout('DECISION',winner);return;}game.round++;game.rounds.push({p:0,o:0,kp:0,ko:0});game.remaining=game.roundSeconds;game.combatant.stamina=Math.min(100,p.stamina+18);game.rival.stamina=Math.min(100,o.stamina+16);$('#roundLabel').innerHTML=`ROUND ${game.round} <span>·</span> ${formatTime(game.remaining)}`;setFightToast(`ROUND ${game.round}`);}
    $('#roundLabel').innerHTML=`ROUND ${game.round} <span>·</span> ${formatTime(game.remaining)}`;
    const moveSpeed=(.29+Math.min(.07,save.level*.004))*dt;
    if(!p.down){if(keys.has('a')||keys.has('arrowleft'))p.x-=moveSpeed;if(keys.has('d')||keys.has('arrowright'))p.x+=moveSpeed;if(keys.has('w')||keys.has('arrowup'))p.x-=moveSpeed*.33;if(keys.has('s')||keys.has('arrowdown'))p.x+=moveSpeed*.33;p.x=Math.max(.22,Math.min(.50,p.x));p.guard=keys.has(' ');p.duck=keys.has('arrowdown');p.slip=keys.has('shift')?160:Math.max(0,p.slip-dt*1000);}
    p.stamina=Math.min(100,p.stamina+dt*(p.guard?5:12));o.stamina=Math.min(100,o.stamina+dt*9);o.flash=Math.max(0,o.flash-dt*1000);
    if(!o.down&&now>game.lastAI){game.lastAI=now+rand(660,1220)*(save.settings.difficulty==='Champion'?.8:save.settings.difficulty==='Challenger'?.93:1.12);if(Math.abs(o.x-p.x)>.30){o.x+=(p.x>o.x?1:-1)*.025;}else{const roll=Math.random();if(roll<.26)o.guard=true;else if(roll<.47){o.guard=false;o.slip=260;}else{o.guard=false;attack(['jab','cross','hook'][Math.floor(Math.random()*3)],Math.random()<.25,'ai');}}}
    if(game.rival.punch&&now-game.rival.punch.at>game.rival.punch.duration)game.rival.punch=null;if(p.punch&&now-p.punch.at>p.punch.duration)p.punch=null;
    if(now>game.toastUntil)$('#fightToast').classList.remove('show');updateHUD();
  }
  function formatTime(s){const n=Math.max(0,Math.ceil(s));return`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;}
  function drawArena(now){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;ctx.clearRect(0,0,w,h);
    const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#1b1b20');bg.addColorStop(.47,'#292528');bg.addColorStop(1,'#0c0d10');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    const glow=ctx.createRadialGradient(w*.5,h*.13,2,w*.5,h*.36,w*.64);glow.addColorStop(0,'#b5a17e30');glow.addColorStop(1,'#00000000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h*.7);
    // Arena crowd and camera flashes
    for(let row=0;row<5;row++){for(let i=0;i<Math.ceil(w/14);i++){const x=i*14+(row%2)*7,y=h*.23+row*13;const seed=Math.sin(i*12.98+row*78.23)*43758.5;const v=seed-Math.floor(seed);ctx.fillStyle=['#28272a','#3a3230','#34383a','#292d31','#544943'][Math.floor(v*5)];ctx.beginPath();ctx.ellipse(x,y,3.8,4.6,0,0,Math.PI*2);ctx.fill();if(v>.996&&Math.sin(now/500+i)>0) {ctx.fillStyle='#ffecc5';ctx.fillRect(x,y-8,2,2);}}}
    // Ring apron, canvas and ropes in perspective
    ctx.fillStyle='#15171a';ctx.beginPath();ctx.moveTo(w*.07,h*.5);ctx.lineTo(w*.93,h*.5);ctx.lineTo(w*.82,h*.83);ctx.lineTo(w*.18,h*.83);ctx.closePath();ctx.fill();
    ctx.fillStyle='#b9b3a5';ctx.beginPath();ctx.moveTo(w*.1,h*.49);ctx.lineTo(w*.9,h*.49);ctx.lineTo(w*.81,h*.77);ctx.lineTo(w*.19,h*.77);ctx.closePath();ctx.fill();
    const mat=ctx.createLinearGradient(0,h*.5,0,h*.77);mat.addColorStop(0,'#34393b');mat.addColorStop(1,'#73706a');ctx.fillStyle=mat;ctx.beginPath();ctx.moveTo(w*.115,h*.51);ctx.lineTo(w*.885,h*.51);ctx.lineTo(w*.80,h*.75);ctx.lineTo(w*.20,h*.75);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#d9d4c8';ctx.lineWidth=1;for(let i=0;i<3;i++){const y=h*(.55+i*.055);ctx.beginPath();ctx.moveTo(w*.065,y);ctx.lineTo(w*.935,y);ctx.stroke();}
    ctx.strokeStyle='#e5483e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w*.065,h*.69);ctx.lineTo(w*.935,h*.69);ctx.stroke();
    ctx.fillStyle='#a5a096';ctx.font=`700 ${Math.max(8,w*.012)}px sans-serif`;ctx.textAlign='center';ctx.fillText('RINGCRAFT  ·  BROOKLYN',w*.5,h*.635);
    if(game){drawFighter(game.combatant,true,now);drawFighter(game.rival,false,now);}
    const vignette=ctx.createRadialGradient(w/2,h*.45,h*.1,w/2,h*.45,h*.75);vignette.addColorStop(.45,'#00000000');vignette.addColorStop(1,'#00000075');ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h);
  }
  function drawFighter(f,player,now){
    const w=canvas.clientWidth,h=canvas.clientHeight,x=w*f.x,y=h*.72,scale=h*.46,dir=player?1:-1;
    const attackAnim=f.punch?Math.max(0,1-Math.abs((now-f.punch.at)/f.punch.duration*2-1)):0;
    const bob=Math.sin(now/140+(player?0:1))*1.8+(f.guard?1.5:0), skin=player?save.skin:'#a86d50', short=player?'#762b2a':'#202b39', glove=player?'#c73c35':'#d0aa62';
    ctx.save();ctx.translate(x,y+bob);if(f.down){ctx.rotate(player?.7:-.7);ctx.globalAlpha=.72;}ctx.scale(scale/220,scale/220);
    // cast shadow
    ctx.fillStyle='#05060870';ctx.beginPath();ctx.ellipse(0,0,75,10,0,0,Math.PI*2);ctx.fill();
    // legs with stance and striped boots
    const legGrad=ctx.createLinearGradient(-18,-35,32,-40);legGrad.addColorStop(0,skin);legGrad.addColorStop(1,'#543b31');ctx.strokeStyle=legGrad;ctx.lineWidth=22;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-12,-62);ctx.lineTo(-34,-28);ctx.lineTo(-48,-9);ctx.stroke();ctx.beginPath();ctx.moveTo(12,-62);ctx.lineTo(33,-30);ctx.lineTo(49,-8);ctx.stroke();
    ctx.fillStyle='#17181a';ctx.beginPath();ctx.ellipse(-49,-7,22,9,-.08,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(50,-7,22,9,.08,0,Math.PI*2);ctx.fill();ctx.strokeStyle=glove;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-61,-9);ctx.lineTo(-41,-7);ctx.moveTo(39,-7);ctx.lineTo(60,-9);ctx.stroke();
    // trunk and athletic torso
    ctx.fillStyle=short;ctx.beginPath();ctx.moveTo(-31,-133);ctx.quadraticCurveTo(-43,-97,-26,-62);ctx.lineTo(28,-62);ctx.quadraticCurveTo(43,-102,30,-133);ctx.closePath();ctx.fill();ctx.fillStyle=player?'#eee8dc':'#e5e0d5';ctx.fillRect(-28,-91,56,4);
    const torso=ctx.createLinearGradient(-40,-185,42,-110);torso.addColorStop(0,skin);torso.addColorStop(.48,player?'#bd8667':'#ce9270');torso.addColorStop(1,'#684638');ctx.fillStyle=torso;ctx.beginPath();ctx.moveTo(-29,-190);ctx.quadraticCurveTo(-46,-177,-41,-145);ctx.lineTo(-28,-116);ctx.quadraticCurveTo(0,-105,28,-116);ctx.lineTo(41,-146);ctx.quadraticCurveTo(46,-177,29,-190);ctx.quadraticCurveTo(0,-204,-29,-190);ctx.fill();
    ctx.strokeStyle='#543c33aa';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-183);ctx.lineTo(-2,-132);ctx.moveTo(-25,-145);ctx.quadraticCurveTo(-14,-138,-3,-144);ctx.moveTo(4,-144);ctx.quadraticCurveTo(18,-138,27,-146);ctx.stroke();
    // shoulder / arms; animate lead-hand extension on punch
    const reach=attackAnim*(f.punch?.kind==='jab'?.42:f.punch?.kind==='cross'?.62:f.punch?.kind==='uppercut'?.2:.48);
    const guardY=f.guard?-173:-155, rearX=dir*31, leadX=-dir*28;
    ctx.strokeStyle=skin;ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-28,-180);ctx.lineTo(-40,-155);ctx.lineTo(leadX+dir*reach*48,guardY+attackAnim*9);ctx.stroke();ctx.beginPath();ctx.moveTo(27,-180);ctx.lineTo(42,-158);ctx.lineTo(rearX-dir*reach*16,f.guard?-173:-147);ctx.stroke();
    // wraps and glove pads
    ctx.fillStyle='#eee8db';ctx.fillRect(leadX+dir*reach*42-9,guardY+attackAnim*8-7,18,8);ctx.fillStyle=glove;ctx.beginPath();ctx.ellipse(leadX+dir*reach*51,guardY+attackAnim*9,15,12,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff5dd70';ctx.beginPath();ctx.ellipse(leadX+dir*reach*54,guardY+attackAnim*9-4,7,3,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#eee8db';ctx.fillRect(rearX-dir*reach*12-8,(f.guard?-179:-153),17,8);ctx.fillStyle=glove;ctx.beginPath();ctx.ellipse(rearX-dir*reach*16,f.guard?-173:-147,15,12,0,0,Math.PI*2);ctx.fill();
    // head, ears, hair, face and mouthguard
    const head=ctx.createLinearGradient(-18,-246,21,-205);head.addColorStop(0,skin);head.addColorStop(1,'#69473a');ctx.fillStyle=head;ctx.beginPath();ctx.ellipse(0,-219,20,25,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#221d1a';ctx.beginPath();ctx.ellipse(0,-237,20,9,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(-19,-237,4,11);ctx.fillRect(15,-237,4,12);ctx.fillStyle='#26211f';ctx.fillRect(dir*5,-222,3,2);ctx.fillStyle='#8c342e';ctx.fillRect(-5,-204,11,3);
    // rim light and hit flash
    if(f.flash>now){ctx.strokeStyle='#fff3c9';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-166,50,82,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
  }
  function updateCareerActions(){
    const routes={online:openOnline,shop:openShop,achievements:openAchievements,collection:openCollection,rankings:openRankings};
    return routes;
  }
  function openOnline(){
    setHub('ONLINE CLUB','FIGHTERS AROUND THE WORLD',`<article class="panel feature-panel"><div class="feature-content"><div class="panel-kicker">RINGCRAFT NETWORK · MATCHMAKING</div><h3>Find your next rival.</h3><p>Choose a matchmaking lane and warm up while the bracket fills. Online networking is not connected in this local build; practice bouts are against the fight-night AI.</p><div class="action-row"><button class="btn btn-primary" data-action="online-match">START PRACTICE MATCH <span>↗</span></button><button class="btn btn-ghost" data-action="private-lobby">PRIVATE LOBBY</button></div></div></article><article class="panel"><div class="panel-kicker">WELTERWEIGHT · SEASON 01</div><div class="data-row"><span>YOUR REGIONAL RANK</span><b>#${save.rank}</b></div><div class="data-row"><span>SEASON RECORD</span><b>${save.wins}–${save.losses}</b></div><div class="data-row"><span>WIN STREAK</span><b>${save.wins?Math.min(save.wins,4):0}</b></div><div class="data-row"><span>NETWORK STATUS</span><b style="color:var(--gold)">LOCAL BUILD</b></div></article>`,boxerPanel());
  }
  function openRankings(){
    setHub('RANKINGS','WELTERWEIGHT · CITY CIRCUIT',`<article class="panel"><div class="panel-kicker">BROOKLYN FIGHT BOARD · TOP CONTENDERS</div>${[['01','MATEO VEGA','10–0 · 7 KOs'],['02','DARIUS KING','9–1 · 4 KOs'],['03','ELI TURNER','8–3 · 4 KOs'],[String(save.rank).padStart(2,'0'),save.name,`${save.wins}–${save.losses} · ${save.knockouts} KOs`],['05','NIKO SANTOS','5–2 · 2 KOs']].map(x=>`<div class="data-row"><span><b style="font-size:14px;color:var(--red);margin-right:14px">${x[0]}</b>${x[1]}</span><b>${x[2]}</b></div>`).join('')}</article><article class="panel"><div class="panel-kicker">ROAD TO THE BELT</div><h3>Regional title shot</h3><p>Build your record and break into the top 10 to earn a regional championship opportunity.</p><div class="meter"><i style="width:${Math.max(4,Math.min(100,(50-save.rank)*2))}%"></i></div></article>`,boxerPanel());
  }
  function openAchievements(){
    const all=[['FIRST BELL','Complete your first fight',save.fights>0],['HANDS OF STONE','Score a knockout',save.knockouts>0],['ON THE BOARD','Win three fights',save.wins>=3],['CHAMPIONSHIP PEDIGREE','Reach level 5',save.level>=5],['GYM RAT','Train five times',save.training>=5],['STILL UNBEATEN','Win three bouts without a loss',save.wins>=3&&save.losses===0]];
    setHub('MILESTONES','PROVE IT, THEN OWN IT',`<article class="panel"><div class="panel-kicker">CAREER ACHIEVEMENTS · ${all.filter(a=>a[2]).length} / ${all.length} EARNED</div><div class="offer-list">${all.map((a,i)=>`<div class="offer-card"><span class="card-index">${a[2]?'✓ UNLOCKED':'LOCKED'} · BADGE 0${i+1}</span><h4>${a[0]}</h4><p>${a[1]}</p></div>`).join('')}</div></article><article class="panel"><div class="panel-kicker">REWARDS</div><p>Milestones unlock titles and cosmetic colorways. Keep showing up, keep stacking rounds.</p></article>`,boxerPanel());
  }
  function openCollection(){
    setHub('FIGHTER COLLECTION','YOUR LOOK · YOUR LEGACY',`<article class="panel feature-panel"><div class="feature-content"><div class="panel-kicker">EQUIPMENT LOCKER</div><h3>Walk in like you belong.</h3><p>Fight-night looks are earned by training, winning bouts, and building your name. Your starter set is ready.</p><div class="action-row"><button class="btn btn-primary" data-action="shop">VISIT THE FIGHT SHOP <span>↗</span></button><button class="btn btn-ghost" data-action="create">EDIT FIGHTER</button></div></div></article><article class="panel"><div class="panel-kicker">EQUIPPED · STARTER COLLECTION</div>${['Red corner gloves','Classic trunks','Brooklyn high-top boots','White hand wraps'].map(x=>`<div class="data-row"><span>${x}</span><b>COMMON</b></div>`).join('')}</article>`,boxerPanel());
  }
  function openShop(){
    const gear=[['Gold trim gloves',450,'Rare · +2 power'],['Night shift trunks',350,'Uncommon · +2 defense'],['Championship robe',800,'Epic · entrance look'],['Heritage wraps',180,'Common · fight-night style']];
    setHub('FIGHT SHOP',`AVAILABLE PURSE · $${save.cash.toLocaleString()}`,`<article class="panel"><div class="panel-kicker">CORNERMAN'S EQUIPMENT · COSMETICS</div><p>Fight-ready kit, earned one bout at a time. Purchases are saved with your fighter.</p><div class="offer-list">${gear.map((g,i)=>`<div class="offer-card" data-action="buy-gear" data-index="${i}"><span class="card-index">${g[2]} · $${g[1]}</span><h4>${g[0]}</h4><p>SELECT TO PURCHASE</p></div>`).join('')}</div></article>`,`${boxerPanel()}<article class="panel"><div class="panel-kicker">LOCKER</div><p>${(save.gear||[]).length?save.gear.join('<br>'):'Your locker is waiting for its first upgrade.'}</p></article>`);
  }
  function train(index){
    save.trainingSessions=save.trainingSessions||0;if(save.trainingSessions>=2){toast('Training camp is done for today. Rest up.');return;}
    const drills=[['Heavy bag rounds',35],['Speed bag intervals',30],['Footwork ladder',32],['Coach-led sparring',45]],drill=drills[index];if(!drill)return;
    save.trainingSessions++;save.training=Math.min(35,save.training+2);save.xp+=drill[1];if(index===3){if(save.cash<50){toast('Sparring fee is $50 — try a solo drill.');save.trainingSessions--;save.training=Math.max(0,save.training-2);save.xp-=drill[1];return;}save.cash-=50;}
    while(save.xp>=save.level*180){save.xp-=save.level*180;save.level++;toast(`Level up! Fighter level ${save.level}.`);}save.careerDay++;persist();toast(`${drill[0]} complete · +${drill[1]} XP`);openGym();
  }
  function openPause(){if(!game?.active)return;game.paused=true;cancelAnimationFrame(raf);$('#modalContent').innerHTML=`<div class="panel-kicker">TAKE A BREATHER</div><h3>FIGHT PAUSED</h3><p>Round ${game.round} · ${formatTime(game.remaining)} remaining. Reset your feet, then get back to work.</p><div class="action-row"><button class="btn btn-primary" data-action="resume">BACK TO THE FIGHT</button><button class="btn btn-ghost" data-action="quit-fight">LEAVE BOUT</button></div>`;openModal();}
  function playImpact(kind){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=playImpact.ac||(playImpact.ac=new AC());if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(kind==='jab'?115:75,ac.currentTime);o.frequency.exponentialRampToValueAtTime(35,ac.currentTime+.09);g.gain.setValueAtTime(.14,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.12);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.13);}catch{}}
  function firePunch(kind){attack(kind,keys.has('arrowdown'),'player');}
  function handleAction(action,el){
    const routes=updateCareerActions();
    if(action==='home'){if(game?.active){game.active=false;cancelAnimationFrame(raf);}closeModal();showScreen('homeScreen');}
    else if(action==='fight'||action==='quick')openFight();else if(action==='career'||action==='continue')openCareer();else if(action==='create')openCreate();else if(action==='gym')openGym();else if(action==='records')openRecords();else if(action==='settings')openSettings();else if(routes[action])routes[action]();
    else if(action==='start-career-fight'){prepareFight({career:true,opponent:{name:'MATEO VEGA',rating:61,style:'COUNTER PUNCHER',record:'4–1–0',purse:850}});}
    else if(action==='offer'){const o=[{name:'MATEO VEGA',rating:61,style:'COUNTER PUNCHER',record:'4–1–0',purse:850},{name:'DARIUS KING',rating:66,style:'PRESSURE FIGHTER',record:'6–2–0',purse:1200},{name:'ELI TURNER',rating:70,style:'TECHNICAL BOXER',record:'8–3–1',purse:1750}][+el.dataset.index];prepareFight({career:true,opponent:o});}
    else if(action==='train')train(+el.dataset.index);
    else if(action==='rest'){save.trainingSessions=0;save.careerDay++;persist();toast('Recovery day complete. Camp is reset.');openGym();}
    else if(action==='online-match'){toast('Practice matchmaking: local AI opponent found.');prepareFight({career:false,opponent:{name:'NIKO SANTOS',rating:62,style:'PRESSURE FIGHTER',record:'5–2–0',purse:500}});}
    else if(action==='private-lobby'){toast('Private lobbies require an online game service. Local practice is ready.');}
    else if(action==='shop')openShop();
    else if(action==='buy-gear'){const gear=[['Gold trim gloves',450],['Night shift trunks',350],['Championship robe',800],['Heritage wraps',180]][+el.dataset.index];if(!gear)return;save.gear=save.gear||[];if(save.gear.includes(gear[0]))toast('Already in your locker.');else if(save.cash<gear[1])toast('Not enough purse money yet.');else{save.cash-=gear[1];save.gear.push(gear[0]);persist();toast(`${gear[0]} added to your locker.`);openShop();}}
    else if(action==='toggle-sound'){save.settings.sound=!save.settings.sound;persist();openSettings();}
    else if(action==='close-modal'){closeModal();if(game?.active&&game.paused){game.paused=false;lastFrame=performance.now();raf=requestAnimationFrame(loop);}}
    else if(action==='resume'){game.paused=false;closeModal();lastFrame=performance.now();raf=requestAnimationFrame(loop);}
    else if(action==='pause')openPause();
    else if(action==='quit-fight'){if(game){game.active=false;cancelAnimationFrame(raf);}closeModal();openCareer();toast('Bout ended early. No result recorded.');}
    else if(action==='reset-save'){if(confirm('Reset your boxer, career and fight record? This cannot be undone.')){localStorage.removeItem(SAVE_KEY);save=freshSave();persist();closeModal();showScreen('homeScreen');toast('Career reset. Your story starts now.');}}
  }
  document.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(el){e.preventDefault();handleAction(el.dataset.action,el);}});
  document.addEventListener('keydown',e=>{
    const key=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup','arrowdown'].includes(key)&&$('#fightScreen').classList.contains('active'))e.preventDefault();
    if(key==='escape'){if(!$('#modalBackdrop').hidden){closeModal();if(game?.active&&game.paused){game.paused=false;lastFrame=performance.now();raf=requestAnimationFrame(loop);}}else if(game?.active)openPause();return;}
    if(!game?.active||game.paused||!$('#fightScreen').classList.contains('active'))return;
    keys.add(key);if(e.repeat)return;
    if(key==='j')firePunch('jab');else if(key==='k')firePunch('cross');else if(key==='u')firePunch('hook');else if(key==='i')firePunch('uppercut');else if(key==='o')firePunch('overhand');else if(key==='c'){game.combatant.guard=true;game.combatant.stamina=Math.min(100,game.combatant.stamina+3);toast('Clinch — reset your feet.');setTimeout(()=>{if(game)game.combatant.guard=false;},550);}
  });
  document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  $('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop'){closeModal();if(game?.active&&game.paused){game.paused=false;lastFrame=performance.now();raf=requestAnimationFrame(loop);}}});
  updateHeader();
})();
