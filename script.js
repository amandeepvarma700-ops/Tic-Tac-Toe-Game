let gameOver = false;
const winnerPatters = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let checkFunction =() =>{
    for(let pattern of winnerPatters){
        let a = arr[pattern[0]].innerHTML
        let b = arr[pattern[1]].innerHTML
        let c = arr[pattern[2]].innerHTML
        if(a!=""&&a==b&&a==c){
            alert("Winner!");
            gameOver = true;
            return;
        }
    }

}



let count= 0;
let space = document.querySelectorAll('.plane');
let reset = document.querySelector('#reset')
let arr = Array.from(space);
//<i class="fa-solid fa-check"></i>
//<i class="fa-solid fa-xmark"></i>
for(let i=0;i<space.length;i++){
    
    arr[i].addEventListener('click',()=>{
        if (gameOver) return;
        // arr[i].innerHTML = `<i class="fa-solid fa-check"></i>`
        if(count%2==0 && arr[i].innerHTML=="") {
            arr[i].innerHTML = `<i class="fa-solid fa-check"></i>`
            arr[i].style.backgroundColor = "green";
            count++;
            checkFunction();
        }
        else if(count%2!=0 && arr[i].innerHTML==""){
            if (gameOver) return;
            arr[i].innerHTML = `<i class="fa-solid fa-xmark"></i>`
            arr[i].style.backgroundColor = "red";
            count++;
            checkFunction();
        }
    });
}
reset.addEventListener('click',()=>{
    for(let i=0;i<space.length;i++){
        arr[i].innerHTML=``;
        count =0;
        arr[i].style.backgroundColor = "white";
        gameOver=false;
    }
})
