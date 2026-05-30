const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let score = 0;
let health = 100;

const player = {
    x: canvas.width/2,
    y: canvas.height-100,
    w: 50,
    h: 50,
    speed: 8
};

const bullets = [];
const enemies = [];
const stars = [];

for(let i=0;i<150;i++){
    stars.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        s:Math.random()*3
    });
}

const keys = {};

document.addEventListener("keydown",e=>{
    keys[e.key]=true;
});

document.addEventListener("keyup",e=>{
    keys[e.key]=false;
});

document.addEventListener("keydown",e=>{
    if(e.code==="Space"){
        bullets.push({
            x:player.x+player.w/2-2,
            y:player.y,
            w:4,
            h:15
        });
    }
});

function spawnEnemy(){
    enemies.push({
        x:Math.random()*(canvas.width-40),
        y:-50,
        w:40,
        h:40,
        speed:2+Math.random()*3
    });
}

setInterval(spawnEnemy,700);

function collision(a,b){
    return(
        a.x < b.x+b.w &&
        a.x+a.w > b.x &&
        a.y < b.y+b.h &&
        a.y+a.h > b.y
    );
}

function update(){

    if(keys["ArrowLeft"] || keys["a"])
        player.x-=player.speed;

    if(keys["ArrowRight"] || keys["d"])
        player.x+=player.speed;

    if(keys["ArrowUp"] || keys["w"])
        player.y-=player.speed;

    if(keys["ArrowDown"] || keys["s"])
        player.y+=player.speed;

    player.x=Math.max(0,Math.min(canvas.width-player.w,player.x));
    player.y=Math.max(0,Math.min(canvas.height-player.h,player.y));

    bullets.forEach((b,i)=>{
        b.y-=10;
        if(b.y<0) bullets.splice(i,1);
    });

    enemies.forEach((e,ei)=>{

        e.y+=e.speed;

        if(e.y>canvas.height){
            enemies.splice(ei,1);
            health-=10;
        }

        bullets.forEach((b,bi)=>{

            if(collision(b,e)){
                bullets.splice(bi,1);
                enemies.splice(ei,1);
                score+=10;
            }

        });

        if(collision(player,e)){
            enemies.splice(ei,1);
            health-=20;
        }

    });

    document.getElementById("score").textContent=score;
    document.getElementById("health").textContent=health;

    if(health<=0){
        alert("Game Over! Pontos: "+score);
        location.reload();
    }
}

function draw(){

    ctx.fillStyle="black";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    stars.forEach(s=>{
        ctx.fillRect(s.x,s.y,s.s,s.s);
        s.y+=1;
        if(s.y>canvas.height){
            s.y=0;
            s.x=Math.random()*canvas.width;
        }
    });

    ctx.fillStyle="cyan";
    ctx.fillRect(player.x,player.y,player.w,player.h);

    ctx.fillStyle="yellow";
    bullets.forEach(b=>{
        ctx.fillRect(b.x,b.y,b.w,b.h);
    });

    ctx.fillStyle="red";
    enemies.forEach(e=>{
        ctx.fillRect(e.x,e.y,e.w,e.h);
    });
}

function loop(){
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();