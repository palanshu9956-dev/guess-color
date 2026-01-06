const ColorCodeContainer = document.getElementById("color-code")
const optionContainer = document.getElementById("options-container")
const scoreContainer =document.getElementById("score")
let randomColor = null;
let score = 0;

function genrateRandomNumberBetween(min,max){
   return min+Math.floor(Math.random()* (max-min+1))

}

function genrateRandomColorRGB(){
    const red = genrateRandomNumberBetween(0,255)
    const green = genrateRandomNumberBetween(0,255)
    const blue = genrateRandomNumberBetween(0,255)
    return `rgb(${red}, ${green}, ${blue})`


}
function incrementScore(){
    score+=1;
    scoreContainer.innerText = score;
}
function validateResult(el){

    console.log(el.target);
    const selectedColor = el.target.style.backgroundColor
    if(selectedColor === randomColor){
        incrementScore();
    }else{
        score =0;


    }
    window.localStorage.setItem("score",score)
    startGame();
}

function startGame(){
    score = Number(window.localStorage.getItem('score') ?? 0);
    scoreContainer.innerText = score;
    optionContainer.innerHTML = null;
    randomColor = genrateRandomColorRGB();
    ColorCodeContainer.innerText = randomColor;
    const ansIndex = genrateRandomNumberBetween(0,5);



    for(let i= 0;i<6;i++)
    {
        const div = document.createElement("div");
        div.addEventListener("click",validateResult);
        div.style.backgroundColor =  i === ansIndex ? randomColor : genrateRandomColorRGB();
        optionContainer.append(div)
    }

}
window.addEventListener("load",()=> startGame())
