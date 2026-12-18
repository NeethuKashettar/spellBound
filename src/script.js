window.onload = function () {
  const startButton = document.getElementById("start-button");
  const restartButton = document.getElementById("restart-button");
  const music = new Audio("./sounds/harryMusic.mp3");
  const button = document.getElementById("playBtn");
  music.loop = true;

   startButton.addEventListener("click", function () {
    startGame();
   });

  function startGame() {
    console.log("start game");
    game = new Game()
    game.startGame()
  }

  function handleKeyDown(event) {
    if (event.key === 'a') {
      game.player.directionX = -1
    }
    else if (event.key === 'd') {
      game.player.directionX = 1
    }
    else if (event.key === 'w') {
      game.player.directionY = -1
    }
    else if (event.key === 's') {
      game.player.directionY = 1
    }
    else if (event.key === 'i') {
    game.castSpell();
}
  }
  window.addEventListener('keyup', (event) => {
  if (event.key === 'a' || event.key === 'd') game.player.directionX = 0;
  if (event.key === 'w' || event.key === 's') game.player.directionY = 0;
  });
  window.addEventListener('keydown', (e) => handleKeyDown(e))

  restartButton.addEventListener("click", function () {
    restartGame();
  }) 

  function restartGame() {
    location.reload();
  }
  button.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    button.textContent = "Mute";
  } else {
    music.pause();
    music.currentTime = 0;   // go back to the start
    button.textContent = "Play";
  }
  });
};
