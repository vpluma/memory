// ---- EMOJIS (8 pairs = 16 cards total) ----
var emojis = ["🐶","🐱","🐸","🦊","🐼","🐨","🦁","🐯"];


// ---- GAME STATE ----
var cards        = [];   // all 16 card objects
var flippedCards = [];   // the 1 or 2 cards currently flipped
var matches      = 0;
var tries        = 0;
var canClick     = true; // prevents clicking during a wrong-pair pause


// ---- SHUFFLE HELPER ----
// Goes through the array backwards and swaps each item
// with a random item before it (Fisher-Yates shuffle)
function shuffle(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var randomIndex = Math.floor(Math.random() * (i + 1));
    var temp        = array[i];
    array[i]        = array[randomIndex];
    array[randomIndex] = temp;
  }
  return array;
}


// ---- BUILD THE CARDS ARRAY ----
function makeCards() {
  var pairs = [];

  // Add each emoji twice to make a pair
  for (var i = 0; i < emojis.length; i++) {
    pairs.push({ emoji: emojis[i], matched: false });
    pairs.push({ emoji: emojis[i], matched: false });
  }

  return shuffle(pairs);
}


// ---- DRAW THE GRID ----
function drawGrid() {
  var grid = document.getElementById("grid");
  grid.innerHTML = ""; // clear old cards

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];

    var btn = document.createElement("button");
    btn.className = "card";
    btn.dataset.index = i; // remember which card this button is

    if (card.matched) {
      btn.className = "card matched";
      btn.innerText = card.emoji;
    } else if (card.flipped) {
      btn.className = "card flipped";
      btn.innerText = card.emoji;
    } else {
      btn.innerText = ""; // face down — hide the emoji
    }

    btn.onclick = function() {
      flipCard(this.dataset.index);
    };

    grid.appendChild(btn);
  }
}


// ---- UPDATE SCORE DISPLAY ----
function updateInfo() {
  document.getElementById("info").innerText =
    "Matches: " + matches + "  |  Tries: " + tries;
}


// ---- FLIP A CARD ----
function flipCard(index) {

  // Don't allow clicking if we're waiting, or card is already flipped
  if (!canClick)              return;
  if (cards[index].flipped)   return;
  if (cards[index].matched)   return;

  // Flip this card face up
  cards[index].flipped = true;
  flippedCards.push(index);
  drawGrid();

  // If two cards are flipped, check for a match
  if (flippedCards.length === 2) {
    tries = tries + 1;
    updateInfo();
    checkForMatch();
  }
}


// ---- CHECK IF THE TWO FLIPPED CARDS MATCH ----
function checkForMatch() {
  var firstIndex  = flippedCards[0];
  var secondIndex = flippedCards[1];

  var firstCard  = cards[firstIndex];
  var secondCard = cards[secondIndex];

  if (firstCard.emoji === secondCard.emoji) {

    // It's a match!
    firstCard.matched  = true;
    secondCard.matched = true;
    flippedCards = [];
    matches = matches + 1;
    updateInfo();
    drawGrid();

    // Did the player find all 8 pairs?
    if (matches === emojis.length) {
      document.getElementById("message").innerText =
        "🎉 You won in " + tries + " tries!";
    }

  } else {

    // Not a match — pause, then flip them back over
    canClick = false;

    setTimeout(function() {
      cards[firstIndex].flipped  = false;
      cards[secondIndex].flipped = false;
      flippedCards = [];
      canClick = true;
      drawGrid();
    }, 1000); // wait 1 second before hiding them

  }
}


// ---- START (OR RESTART) THE GAME ----
function startGame() {
  cards        = makeCards();
  flippedCards = [];
  matches      = 0;
  tries        = 0;
  canClick     = true;

  document.getElementById("message").innerText = "";
  updateInfo();
  drawGrid();
}


// Kick off the game when the page loads
startGame();