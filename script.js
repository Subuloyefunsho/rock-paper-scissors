// get computer choice

let getComputerChoice = () => {
    let number = Math.floor((Math.random() *3 ) + 1);

    if(number === 1){
        return "rock"
    } else if(number === 2){
        return "paper"
    } else{
        return "scissors";
    }
}


// get human choice

function getHumanChoice(callback) {
  const selectionBtns = document.querySelectorAll('.selectionBtn');

  for (let i = 0; i < selectionBtns.length; i++) {
    const selectedBtn = selectionBtns[i];
    let btnText = selectedBtn.textContent.trim();

    selectedBtn.addEventListener('click', () => {
        if(humanSCore === 5 || computerScore === 5){
            return
        }
        let selected = "";
        if (btnText === "Rock") {
            selected = "rock";
        } else if (btnText === "Paper") {
            selected = "paper";
        } else if (btnText === "Scissors") {
            selected = "scissors";
        }

      callback(selected); // Passes 'selected' out to whatever function you gave it
    });
  }
}
/*
let getHumanChoice = () => {
    let choice = prompt("Enter your choice", "");
    return choice.toLowerCase();
}
*/
let humanSCore = 0;
let computerScore = 0;
const humanSCoreBoard = document.querySelector('.humanScore');
const computerScoreBoard = document.querySelector('.computerScore');
const winLoseMessage = document.querySelector('.winLose');



// Determine who win function

let playRound = (humanSelection) => {
    const computerSelection = getComputerChoice();
     if(
        (computerSelection === "rock" && humanSelection === "scissors") || 
        (computerSelection === "paper" && humanSelection === "rock") || 
        (computerSelection === "scissors" && humanSelection === "paper"))
    {
        console.log(`You loose! ${computerSelection} beats ${humanSelection}`);
        winLoseMessage.textContent =  `You loose! You chose: ${humanSelection}, computer chose: ${computerSelection}`;
        computerScore += 1;
        console.log(`computer score is: ${computerScore}  human score is: ${humanSCore}`);

    } else if(
        (humanSelection === "rock" && computerSelection === "scissors") || 
        (humanSelection === "paper" && computerSelection === "rock") || 
        (humanSelection === "scissors" && computerSelection === "paper"))
    {
        console.log(`You win! ${humanSelection} beats ${computerSelection}`);
        winLoseMessage.textContent =  `You win! You chose: ${humanSelection}, computer chose: ${computerSelection}`;
        humanSCore +=1;
        console.log(`computer score is: ${computerScore}  human score is: ${humanSCore}`);
    } else{
        winLoseMessage.textContent = `it is a draw! You both chose the same thing.`;
        console.log(`it is a draw! computer score is: ${computerScore}  human score is: ${humanSCore}`);
    }
    humanSCoreBoard.textContent = `Your score is: ${humanSCore}`;
    computerScoreBoard.textContent = `Computer score is: ${computerScore}`;
    getWinner();
}


// Winner message

let getWinner = () => {
    const finalMessage = document.createElement('P')
    
        if(humanSCore === 5){
            finalMessage.textContent = `Congratulations! You are the overall winner. You scored ${humanSCore}, while computer scored ${computerScore}.`;
            finalMessage.style.color = "green";
            winLoseMessage.remove();
            console.log(`Congratulations! You are the winner. You scored ${humanSCore}, while computer scored ${computerScore}.`);
        }else if(computerScore === 5){
            finalMessage.textContent = `Computer is the overall winner. You scored ${humanSCore}, while computer scored ${computerScore}.`;
            finalMessage.style.color = "red";
            winLoseMessage.remove();
            console.log(`Computer wins. You scored ${humanSCore}, while computer scored ${computerScore}.`)
        }
    document.body.appendChild(finalMessage);

    }
getHumanChoice(playRound);