class Game {
    constructor() {
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('end-screen')

        this.player = new Player(
            this.gameScreen,
            100,
            250,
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
        this.playerSpells = [];
        this.wizardSpells = [];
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
        this.playerSpells.push(this.player.attack());
        //console.log("spells count:", this.spells.length);
    }
    update() {
        //player move
        this.player.move();
        for (let i = 0; i < this.playerSpells.length; i++) {
            const playerSpell = this.playerSpells[i];
            playerSpell.move();
            //if(spell.didCollide(this.wizard)){
            if (playerSpell.didCollideWizard(this.wizard)) {
                this.playerSpells.splice(j,1);
                playerSpell.element.remove();
                const wizard = this.wizard;
                wizard.health -=1;
                console.log("wizard health" + wizard.health);       
                
                if (wizard.health < 1) {
                    wizard.element.remove();
                    this.player.score++;
                    console.log("wizard health is 0" + wizard.health);
                    console.log(this.player.score);
                }

            }

            if (playerSpell.isOffScreen()) {
                playerSpell.element.remove();
                this.playerSpells.splice(i, 1);
                i--;
            }
        }
        //wizard move

        if (this.wizard.move()) {
            console.log("left" + this.wizard.left);
            console.log("top" + this.wizard.top);
            
            if (this.wizardSpells.length < 1) {
               // const delaySpell = setTimeout((
                this.wizardSpells.push(this.wizard.attack(this.player));
                //,1000);
            }
            //clearTimeout(delaySpell);
            console.log(this.wizardSpells)
        }
       

        for (let j = 0; j < this.wizardSpells.length; j++) {
            const wizardSpell = this.wizardSpells[j];
            wizardSpell.move();
            if (wizardSpell.didCollidePlayer(this.player) ){
                this.wizardSpells.splice(j,1);
                wizardSpell.element.remove();
                const player = this.player;
                player.health--;
                 console.log("player health " + player.health);
                
                if (player.health < 1) {
                   
                   this.endGame();
                   
                }

            }

            console.log("inside wizard spell");
            if (wizardSpell.isOffScreen()) {
                wizardSpell.element.remove();
                this.wizardSpells.splice(j, 1);
                j--;
            }
        }

    }

     endGame() {
        this.player.element.remove()
        //this.obstacles.forEach(obstacle => {
          //  obstacle.element.remove()
        //})
        this.wizard.element.remove(),
    
        this.gameIsOver = true
        this.gameScreen.style.display = 'none'
        this.gameEndScreen.style.display = 'block'
    }
}
