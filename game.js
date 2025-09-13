const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
    x: 50,
    y: 50,
    width: 50,
    height: 50,
    color: 'blue',
    speed: 5
};

const items = [
    { x: 200, y: 200, text: 'А', collected: false },
    { x: 300, y: 300, text: 'Б', collected: false },
    { x: 400, y: 400, text: 'В', collected: false }
];

document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowUp':
            player.y -= player.speed;
            break;
        case 'ArrowDown':
            player.y += player.speed;
            break;
        case 'ArrowLeft':
            player.x -= player.speed;
            break;
        case 'ArrowRight':
            player.x += player.speed;
            break;
    }
});

function checkCollisions() {
    items.forEach(item => {
        if (!item.collected &&
            player.x < item.x + 20 &&
            player.x + player.width > item.x &&
            player.y < item.y + 20 &&
            player.y + player.height > item.y) {
            item.collected = true;
        }
    });
}

function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawItems() {
    ctx.font = '20px Arial';
    ctx.fillStyle = 'red';
    items.forEach(item => {
        if (!item.collected) {
            ctx.fillText(item.text, item.x, item.y);
        }
    });
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawItems();
    checkCollisions();
    requestAnimationFrame(gameLoop);
}

gameLoop();
