
class Wizard{


    constructor(gameScreen,width,height,imageSource){
        this.health = 1
        this.gameScreen = gameScreen;
        this.left = Math.floor(Math.random() * 300 + 70);
        this.top = Math.floor(Math.random() * 300 + 70);
        this.width = width;
        this.height = height;
        this.directionX = 0
        this.directionY = 0
        this.lastMove = 0;
        /*this.wizards = [{
            name: 'Draco Malfoy', health: 2  
            }, 
            { name: 'Lucius Malfoy', health: 5
            }];*/
        this.element = document.createElement('img')

        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.element.style.transition = 'left 2.0s 0.4s ease, top 2.0s 0.4s ease'
        this.gameScreen.appendChild(this.element)

    }
   

    move() {
       // if (this.directionX !== 0 || this.directionY !== 0) {
        //this.facingX = this.directionX;
        //this.facingY = this.directionY;
       // }
        //this.left += this.directionX;
        //this.top += this.directionY;
        const now = Date.now();                    // current time in milliseconds
        if (now - this.lastMove < 1000) return;    // jumped less than 1 second ago? stop here
        this.lastMove = now; 
       
        this.left = Math.random() *  (this.gameScreen.offsetWidth - this.width-20);
        this.top =  Math.random() *  (this.gameScreen.offsetHeight - this.height-20);
console.log(this.left)
console.log(this.top)
       /* if (this.left <= 10) {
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
        }*/
         //console.log(this.element.getBoundingClientRect())
        this.updatePosition()
    }

    updatePosition() {
         //setInterval(() => {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
         //}, 400);
    }
}