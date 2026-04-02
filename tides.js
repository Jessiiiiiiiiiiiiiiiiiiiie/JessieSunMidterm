let numCols = 30, numRows = 30;
let w, h;

function setup() {
  createCanvas(windowWidth, windowHeight);
  w = width / numCols;
  h = height / numRows;
}

function draw() {
  background(0); 

  for (let x = 0; x < numCols; x++) {
    for (let y = 0; y < numRows; y++) {
      
      let wave = sin(frameCount * 0.05 + (x + y) * 0.2);
      
      let r = map(wave, -1, 1, 0, 255);
      let g = map(x, 0, numCols, 100, 255);
      let b = map(y, 0, numRows, 255, 100);

      fill(r, g, b);
    
             rect(w * x, h * y, w, h); 
    }
  }
}
