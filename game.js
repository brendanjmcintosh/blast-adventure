
const levels=[{goal:2000,moves:25},{goal:3000,moves:25},{goal:4500,moves:28}];
const colors=['#ff595e','#1982c4','#8ac926','#ffca3a','#6a4c93'];
let level=1,score=0,moves=25,board=[];
const rows=10,cols=8;

function rand(){return colors[Math.floor(Math.random()*colors.length)]}
function newBoard(){
 board=[];
 for(let r=0;r<rows;r++){board[r]=[];for(let c=0;c<cols;c++)board[r][c]=rand();}
 draw();
}
function draw(){
 boardEl.innerHTML='';
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   let d=document.createElement('div');
   d.className='cell';
   d.style.background=board[r][c];
   d.onclick=()=>tap(r,c);
   boardEl.appendChild(d);
 }
 scoreEl.textContent=score;
 movesEl.textContent=moves;
 goalEl.textContent=levels[level-1].goal;
 levelEl.textContent=level;
}
function flood(r,c,color,seen=new Set()){
 let k=r+','+c;
 if(r<0||c<0||r>=rows||c>=cols||board[r][c]!==color||seen.has(k)) return [];
 seen.add(k);
 return [[r,c],...flood(r+1,c,color,seen),...flood(r-1,c,color,seen),...flood(r,c+1,color,seen),...flood(r,c-1,color,seen)];
}
function tap(r,c){
 if(moves<=0)return;
 let g=flood(r,c,board[r][c]);
 if(g.length<2)return;

 let rocket=g.length>=6&&g.length<10;
 let bomb=g.length>=10;

 g.forEach(x=>board[x[0]][x[1]]=null);

 if(rocket){
   for(let i=0;i<cols;i++) board[r][i]=null;
   score+=300;
 }
 if(bomb){
   for(let rr=Math.max(0,r-2);rr<=Math.min(rows-1,r+2);rr++)
    for(let cc=Math.max(0,c-2);cc<=Math.min(cols-1,c+2);cc++)
      board[rr][cc]=null;
   score+=700;
 }

 score+=g.length*25;
 moves--;
 collapse(); refill(); draw();
 check();
}
function collapse(){
 for(let c=0;c<cols;c++){
  let vals=[];
  for(let r=rows-1;r>=0;r--) if(board[r][c]!=null) vals.push(board[r][c]);
  for(let r=rows-1;r>=0;r--) board[r][c]=vals[rows-1-r]||null;
 }
}
function refill(){
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++) if(board[r][c]==null) board[r][c]=rand();
}
function check(){
 if(score>=levels[level-1].goal){
   msg.textContent='Level Complete!';
   if(level<levels.length){
     level++;
     moves=levels[level-1].moves;
     score=0;
     setTimeout(()=>{msg.textContent='';newBoard();},1200);
   } else {
     msg.textContent='You Beat All Levels!';
   }
 } else if(moves===0){
   msg.textContent='Out of Moves!';
 }
}
function restart(){
 level=1;score=0;moves=levels[0].moves;msg.textContent='';newBoard();
}
const boardEl=document.getElementById('board');
const scoreEl=document.getElementById('score');
const movesEl=document.getElementById('moves');
const goalEl=document.getElementById('goal');
const levelEl=document.getElementById('level');
const msg=document.getElementById('msg');
restart();
