const boxes= document.querySelectorAll(".button");
const resultMsg=document.querySelector(".result-msg");
const reset=document.querySelector(".reset");
const player=document.querySelector("#player");
const wins=document.querySelector("#wins");


console.log(boxes.length);
const you="X";
const comp="O";
let winner="";
let gameOn=true;
let isDraw=false;
const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

function computerMove(){
    // using spread operator to convert nodelist into array and using filter() method to select empty boxes
    // we can also use for loop to get same array 
    const emptyBoxes=[...boxes].filter((box)=>{
        return box.textContent==="";
    });
    console.log(emptyBoxes);
    if(emptyBoxes.length === 0) return;
    let index=Math.floor(Math.random() * emptyBoxes.length);  
    emptyBoxes[index].textContent = comp;
}

function checkWinner(){
    winPattern.forEach(arr =>{
        
        if(boxes[arr[0]].textContent !=="")
        {
            if((boxes[arr[0]].textContent==boxes[arr[1]].textContent) && (boxes[arr[1]].textContent==boxes[arr[2]].textContent))
            {
                console.log(boxes[arr[0]].textContent, "wins");
                winner=boxes[arr[0]].textContent;
            }
        }
    });
}  

function checkDraw(){
    const emptyBoxes=[...boxes].filter((box)=>{
        return box.textContent==="";
    });

    if(emptyBoxes.length === 0) isDraw=true;

}

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(!gameOn) return;
        if(box.textContent==="")
       {
        box.textContent=you;
        checkWinner();
        if(winner !==""){
        console.log(resultMsg);
        player.textContent=winner;
        player.classList.add("apply");
        if(winner==="X") player.style.color="green";
        else player.style.color="red";
        wins.textContent="win!";
        gameOn=false
        return;
        }
        computerMove();
        checkWinner();
        if(winner !==""){
        return;
        }
       }
       checkDraw();
       if(isDraw==true)
       {
        gameOn=false;
        console.log("draw");
        return;
       }
    });
});

reset.addEventListener("click",()=>{
    resultMsg.textContent="";
    boxes.forEach((box)=>{
        box.textContent="";
    });
});