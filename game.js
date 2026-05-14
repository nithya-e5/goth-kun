const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.appendChild(canvas);
canvas.width = 800;
canvas.height = 600;

document.body.style.margin = "0";
document.body.style.overflow = "hidden";

const player = {
    x: 100,
    y: 500,
    width: 40,
    height: 60,
    velocityX: 0,
    velocityY: 0,
    onGround: false,
    health: 3,
    speed: 4
};

const gravity = 0.4;
const jumpPower = -10;
const platforms = [
    { x: 50, y: 550, width: 200, height: 20 },
    { x: 300, y: 450, width: 200, height: 20 },
    { x: 550, y: 350, width: 200, height: 20 }
];

const keys = {};

document.addEventListener('keydown', (event) => {
    keys[event.code] = true;
});

document.addEventListener('keyup', (event) => {
    keys[event.code] = false;
});

function update() {
    player.velocityY += gravity;
    player.x += player.velocityX;
    player.y += player.velocityY;

    if (keys['ArrowLeft']) {
        player.velocityX = -player.speed;
    } else if (keys['ArrowRight']) {
        player.velocityX = player.speed;
    } else {
        player.velocityX = 0;
    }

    player.onGround = false;
    for (let platform of platforms) {
        if (
            player.y + player.height >= platform.y &&
            player.y + player.height - player.velocityY < platform.y &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width
        ) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.onGround = true;
        }
    }

    if (keys['Space'] && player.onGround) {
        player.velocityY = jumpPower;
    }

    if (player.y > canvas.height) {
        player.health -= 1;
        player.y = 500;
        player.velocityY = 0;
    }
}

const background = new Image();
background.src = 'bg1.png'; // Background image (make sure it's named correctly)

const playerSprite = new Image();
playerSprite.src = 'char1witchstage.png'; // Character sprite (make sure it's named correctly)

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'gray';
    for (let platform of platforms) {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    }

    ctx.drawImage(playerSprite, player.x, player.y, player.width, player.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();