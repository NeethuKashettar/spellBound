class Spells{
   
     constructor(gameScreen,left,top,directionX,directionY,imageSource){
        this.gameScreen = gameScreen;
        this.left = left;
        this.top = top;
        this.width = 40;
        this.height = 40;
        this.directionX = directionX
        this.directionY = directionY
        this.speed = 8
        this.element = document.createElement('img')

        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.gameScreen.appendChild(this.element)

    }
     move() {
        this.left += this.directionX * this.speed;
        this.top += this.directionY * this.speed;
        this.element.style.left = `${this.left}px`;
        this.element.style.top = `${this.top}px`;
    }
    isOffScreen() {
        return (
            this.left < -this.width ||
            this.top < -this.height ||
            this.left > this.gameScreen.offsetWidth ||
            this.top > this.gameScreen.offsetHeight
        );
    }

    didCollidePlayer(player) {
        const spellRect = this.element.getBoundingClientRect()
        const playerRect = player.element.getBoundingClientRect()
        
        if (
            spellRect.left < playerRect.right  &&
            spellRect.right > playerRect.left &&
            spellRect.top < playerRect.bottom &&
            spellRect.bottom > playerRect.top
        ) {
            //console.log("inside player collide");
            return true; 
        } else {
            return false;
        }
    }
    didCollideWizard(wizard) {
        const spellRect = this.element.getBoundingClientRect()
        const wizardRect = wizard.element.getBoundingClientRect()
        if (
            spellRect.left < wizardRect.right  &&
            spellRect.right > wizardRect.left &&
            spellRect.top < wizardRect.bottom &&
            spellRect.bottom > wizardRect.top
        ) {
            //console.log("inside wizard collide");
            return true;
        } else {
            return false;
        }
    }
}


