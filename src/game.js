class Game{
    constructor(){
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('end-screen')

        this.player = new Player(
        this.gameScreen,
        200,
        500,
        100,
        150,
        "./images/playerTemp.png"
        );
         this.wizard = new Wizard(
        this.gameScreen,
        120,
        120,
        "./images/wizard.png"
        );
        this.height = 1000
        this.width = 1000
        //this.obstables = []
        this.score = 0
        this.health = 3
        this.spells = [];
        this.gameLoopFrequency = Math.round(1000 / 60);
    }
    startGame() {
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width = `${this.width}px`;
        this.startScreen.style.display = 'none';
        this.gameScreen.style.display = `block`;

        this.gameIntervalId = setInterval(() => {
            this.gameLoop()
        }, this.gameLoopFrequency)

    }

    gameLoop() {
        this.update()
        if (this.gameIsOver) {
            clearInterval(this.gameIntervalId);
        }
    }
    castSpell() {
    this.spells.push(this.player.attack());
    //console.log("spells count:", this.spells.length);
    }
    update() {
        //player move
            this.player.move();
        for (let i = 0; i < this.spells.length; i++) {
        const spell = this.spells[i];
        spell.move();
        //if(spell.didCollide(this.wizard)){
            if(spell.didCollide(this.wizard)){
            const wizard = this.wizard;
            wizard.health --;
            if(wizard.health < 1){
                wizard.element.remove();
                console.log(wizard.health);
            }
    }

    if (spell.isOffScreen()) {
        spell.element.remove();
        this.spells.splice(i, 1);
        i--;
        }
    }
    //wizard move
        this.wizard.move();
        
}

}
        /*
        // Check for collision and if Wizard is still on the screen
        for (let i = 0; i < this.obstacles.length; i++) {
            const obstacle = this.obstacles[i];
            obstacle.move();

            // If the player's car collides with an obstacle
            if (this.player.didCollide(obstacle)) {
                // Remove the obstacle element from the DOM
                obstacle.element.remove();
                // Remove obstacle object from the array
                this.obstacles.splice(i, 1);
                // Reduce player's lives by 1
                this.lives--;
                // Update the counter variable to account for the removed obstacle
                i--;
            } // If the obstacle is off the screen (at the bottom)
            else if (obstacle.top > this.height) {
                // Increase the score by 1
                this.score++;
                // Remove the obstacle from the DOM
                obstacle.element.remove();
                // Remove obstacle object from the array
                this.obstacles.splice(i, 1);
                // Update the counter variable to account for the removed obstacle
                i--;
            }
        }
        
        // If the lives are 0, end the game
        if (this.health === 0) {
            this.endGame();
        }*/
/*
        // Create a new obstacle based on a random probability
        // when there is no other obstacles on the screen
        if (Math.random() > 0.98 && this.obstacles.length < 1) {
            this.obstacles.push(new Obstacle(this.gameScreen));
        }*/


    /*endGame() {
        this.player.element.remove()
        this.obstacles.forEach(obstacle => {
            obstacle.element.remove()
        })
        this.gameIsOver = true
        this.gameScreen.style.display = 'none'
        this.gameEndScreen.style.display = 'block'
    }*/




        
    
