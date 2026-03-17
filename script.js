'use strict';

const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const name0El = document.querySelector('#name--0');
const name1El = document.getElementById('name--1');

let scores, currentScore, activePlayer, playing;

const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
  diceEl.classList.add('hidden');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  name0El.textContent = 'Player 1';
  name1El.textContent = 'Player 2';
};
init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

const hold = function () {
  scores[activePlayer] += currentScore;
  // console.log(scores[activePlayer]);
  // console.log(scores[activePlayer]);
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];
};

const winner = function () {
  playing = false;
  if (activePlayer == 0) {
    document.querySelector(`#name--${activePlayer}`).textContent =
      `Player 1 wins`;
  } else {
    document.querySelector(`#name--${activePlayer}`).textContent =
      `Player 2 wins`;
  }
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add('player--winner');
  diceEl.classList.add('hidden');
};

//Rolling the dice
btnRoll.addEventListener('click', function () {
  if (playing) {
    //1.Generatin the random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;

    //2. Displaying the dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    //3.Check for rolled 1. if true switch to next player

    if (dice !== 1) {
      //add to current score
      currentScore = dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
      hold();
      if (scores[activePlayer] >= 50) {
        winner();
      }
    } else {
      switchPlayer();
    }
    // current0El.textContent = currentScore;
  }
});

btnNew.addEventListener('click', init);
