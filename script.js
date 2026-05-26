    let humanScore =0;
    let computerScore = 0;
       
       
       function getComputerChoice(){
        let choice = Math.floor(Math.random() * 3);
        if(choice==0){
            return "rock";
        }
        else if (choice==1){
            return "paper";
        }
        else {
            return "scissors";
        }
      }
    const result = document.querySelector("#result");
    const score=document.querySelector('#score')
        function playRound(humanChoice, getComputerChoice){
               if (humanChoice.toLowerCase()== "rock" && getComputerChoice == "rock" || humanChoice.toLowerCase()== "paper" && getComputerChoice == "paper" || humanChoice.toLowerCase()== "scissors" && getComputerChoice == "scissors"){
                result.textContent = "Result : It's a tie!!"
                humanScore++; computerScore++;
                }
               else if (humanChoice.toLowerCase()== "rock" && getComputerChoice == "paper" || humanChoice.toLowerCase()== "paper" && getComputerChoice == "scissors"  || humanChoice.toLowerCase()== "scissors" && getComputerChoice == "rock"){
                  result.textContent="Result : You lost! Better luck next time";
                  computerScore++;
                }
                else { 
                  result.textContent = " Result : You won!!";
                  humanScore++;
                }
                score.textContent = `User ${humanScore} | Computer ${computerScore}`;
                if (humanScore == 5 || computerScore == 5){
                if (humanScore > computerScore){
                result.textContent = "Congratulations! You won the game!!";
                }
                else if (humanScore < computerScore){
                result.textContent = "Sorry! You lost the game!!";
               }
                else {
                result.textContent = "It's a tie!!";
                }
            humanScore = 0;
            computerScore = 0;
        }
    }
    
    const rckbtn = document.querySelector('#rock');
    const prbtn = document.querySelector('#paper');
    const scrbtn = document.querySelector('#scissors');
    rckbtn.addEventListener('click',() => playRound('rock',getComputerChoice()));
    prbtn.addEventListener('click',()=>playRound('paper',getComputerChoice()));
    scrbtn.addEventListener('click',()=>playRound('scissors',getComputerChoice()));

    