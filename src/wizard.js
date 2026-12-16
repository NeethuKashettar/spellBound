
class Wizard{


    constructor(gameScreen,width,height,imageSource){
        this.health = 2
        this.spells = []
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
      
        const now = Date.now();                    // current time in milliseconds
        if (now - this.lastMove < 1000) return;    // jumped less than 1 second ago? stop here
        this.lastMove = now; 
       
        this.left = Math.random() *  (this.gameScreen.offsetWidth - this.width-20);
        this.top =  Math.random() *  (this.gameScreen.offsetHeight - this.height-20);
        //console.log(this.left)
        //console.log(this.top)
        
       

        this.updatePosition()

            }

    updatePosition() {
         //setInterval(() => {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
         //}, 400);
    }

    attack(player){
        console.log(player);
    const spellSize = 5;
    const wizardX = this.left + this.width / 2 - spellSize / 2;
    const wizardY = this.top + this.height / 2 - spellSize / 2;
    const playerX = player.left + player.width / 2;
    const playerY = player.top + player.height / 2;

        // direction vector from wizard to player, normalized to length 1
        //let facingX = playerX - wizardX;
        //let facingY = playerY - wizardY;
        //const length = Math.hypot(facingX, facingY) || 1;
        //facingX /= length;
        //facingY /= length;

    this.facingX = playerX
    this.facingY = playerY
    //this.facingX = 0
    //this.facingY = 0
    console.log("wizardSpell")

       return new Spells(
        this.gameScreen,
        wizardX,
        wizardY,
        this.facingX,
        this.facingY,
        "./images/spellTemp.png"   // put any image here
    );
        

    }
}