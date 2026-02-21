const score = JSON.parse(localStorage.getItem('score')) || {
            wins: 0,
            Losses: 0,
            Ties: 0
        };

    updateScoreElement();

    function playGame(playerMove){
        const computerMove = pickComputerMove();
        let result = '';

        if(playerMove === 'Scissor'){
            if(computerMove === 'Rock')
            {
                result = 'You Loose.';
            }
            else if(computerMove === 'Paper'){
                result = 'You Win.';
            }
            else if(computerMove === 'Scissor'){
                result = 'Tie.';
            }
        }
        else if(playerMove === 'Paper'){
            if(computerMove === 'Rock')
            {
                result = 'You Win.';
            }
            else if(computerMove === 'Paper'){
                result = 'Tie.';
            }
            else if(computerMove === 'Scissor'){
                result = 'You Loose.';
            }
        }
        else if(playerMove === 'Rock'){
            if(computerMove === 'Rock')
            {
                result = 'Tie.';
            }
            else if(computerMove === 'Paper'){
                result = 'You Loose.';
            }
            else if(computerMove === 'Scissor'){
                result = 'You Win.';
            }
        }

        if(result === 'You Win.'){
            score.wins += 1;
        }
        else if(result === 'You Loose.'){
            score.Losses += 1;
        }
        else if(result === 'Tie.'){
            score.Ties += 1;
        }

        localStorage.setItem('score',JSON.stringify(score));

        updateScoreElement();

        document.querySelector('.js-result').innerHTML = result;

        document.querySelector('.js-moves').innerHTML = `You picked
    <img src="images/${playerMove}.jpeg" class="move-icon" alt="">
    Computer picked
    <img src="images/${computerMove}.jpeg" class="move-icon" alt="">`

//             alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
// Wins: ${score.wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`)
    }

    function updateScoreElement(){
        document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`;
    }

    function pickComputerMove(){
        let computerMove = '';
        const randomNumber = Math.random()

        if(randomNumber >= 0 && randomNumber < 1/3){
            computerMove = 'Rock';
        }
        else if(randomNumber >= 1/3 && randomNumber < 2/3){
            computerMove = 'Paper';
        }
        else if(randomNumber >= 2/3 && randomNumber < 1){
            computerMove = 'Scissor';
        }
        return computerMove;
    }