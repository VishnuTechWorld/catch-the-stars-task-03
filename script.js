// Task 03: explicit state machine and progression
const STATES={START:'start',PLAYING:'playing',PAUSED:'paused',WON:'won',LOST:'lost'};
const WIN_SCORE=300, STARTING_LIVES=3, POINTS_PER_STAR=10, LEVEL_STEP=100;
const $=id=>document.getElementById(id);
const gameArea=$('gameArea'),basket=$('basket'),itemsLayer=$('itemsLayer'),overlay=$('overlay');
let state=STATES.START,score=0,lives=STARTING_LIVES,level=1,basketX=50,stars=[],lastTime=0,spawnTimer=0,raf=null,audio=null;
function safeGet(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:v}catch{return fallback}}
function safeSet(key,value){try{localStorage.setItem(key,String(value))}catch{}}
let best=Math.max(0,Number(safeGet('catchStarsBest','0'))||0),soundOn=safeGet('catchStarsSound','true')==='true';
function hud(){$('score').textContent=score;$('best').textContent=best;$('lives').textContent=lives?'♥ '.repeat(lives).trim():'—';$('level').textContent=level}
function setState(next){state=next;$('pauseBtn').disabled=![STATES.PLAYING,STATES.PAUSED].includes(state);$('pauseBtn').textContent=state===STATES.PAUSED?'▶ Resume':'Ⅱ Pause';
 const views={
 [STATES.START]:['🌟','READY, PLAYER ONE?','Catch the Stars!','Catch stars, score 300 points to win, and avoid missing three stars.','Start Game →'],
 [STATES.PAUSED]:['⏸️','TAKE A BREATHER','Game Paused','Your game is paused. Resume when you are ready.','Resume Game →'],
 [STATES.WON]:['🏆','GREAT JOB!','You Win!',`You reached ${score} points and completed the game.`,'Play Again →'],
 [STATES.LOST]:['💫','TRY AGAIN','Game Over!',`You scored ${score} points. Try again to beat your best score.`,'Play Again →']};
 if(state===STATES.PLAYING){overlay.classList.add('hidden');return}
 const v=views[state];$('overlayIcon').textContent=v[0];$('overlayEyebrow').textContent=v[1];$('overlayTitle').textContent=v[2];$('overlayText').textContent=v[3];$('startBtn').textContent=v[4];overlay.classList.remove('hidden')}
function clearStars(){stars.forEach(s=>s.el.remove());stars=[]}
function updateBest(){if(score>best){best=score;safeSet('catchStarsBest',best)}}
function finish(finalState){if(state!==STATES.PLAYING)return;cancelAnimationFrame(raf);raf=null;updateBest();hud();setState(finalState)}
function startGame(){cancelAnimationFrame(raf);raf=null;clearStars();score=0;lives=STARTING_LIVES;level=1;basketX=50;basket.style.left='50%';spawnTimer=0;lastTime=0;hud();setState(STATES.PLAYING);gameArea.focus();raf=requestAnimationFrame(loop)}
function pauseToggle(){if(state===STATES.PLAYING){cancelAnimationFrame(raf);raf=null;setState(STATES.PAUSED)}else if(state===STATES.PAUSED){lastTime=0;setState(STATES.PLAYING);raf=requestAnimationFrame(loop)}}
function moveTo(clientX){const r=gameArea.getBoundingClientRect();basketX=Math.max(7,Math.min(93,(clientX-r.left)/r.width*100));basket.style.left=basketX+'%'}
function tone(freq,duration=.08){if(!soundOn)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.start();o.stop(audio.currentTime+duration)}catch{}}
function spawn(){const el=document.createElement('div');el.className='falling-star';el.textContent=Math.random()>.12?'⭐':'🌟';const x=5+Math.random()*90;el.style.left=x+'%';itemsLayer.appendChild(el);stars.push({el,x,y:-35,speed:125+(level-1)*18})}
function remove(i){stars[i].el.remove();stars.splice(i,1)}
function loop(time){if(state!==STATES.PLAYING)return;const dt=lastTime?Math.min((time-lastTime)/1000,.04):0;lastTime=time;spawnTimer+=dt;
 const interval=Math.max(.42,1.05-(level-1)*.08);if(spawnTimer>=interval){spawn();spawnTimer=0}
 const ar=gameArea.getBoundingClientRect(),br=basket.getBoundingClientRect(),center=br.left+br.width/2,radius=br.width*.62;
 for(let i=stars.length-1;i>=0;i--){const s=stars[i];s.y+=s.speed*dt;s.el.style.top=s.y+'px';const sx=ar.left+s.x/100*ar.width,sy=ar.top+s.y+14;
 if(sy>=br.top&&sy<=br.top+34&&Math.abs(sx-center)<radius){score+=POINTS_PER_STAR;tone(760);remove(i);const next=Math.floor(score/LEVEL_STEP)+1;if(next>level){level=next;tone(980,.13)}updateBest();hud();if(score>=WIN_SCORE){finish(STATES.WON);return}continue}
 if(s.y>ar.height-25){lives--;tone(180,.12);remove(i);hud();if(lives<=0){finish(STATES.LOST);return}}}
 raf=requestAnimationFrame(loop)}
$('startBtn').addEventListener('click',()=>state===STATES.PAUSED?pauseToggle():startGame());
$('pauseBtn').addEventListener('click',pauseToggle);
$('soundBtn').addEventListener('click',()=>{soundOn=!soundOn;safeSet('catchStarsSound',soundOn);$('soundBtn').textContent=soundOn?'🔊 Sound: On':'🔇 Sound: Off'});
document.addEventListener('keydown',e=>{if(state!==STATES.PLAYING)return;if(['ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a'){basketX=Math.max(7,basketX-5);basket.style.left=basketX+'%'}if(e.key==='ArrowRight'||e.key.toLowerCase()==='d'){basketX=Math.min(93,basketX+5);basket.style.left=basketX+'%'}if(e.key==='Escape')pauseToggle()});
gameArea.addEventListener('pointerdown',e=>{if(state===STATES.PLAYING)moveTo(e.clientX)});
gameArea.addEventListener('pointermove',e=>{if(state===STATES.PLAYING&&e.buttons===1)moveTo(e.clientX)});
$('soundBtn').textContent=soundOn?'🔊 Sound: On':'🔇 Sound: Off';hud();setState(STATES.START);
