class Game{
    constructor(){
         this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('end-screen')

        this.player = new Player(
        this.gameScreen,
        200,
        500,
        100,
        150,
        ""
        );
        this.height = 600
        this.width = 500
        this.obstables = []
        this.score = 0
        this.lives = 3
    }
    startGame(){
        
    }
}