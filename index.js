


const buttonE1=document.getElementById("roll-button");

const diceE1=document.getElementById("dice");
const rollHistoryE1=document.getElementById("roll-history");



const diceFace=["&#9856","&#9857","&#9858","&#9859","&#9860","&#9861"];



     buttonE1.addEventListener("click",()=>{
    const randomIndex=Math.floor(Math.random()*6);
   
   const currentFace=diceFace[randomIndex];
   const diceNumber=randomIndex+1;
   //re-terigger animatiom
   diceE1.classList.remove("roll-animation");
    void diceE1.offsetWidth;
    diceE1.classList.add("roll-animation");
    


   // update dice on screen
   diceE1.innerHTML = currentFace;
    

   //add to history with actual dice number
   const listItem=document.createElement("li");
   listItem.innerHTML=`Rolled ${diceNumber};<span>${currentFace}</span>`;
   rollHistoryE1.prepend(listItem)
 });