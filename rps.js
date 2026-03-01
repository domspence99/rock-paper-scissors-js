/*PLAN
Write a function to randomly return rock, paper or scissors
Write a function to get user choice
Write a function to keep scores
Write a round function (player v computer)
Write logic to play 5 rounds

PSEUDOCODE
1. Function to get computer input
- create function named getComputerChoice
- INPUTS (none) 
- OUTPUTS (returns rock, paper or scissors string)
- randomise number 1-3 (create function for)
- switch case statement to assign r/p/s & return string
- default to return error message
*/
//FUNCTION TO GENERATE RANDOM INTEGER BETWEEN 2 VALUES (INCLUSIVE)
function getRandomInt(min,max){
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); 
}

//FUNCTION TO GET COMPUTER CHOICE (RETURNS ROCK/PAPER/SCISSORS)
function getComputerChoice(){
    let randomInt = getRandomInt(1,3); 
    switch(randomInt){
        case 1: 
            return "Rock"
        case 2:
            return "Paper"
        case 3: 
            return "Scissors"
        default:
            return "Error"
    }
}


/*
2. Write a function to get user choice
- Create a function named getHumanChoice
- Use prompt to retreive human choice and store into variable
- Don't worry about input validation
*/
//Arrow function for getHumanChoice (returns user inputted string)
let getHumanChoice = () => prompt("Please enter: rock, paper, or scissors");

/*
3. Write a function to play 1 round
- create function named playRound that takes in humanChoice and computerChoice as arguments
- case-sensitise the humanChoice input to accept rock ROCK or Rock e.g
- use a switch statement to compare determine game logic, who wins
- in each scenario print who wins 
- return result 0,1,2,3 (draw, human, computer, error)

*/
function playRound(human, computer) {
    human = human.toLowerCase(); //Convert inputs to lower case
    computer = computer.toLowerCase();
    console.log(`Choices: Human ${human}, Computer ${computer}`)
    switch(human){
        //DRAW HUMAN == COMPUTER
        case computer:
            // console.log(`Computer is ${computer}, human is ${human} = draw`);
            return 0;
        case "rock":
            if(computer === "paper") {
                console.log(`You lose! ${computer} beats ${human}`);
                return 2; //winner is computer
            }
            else if(computer === "scissors"){
                console.log(`You win! ${human} beats ${computer}`);
                return 1;// winner is human
            }
            else console.log("Rock switch error");
            return 3; //return error
        case "paper":
            if(computer === "scissors") {
                console.log(`You lose! ${computer} beats ${human}`);
                return 2; //winner is computer
            }
            else if(computer === "rock"){
                console.log(`You win! ${human} beats ${computer}`);
                return 1; //winner is human
            }
            else console.log("Paper switch error");
            return 3; //return error
        case "scissors":
            if(computer === "rock") {
                console.log(`You lose! ${computer} beats ${human}`);
                return 2; //winner is computer
            }
            else if(computer === "paper"){
                console.log(`You win! ${human} beats ${computer}`);
                return 1; //winner is human
            }
            else console.log("scissors switch error");
            return 3; //return error
        default:
            console.log("We have an error");
            return 3; //return error
    }
}

/*
4. Write a full game loop function (5 rounds)
- create a function called playGame that accepts no parameters
- move score variables and game functions inside 
- loop over 5 times and call playRound each time
- at the end of loop print scores and declare winner
*/


//MAIN GAME LOOP
function playGame() {
    //Set scores
    let humanScore = 0;
    let computerScore = 0;
    
    //Loop for 5 rounds
    for(i=0;i<=5;i++){
        let computerChoice = getComputerChoice(); //Randomise computer choice
        let humanChoice = getHumanChoice(); //Ask human choice
        console.clear(); 
        let winner = playRound(humanChoice, computerChoice); //Winner is returned 
        //Switch case to update scores
        switch(winner){
            case 0:
                console.log("Round result: Draw");
                break;
            case 1:
                console.log("Round result: Human");
                humanScore++;
                break;
            case 2:
                console.log("Round result: Computer");
                computerScore++;
                break;
            case 3: 
                console.log("Round result: Error");
                break;
        }
        //Prints final score
        console.log(`Scores: Human: ${humanScore}, Computer: ${computerScore}`);

    }
}

playGame();


