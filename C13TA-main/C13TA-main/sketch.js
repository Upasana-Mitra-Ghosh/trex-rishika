var trex, trex_running, trex_collided;
var ground, invisibleGround, groundImage;







function preload(){
  trex_running = loadAnimation();
  trex_collided = loadImage();
  
  groundImage = loadImage();
  
 
  
}

function setup() {

  createCanvas(600,200)
  
  //create a trex sprite
  trex = createSprite(50,160,20,50);
  trex.addAnimation("running", trex_running);
  trex.scale = 0.5;
  
  //create a ground sprite
  ground = createSprite(200,180,400,20);
  ground.addImage("ground",groundImage);
  
  
  //creating invisible ground
  invisibleGround = createSprite(200,190,400,10);
  
 
}

function draw() {
  //set background color
  background(220);
  
  
  
  // jump when the space key is pressed
  
  
  trex.velocityY = trex.velocityY + 0.8
  
  if (ground.x < 0){
   }
  
  //stop trex from falling down
  trex.collide(invisibleGround);

  
  drawSprites();
  
}



