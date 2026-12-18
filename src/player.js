class Player{
    constructor(gameScreen,left,top,width,height,imageSource){
        this.health = 10;
        this.score = 0;
        this.gameScreen = gameScreen;
        this.left = left;
        this.top = top;
        this.width = width;
        this.height = height;
        this.directionX = 0
        this.directionY = 0
        this.element = document.createElement('img')
        this.facingX = 1;
        this.facingY = 0;
        this.speed = 8;
        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.gameScreen.appendChild(this.element)

    }
    move() {
       if (this.directionX !== 0 || this.directionY !== 0) {
        this.facingX = this.directionX;
        this.facingY = this.directionY;
    }
        this.left += this.directionX * this.speed;
        this.top += this.directionY * this.speed;

        if (this.left <= 10) {
            this.left = 10;
        }
        if (this.top < 10) {
            this.top = 10;
        }

        // handles right hand side
        if (this.left > this.gameScreen.offsetWidth - this.width - 10) {
            this.left = this.gameScreen.offsetWidth - this.width - 10;
        }

        // handles bottom side
        if (this.top > this.gameScreen.offsetHeight - this.height - 10) {
            this.top = this.gameScreen.offsetHeight - this.height - 10;
        }
         //console.log(this.element.getBoundingClientRect())
        this.updatePosition()
    }

    updatePosition() {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
    }
    
    attack() {
    const spellSize = 40;
    const startLeft = this.left + this.width / 2 - spellSize / 2;
    const startTop = this.top + this.height / 2 - spellSize / 2;
    let dirX = this.facingX;
    let dirY = this.facingY;
    if (dirX === 0 && dirY === 0) {
        dirX = 1;
    }
    const len = Math.hypot(dirX, dirY);
    dirX /= len;
    dirY /= len;

    return new Spells(
        this.gameScreen,
        startLeft,
        startTop,
        this.facingX,
        this.facingY,
        "./images/Player-spell-Lumo.png"   // put any image here
    );
    
}
    
}