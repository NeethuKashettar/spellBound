
class Game {
    constructor() {
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('end-screen')
        this.score = document.getElementById('score')
        this.health = document.getElementById('health')
        this.finalScore = document.getElementById('finalScore')
        this.player = new Player(
            this.gameScreen,
            100,
            250,
            100,
            150,
            "./images/HP-Lumo.png"
        );
        //this.wizardArray = []; 
        this.wizard = new Wizard(
            this.gameScreen,
            200,
            200,
            "./images/Deatheater-Lumo.png"
        );
        /*this.wizard2 = new Wizard( 
            this.gameScreen,
            6,
            120,
            120,
            "./images/Dementor.png"
         );
        *[{
            name: 'Draco Malfoy', health: 2 , imageSource: "./images/Dementor.png" 
            }, 
            { name: 'Lucius Malfoy', health: 5 , imageSource: "./images/wizard.png"
            }];
        */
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
        this.score.innerText = (`Score: ${this.player.score}`);
        this.health.innerText = (`Health: ${this.player.health}`);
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
    }
    update() {
        this.player.move();
        for (let i = 0; i < this.playerSpells.length; i++) {
            const playerSpell = this.playerSpells[i];
            playerSpell.move();
            if (playerSpell.didCollideWizard(this.wizard)) {
                this.playerSpells.splice(i,1);
                playerSpell.element.remove();
                this.wizard.health -= 1;
                
                if (this.wizard.health < 1) {
                    this.wizard.element.remove();
                    this.score.innerText = (`Score: ${this.player.score++}`);
                    this.wizard =new Wizard( 
                    this.gameScreen,
                     200,
                     200,
                    "./images/Dementor-Lumo.png");
                    }
                }       
            if (playerSpell.isOffScreen()) {
                playerSpell.element.remove();
                this.playerSpells.splice(i, 1);
                i--;
            } 
        }
        if (this.wizard.move()) {
            if (this.wizardSpells.length < 1) {
                this.wizardSpells.push(this.wizard.attack(this.player));           
            }
        }    
        
        for (let j = 0; j < this.wizardSpells.length; j++) {
            const wizardSpell = this.wizardSpells[j];
            wizardSpell.move();
            if (wizardSpell.didCollidePlayer(this.player) ){
                this.wizardSpells.splice(j,1);
                wizardSpell.element.remove();
                this.health.innerText = (`Health: ${this.player.health--}`);
                
                if (this.player.health < 1) {
                   this.endGame();                   
                }
            }
          
            if (wizardSpell.isOffScreen()) {
                wizardSpell.element.remove();
                this.wizardSpells.splice(j, 1);
                j--;
            }
        }
    }

     endGame() {
        this.player.element.remove()
        this.wizard.element.remove() 
        this.gameIsOver = true
        this.finalScore.innerText = (`Your Score is: ${this.player.score}`);
        this.gameScreen.style.display = 'none'
        this.gameEndScreen.style.display = 'flex'
    }
}

