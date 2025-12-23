let btn=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbutton");
let newgamebtn=document.querySelector(".new");
let msgcontainer=document.querySelector(".msgcontainer");
let msg=document.querySelector("#msg");
let turnO=true;
const point=document.getElementById("background-music");
const yeyy=document.getElementById("background-music1");
const winpatterns=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];
btn.forEach((box)=>{
  box.addEventListener("click",()=>{
console.log("Box was clicked");
point.play();
if(turnO){
  box.innerText="O";
  turnO=false;
  box.style.color="red";
}
else{
  box.innerText="X";
  turnO=true;

}
box.disabled=true;
checkwinner();
});
});


const showwinner=(winner)=>{
  msg.innerText="Congratulations, winner is "+ winner;
  msgcontainer.classList.remove("hide");
  disabledboxes();
yeyy.play();
msg.style.fontWeight="bold";
msg.style.color="gold";
}

//check winner
const checkwinner=()=>{
  for(let pattern of winpatterns){
 let pos1val=btn[pattern[0]].innerText;
 let pos2val=btn[pattern[1]].innerText;
 let pos3val=btn[pattern[2]].innerText;

 if(pos1val!="" && pos2val!="" && pos3val!=""){
 if(pos1val===pos2val && pos2val===pos3val){
  console.log("winner",pos1val);
  showwinner(pos1val);
 }
  }
}
};
//enable boxes
const enabledboxes=()=>{
  for(box of btn){
    box.disabled=false;
    box.innerText="";
  }
}
//disable boxes
const disabledboxes=()=>{
  for(let box of btn){
    box.disabled=true;
  }
}
//To reset the game
const resetgame=()=>{
  turnO=true;
  enabledboxes();
  msgcontainer.classList.add("hide");
}
//Callback to button
newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
