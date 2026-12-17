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
            if (playerSpell.didCollide(this.wizard)) {
                const wizard = this.wizard;
                wizard.health--;
                if (wizard.health < 1) {
                    wizard.element.remove();
                    this.player.score++;
                    console.log(wizard.health);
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
        //this.wizard.move();
        // const playerRect = this.player.element.getBoundingClientRect();

        if (this.wizard.move()) {
            if (this.wizardSpells.length < 1) {
                this.wizardSpells.push(this.wizard.attack(this.player));
            }
            console.log(this.wizardSpells)
        }
        // this.player = this.player.element.getBoundingClientRect()
        //this.wizardSpells.push(this.wizard.attack(this.player));

        for (let j = 0; j < this.wizardSpells.length; j++) {
            const wizardSpell = this.wizardSpells[j];
            wizardSpell.move();
            console.log("inside wizard spell");
            if (wizardSpell.isOffScreen()) {
                wizardSpell.element.remove();
                this.wizardSpells.splice(j, 1);
                j--;
            }
        }

    }
}
