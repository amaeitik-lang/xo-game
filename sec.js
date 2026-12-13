let title=document.querySelector('.center');
let xc=document.getElementById('xc');
let oc=document.getElementById('oc');
let round=document.getElementById('round');
let sp=document.getElementById('sp');
let turn='x';let i=0;let r=Number(localStorage.getItem('x'))||0,t=Number(localStorage.getItem('o'))||0,re=Number(localStorage.getItem('re'))||3;
function winner(nam1,nam2,nam3)
{ re--;
   title.innerHTML = `${sq[nam1]} winner`;
   title.style.color='#2cff88';
   document.getElementById('div'+nam1).style.background='#1C4541';
   document.getElementById('div'+nam1).style.color='#1DBC62';
   document.getElementById('div'+nam1).style.border='4px solid #1DBC62';
   document.getElementById('div'+nam2).style.background='#1C4541';
   document.getElementById('div'+nam2).style.color='#1DBC62';
   document.getElementById('div'+nam2).style.border='4px solid #1DBC62';
   document.getElementById('div'+nam3).style.background='#1C4541';
   document.getElementById('div'+nam3).style.color='#1DBC62';
   document.getElementById('div'+nam3).style.border='4px solid #1DBC62';

   setInterval(function(){title.classList.add('frame2')},1);
   setTimeout(function(){location.reload()},4000);
   for(i=1;i<10;i++)
   {
      document.getElementById('div'+i).style.pointerEvents="none";
   }
   if(sq[nam1]=='x')
      {
 
      localStorage.setItem('x',score());
      }
   else
   {
      localStorage.setItem('o',score());
     
   }
   if(r>t&&re===0)
   {
    title.innerHTML='X WINNER IN THE GAME';
    title.style.color=' #2cff88';
    localStorage.clear();
   }
   else if(t>r&&re===0)
   {
     title.innerHTML='O WINNER IN THE GAME';
     title.style.color=' #2cff88';
     localStorage.clear();
   }
   else if(t===r&&re===0)
   {
      title.innerHTML='DRAW IN THE GAME';
      title.style.color=' #7c280a';
      localStorage.clear();
   }
 
   localStorage.setItem('re',re);
   sp.innerHTML=`(${re})`;
}
sp.innerHTML=`(${re})`;

function equal()
{
title.innerHTML='DRAW';
title.style.color=' #7c280a';

setInterval(function(){title.classList.add('frame2')},1);
setTimeout(function(){location.reload()},4000);
 re--;
 localStorage.setItem('re',re);
   sp.innerHTML=`(${re})`;
     for(i=1;i<10;i++)
   {
      document.getElementById('div'+i).style.pointerEvents="none";
   }
   if(re==0&&r>t)
   {
      title.innerHTML='X WINNER IN THE GAME';
      title.style.color=' #2cff88';
      localStorage.clear();
   }
   else if(re==0&&t>r)
   {
      title.innerHTML='O WINNER IN THE GAME';
      title.style.color=' #2cff88';
      localStorage.clear();
   }
   else if(re==0&&t==r){
      title.innerHTML='DRAW IN THE GAME';
      title.style.color='#7c280a';
      localStorage.clear();
   }
}


function score()
{  
   if(turn=='o')
   {
    r++;
    xc.innerHTML=r;
    return r;
   }
   else{
        t++;
    oc.innerHTML=t;
    return t; 
   }

}
oc.innerHTML=t;
xc.innerHTML=r;
let sq=[];
function com()
{ 
 i++;
   for(let i=1;i<10;i++)
 {
  sq[i]=document.getElementById('div'+i).innerHTML;
  
 }
 if(sq[1]==sq[2]&&sq[2]==sq[3]&&sq[1]!='')
 {
  winner(1,2,3);
 }
  else if(sq[4]==sq[5]&&sq[5]==sq[6]&&sq[5]!='')
 {
  winner(4,5,6);
   
 }
 else if(sq[7]==sq[8]&&sq[8]==sq[9]&&sq[8]!='')
 {
  winner(7,8,9);
   
 }
  else if(sq[1]==sq[4]&&sq[4]==sq[7]&&sq[1]!='')
 {
 winner(1,4,7);
   
 }
  else if(sq[2]==sq[5]&&sq[5]==sq[8]&&sq[5]!='')
 {
  winner(2,5,8);
   
 }
  else if(sq[3]==sq[6]&&sq[6]==sq[9]&&sq[3]!='')
 {
  winner(3,6,9);
   
 }
  else if(sq[1]==sq[5]&&sq[5]==sq[9]&&sq[5]!='')
 {
 winner(1,5,9);
   
 }
  else if(sq[3]==sq[5]&&sq[5]==sq[7]&&sq[5]!='')
 {
  winner(3,5,7);
   
 }

else if(i==9)
{
equal();
}
}
function game(value)
{ let element=document.getElementById(value);
   
 if( turn==='x' && element.innerHTML == '')
 {  
    element.innerHTML='x';
    element.style.color='#38bdf8';
    element.classList.add('frame');
    turn='o';
    title.innerHTML='o';
    element.innerHTML
    element.style.pointerEvents="none"
 }
else if(turn==='o' && element.innerHTML == ''){
    element.innerHTML='o';
    element.style.color='#ff6bfb';
     element.classList.add('frame');
    turn='x';
    title.innerHTML='x';
    element.style.pointerEvents="none"
 }
 com();
  
}
