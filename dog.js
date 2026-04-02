let img; 

function preload(){
  img = loadImage('IMG_6563-removebg-preview.png');
  

}

function setup() {
  createCanvas(windowWidth, windowHeight);
   imageMode(CENTER);
   background(245, 188, 221)
}

function draw() {
  
  image(img, mouseX, mouseY, 200, 200);
  
}

 