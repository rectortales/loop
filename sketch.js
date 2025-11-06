let x, y, d, r, g, b, xDir, yDir, speed;
let angle, angle2, angle3, offsetX, offsetY, aSpeed, numShapes;
let i;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);


  x = random(width);
  y = random(height);
  d = random(30, 100);

  xDir = random([-1, 1]);
  yDir = random([-1, 1]);

  speed = 3;

  r = 142;
  g = 13;
  b = 198;

  angle = 0;
  aSpeed = 5;
  angle2 = 0;
  angle3 = 0;
  numShapes = 5;

  i = 0;
}

function draw() {

  background(255, 30, 255, 10);

  d = sinMap(10, 150);

 
  r = sinMap(20, 255);
  g = sinMap(100, 150);
  b = sinMap(50, 200);

  display(r, g, b);
  keepInCanvas();
  update(speed);

  angle += aSpeed;
  angle2 += 5;
  angle3 += 4;
}

//////////----------MY FUNCTIONS----//////////

function display(cR, cG, cB) {

  for (let i = numShapes; i > 0; i--) {
   
    let offsetX = sin(angle2) * 5;
    let offsetY = sin(angle3) * 6;

    fill(cR, cG, cB);
    stroke(20, 100, 150, 50);
   
    circle(x + offsetX * i, y + offsetY * i, d * (i / numShapes + 0.5));
  }
}

function keepInCanvas() {
  if (x > width || x < 0) {
    xDir *= -1;
  }
  if (y > height || y < 0) {
    yDir *= -1;
  }
}

function update(s) {
  x += xDir * s;
  y += yDir * s;
}

function sinMap(start2, stop2) {
  let myMap;
  myMap = map(sin(angle), -1, 1, start2, stop2);
  return myMap;
}