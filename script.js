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
             
        function playRound(humanChoice, getComputerChoice){
               if (humanChoice.toLowerCase()== "rock" && getComputerChoice == "rock" || humanChoice.toLowerCase()== "paper" && getComputerChoice == "paper" || humanChoice.toLowerCase()== "scissors" && getComputerChoice == "scissors"){
                result.textContent = "Result : It's a tie!!"
                }
               else if (humanChoice.toLowerCase()== "rock" && getComputerChoice == "paper" || humanChoice.toLowerCase()== "paper" && getComputerChoice == "scissors"  || humanChoice.toLowerCase()== "scissors" && getComputerChoice == "rock"){
                  result.textContent="Result : You lost! Better luck next time";
                }
                else { 
                  result.textContent = " Result : You won!!";
                }
               }

    const rckbtn = document.querySelector('#rock');
    const prbtn = document.querySelector('#paper');
    const scrbtn = document.querySelector('#scissors');
    rckbtn.addEventListener('click',() => playRound('rock',getComputerChoice()));
    prbtn.addEventListener('click',()=>playRound('paper',getComputerChoice()));
    scrbtn.addEventListener('click',()=>playRound('scissors',getComputerChoice()));

    