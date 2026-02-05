const answerEl = document.getElementById("answer")
const guessBtn = document.getElementById("guessBtn")
const textboxEl = document.getElementById("textbox")
let ranNumber = 0
let inGame = true

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function changeText(text){
    answerEl.textContent = text
}

function resetGame(){
ranNumber = getRandomInt(100)
inGame = true
guessBtn.textContent = "Guess"
textboxEl.value = ""
changeText("")
console.log(ranNumber)
}

function checkGuess(guess){
if (inGame == true){
  if (!isNaN(guess)) {
    if (guess == ranNumber){
        changeText("You are correct")
        guessBtn.textContent = "Reset"
        inGame = false
    }else{
        if (guess> ranNumber){
            changeText("Lower")
        }else{
            changeText("Higher")
        }
    }
  }else{
changeText("This is not a number")
  }
}else{
    resetGame()
}

}

guessBtn.addEventListener("click", () => {
    checkGuess(textboxEl.value)
    guessBtn.animate([{transform: "rotate(0deg)"}, {transform: "rotate(360deg)"}], {duration: 2000});
})
resetGame()