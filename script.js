document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('startBtn');
    const scoreDisplay = document.getElementById('score');
    const scoreSumitForm = document.getElementById('scoreSumitForm')
    const grid = 20;
    const validKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'];
    const imageOverlay = document.getElementById('imageOverlay');

    
    let BGM = new Audio('audio/沙威瑪.mp3');BGM.volume = 0.1;
    let BGM_LOOP_START_TIME = 3.3; 
    let BGM_LOOP_END_TIME = 76;
    BGM.addEventListener('timeupdate', function() {
        if (this.currentTime >= BGM_LOOP_END_TIME) {
            this.currentTime = BGM_LOOP_START_TIME;
        }
    });
    let scoresound  = new Audio('audio/scoresound.mp3');scoresound.volume = 0.3;
    let gameoverSound =  new Audio('audio/gameover.mp3');gameoverSound.volume = .3
    let snakeBodyImg = new Image();snakeBodyImg.src = 'image/snake/body/body.png';
    let FoodImg = new Image();FoodImg.src = 'image/food/Food.png';
    let snakeheadImg = new Image();snakeheadImg.src = 'image/snake/head/head.png'; 
    

    const pageBackground = document.querySelector('.page-background');

 
 
    let count = 0;
    let snake = [{x: 80, y: 140}, {x: 60, y: 140}, {x: 40, y:140}];
    let dx = grid;
    let dy = 0;
    let inputQueue = [];
    let food = {x: 0, y: 0};
    let running = false; 
    let waitingForKey = false;
    let isInputLocked = false;
    function getFirstFood() {
        food.x = 240;
        food.y = 140;
    }
    function getRandomFood() {
    let onSnake;
        do {
            food.x = Math.floor(Math.random() * (canvas.width / grid)) * grid;
            food.y = Math.floor(Math.random() * (canvas.height / grid)) * grid;
            onSnake = snake.some(part => part.x === food.x && part.y === food.y);
        } while (onSnake);
    }


    getFirstFood();
    
    function gameLoop() {

        if (waitingForKey) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(FoodImg,food.x, food.y, grid, grid);
            ctx.drawImage(snakeheadImg, snake[0].x, snake[0].y, grid, grid);
            for (let i = 1; i < snake.length; i++) {
                ctx.drawImage(snakeBodyImg, snake[i].x, snake[i].y, grid, grid);
            }
            requestAnimationFrame(gameLoop);
            return;
        }

        if (!running) return;
        requestAnimationFrame(gameLoop);
        scoreDisplay.textContent = `分數: ${snake.length - 3}`;
        if (++count < 35) return;
        count = 0;
        isInputLocked = false;
if (inputQueue.length > 0) {

 let nextMove = inputQueue.shift(); 


if ((nextMove.dx !== 0 && dx !== -nextMove.dx) || 
 (nextMove.dy !== 0 && dy !== -nextMove.dy)) 
            {
dx = nextMove.dx;
dy = nextMove.dy;
 }
}
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let head = {x: snake[0].x + dx, y: snake[0].y + dy};

        if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
  
            gameEnd();
            
            return;
        }

        for (let part of snake) {
            if (head.x === part.x && head.y === part.y) {
                
                gameEnd();
                return;
            }
        }

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            scoresound.currentTime = 0;
            scoresound.play();
            getRandomFood();
        } else {
            snake.pop();
        }

        // ctx.fillStyle = 'red';
        ctx.drawImage(FoodImg,food.x, food.y, grid, grid);

        ctx.drawImage(snakeheadImg, snake[0].x, snake[0].y, grid, grid);


        for (let i = 1; i < snake.length; i++) {
            ctx.drawImage(snakeBodyImg, snake[i].x, snake[i].y, grid, grid);
        }
    }

    document.addEventListener('keydown', function(e) {
        //if (isInputLocked) return;
        if (!running) return; 
        let lastDx = (inputQueue.length > 0) ? inputQueue[inputQueue.length - 1].dx : dx;
        let lastDy = (inputQueue.length > 0) ? inputQueue[inputQueue.length - 1].dy : dy;

if ((e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') && lastDy === 0) {
            inputQueue.push({ dx: 0, dy: -grid });
 }
 else if ((e.key === 'ArrowDown' || e.key.toLowerCase() === 's') && lastDy === 0) {
 inputQueue.push({ dx: 0, dy: grid });
 }
else if ((e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') && lastDx === 0) {
inputQueue.push({ dx: -grid, dy: 0 });
 }
else if ((e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') && lastDx === 0) {
 inputQueue.push({ dx: grid, dy: 0 });
 }
    
    });

    startBtn.addEventListener('click', () => {
        canvas.style.display = 'block';
        pageBackground.style.opacity = '1';
        startBtn.style.display = 'none';
        imageOverlay.style.opacity = '.8';

        waitingForKey = true;
        requestAnimationFrame(gameLoop);
    scoreDisplay.textContent = "請按方向鍵或 WASD 開始遊戲";

    function startOnKey(e) {
        if (validKeys.includes(e.key.toLowerCase())) {
            waitingForKey = false;
            running = true;
            BGM.play();
            pageBackground.style.animation = 'pulseScale 2s infinite ease-in-out';
            imageOverlay.style.opacity = '0';
            scoreDisplay.textContent = `分數: 0`;
            requestAnimationFrame(gameLoop);
            document.removeEventListener('keydown', startOnKey);
        }
    }


         document.addEventListener('keydown', startOnKey);
    });


    function gameEnd() {
         
        scoresound.pause();
        scoresound.currentTime = 0;
        BGM.pause();
        BGM.currentTime = 0;

            


        gameoverSound.play();
        gameoverSound.currentTime = 0;
        running = false;
        
            alert('遊戲結束！你的分數是: ' + (snake.length - 3)); 
           
            pageBackground.style.animation = 'none';
            pageBackground.style.opacity = '0';
            canvas.style.display = 'none';
            scoreSumitForm.style.display = 'block';
            




}
});



