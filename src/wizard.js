
class Wizard{
    constructor(gameScreen,width,height,imageSource){
        this.health = 3
        this.spells = []
        this.gameScreen = gameScreen;
        this.left = Math.floor(Math.random() * 300 + 1000);
        this.top = Math.floor(Math.random() * 300 + 200);
        this.width = width;
        this.height = height;
        this.directionX = 0
        this.directionY = 0
        this.lastMove = 0;
        this.element = document.createElement('img')

        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.element.style.transition = 'left 1.2s 0.4s ease, top 1.2s 0.4s ease'
        this.gameScreen.appendChild(this.element)

    }
    move() {
      
        const now = Date.now();                    // current time in milliseconds
        if (now - this.lastMove < 1000) return;    
        this.lastMove = now; 
       
        this.left = Math.random() *  (this.gameScreen.offsetWidth - this.width-20);
        this.top =  Math.random() *  (this.gameScreen.offsetHeight - this.height-20);

        this.updatePosition()

        return true
     }

    updatePosition() {
         //setInterval(() => {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
         //}, 400);
    }

    attack(player){
       // this.wizard = wizard;
        this.player = player;
        console.log(this.player);
        
        //console.log("inside wizard attack");
        const spellSize = 10;
        //const wizardX = this.left + this.width / 2 - spellSize / 2;
        //const wizardY = this.top + this.height / 2 - spellSize / 2;
        const screenRect = this.gameScreen.getBoundingClientRect();
        const wizardRect = this.element.getBoundingClientRect();
        const wizardX = wizardRect.left - screenRect.left + wizardRect.width / 2 - spellSize / 2;
        const wizardY = wizardRect.top - screenRect.top + wizardRect.height / 2 - spellSize / 2;
        const playerX = this.player.left + this.player.width / 2;
        const playerY = this.player.top + this.player.height / 2;

        // direction vector from wizard to player, normalized to length 1
        let facingX = playerX - wizardX;
        let facingY = playerY - wizardY;
        const length = Math.hypot(facingX, facingY) || 1;
        facingX /= length;
        facingY /= length;
 
    //console.log("wizardSpell");

       return new Spells(
        this.gameScreen,
        wizardX,
        wizardY,
        facingX,
        facingY,
        "./images/Deatheater-spell-Lumo.png"   // put any image here
    );
        
    }
}