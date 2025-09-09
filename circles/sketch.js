let x = 200
let y = 200
let xSpeed = 3
let ySpeed = 2
let r = 25
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  fill(0, 255,0)
  ellipse(x,y,r*2, r*2)
  x= x+ xSpeed
  y = y + ySpeed
  if (x+r > width || x-r<0){
    xSpeed = xSpeed * -1
  }
  if (y+r > height || y-r<0){
    ySpeed *= -1
  }
}