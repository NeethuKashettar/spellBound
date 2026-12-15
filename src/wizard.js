class Wizard{
    constructor(gameScreen,top,width,height,imageSource){
        this.gameScreen = gameScreen;
        this.left = Math.floor(Math.random() * 300 + 70);
        this.top = Math.floor(Math.random() * 300 + 70);
        this.width = width;
        this.height = height;
        this.directionX = 0
        this.directionY = 0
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
       // if (this.directionX !== 0 || this.directionY !== 0) {
        //this.facingX = this.directionX;
        //this.facingY = this.directionY;
       // }
        //this.left += this.directionX;
        //this.top += this.directionY;
       
        this.left = `${Math.random() * 300}px`;
        this.top = `${Math.random() * 200}px`;
       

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
         setInterval(() => {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
         }, 400);
    }
}