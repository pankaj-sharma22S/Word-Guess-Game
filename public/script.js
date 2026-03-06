async function startGame(){
   
     const length = localStorage.getItem("gameLength")  
    
    const response = await fetch("/start",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({length:length})
    })

    const data = await response.json()

    document.getElementById("result").innerText = data.message
}

async function submitGuess() {
    const guessInput = document.getElementById("guess");
    const guess = guessInput.value;

    const length = localStorage.getItem("gameLength");

    document.getElementById("error").innerText = "";
    document.getElementById("result").innerText = "";

    // Check length validation
    if (guess.length != length) {
        document.getElementById("error").innerText =
            "Error: Word must be exactly " + length + " letters.";
        guessInput.value = "";
        return;
    }

    try {
        const response = await fetch("/guess", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ guess: guess })
        });

        const data = await response.json();

        document.getElementById("result").innerText = data.result;
        document.getElementById("attempts").innerText = "Attempts: " + data.attempts;

        guessInput.value = ""; 

     
        if(data.result === "correct") {
             document.getElementById("result").innerText =
    "🎉 Correct! Attempts: " + data.attempts;
            setTimeout(function(){
            const playAgain = confirm("🎉 You guessed the word! Do you want to play again?");
            if(playAgain) {
               window.location.href = "index.html";
               
            } else {
               
                guessInput.disabled = true;
                document.querySelector("button").disabled = true;
            }
        },2000)
        }
    
    } catch(error) {
        document.getElementById("error").innerText = "Server error. Try again.";
        guessInput.value = "";
    }
}


function goToGame(){

    const length = document.getElementById("length").value

    localStorage.setItem("gameLength", length)

    window.location.href = "game.html"
}


function showValue(value){
    document.getElementById("value").innerText = value
}
function goToGame(){

    const length = document.getElementById("length").value

   
    localStorage.setItem("gameLength", length)

    window.location.href = "game.html"
}
function showValue(value){
    document.getElementById("value").innerText = value
}
//TIME CLOCK
function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if(hours < 10) hours = "0" + hours;
    if(minutes < 10) minutes = "0" + minutes;
    if(seconds < 10) seconds = "0" + seconds;

    const time = hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").innerText = time;
}
updateClock();
setInterval(updateClock,1000);
//  stages
function showValue(value){

    document.getElementById("value").innerText = value

    let difficulty = ""

    if(value <= 4){
        difficulty = "Low"
    }
    else if(value <= 6){
        difficulty = "Medium"
    }
    else{
        difficulty = "High"
    }

    document.getElementById("difficulty").innerText = "Difficulty: " + difficulty
}