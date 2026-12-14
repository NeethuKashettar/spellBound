class Player{
    construtor(gameScreen,left,top,width,height,imageSource){
        this.health = 100;
        this.gameScreen = gameScreen;
        this.left = left;
        this.top = top;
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
        this.gameScreen.appendChild(this.image)

    }
    move(){

    }
    
    attack(){

    }


    receiveDamage(){
        
    }
}