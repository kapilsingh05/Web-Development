// score will survive browser refresh.

    let scoreStr = localStorage.getItem('Score');
    let score;
    resetScore(scoreStr);

    function resetScore(scoreStr) {
      score = scoreStr ? JSON.parse(scoreStr) : {
        Win: 0,
        Tie: 0,
        Loss: 0,
      };

      score.displayScore = function () {
        return `Win: ${score.Win} , Loss: ${score.Loss} , Tie: ${score.Tie}`;
      };
      funResult();
    }

    let computerChoice;
    function funComputerChoice() {
      let randomNum = Math.random() * 3;
      if (randomNum > 0 && randomNum <= 1) {
        computerChoice = 'Stone';
      }
      else if (randomNum > 1 && randomNum <= 2) {
        computerChoice = 'Paper';
      }
      else {
        computerChoice = 'Scissor';
      }
    }

    function getResult(userMove, computerMove) {
      if (userMove === 'Stone') {
        if (computerMove === 'Stone') {
          score.Tie++;
          return 'TIE';
        } else if (computerMove === 'Paper') {
          score.Loss++;
          return 'You LOSS';
        } else if (computerMove === 'Scissor') {
          score.Win++;
          return 'You WIN';
        }
      }
      else if (userMove === 'Paper') {
        if (computerMove === 'Stone') {
          score.Win++;
          return 'You WIN';
        } else if (computerMove === 'Paper') {
          score.Tie++;
          return 'TIE';
        } else if (computerMove === 'Scissor') {
          score.Loss++;
          return 'You LOSS';
        }
      }
      else {
        if (computerMove === 'Stone') {
          score.Loss++;
          return 'You LOSS';
        } else if (computerMove === 'Paper') {
          score.Win++;
          return 'You WIN';
        } else if (computerMove === 'Scissor') {
          score.Tie++;
          return 'TIE'
        }
      }
    }

    function funResult(userMove, computerMove, result) {
      localStorage.setItem('Score', JSON.stringify(score));
      document.querySelector('#user-move').innerHTML =
        userMove !== undefined ? `You have chosen ${userMove}` : '';
      document.querySelector('#computer-move').innerHTML =
        computerMove !== undefined ? `Computer choice is ${computerMove}` : '';
      document.querySelector('#result').innerText =
        result !== undefined ? result : '';
      document.querySelector('#score').innerText = score.displayScore();
    }