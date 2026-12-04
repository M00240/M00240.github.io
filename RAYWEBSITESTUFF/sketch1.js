let lastTime = 0;
let delayAmount = 2000;
function setup() {
	// put canvas in the sketch1 div
	createCanvas(1000, 500).parent('sketch1');
	frameRate(12);


}

function draw() {
		background(10,20,120);
for (let x = 0; x < width; x += 50) {
  push();
	blendMode(SCREEN)

  translate(x, 500);
  rotate(45);

  rectMode(CENTER);
	noStroke()
	fill(20,random(100,120),random(10))
  rect(0, 0, random(500), random(200));

  pop();


for (let x = 0; x < width; x += 100) {
  push();
  translate(x, 100);

  noStroke();
  fill(random(200,255));
  circle(0, random(-80,80), random(200));

  pop();
}

for (let x = 0; x < width; x += 5) {
  push();
  translate(x, 300);
	blendMode(ADD)
  noStroke();
  fill(220,220,random(5));
  circle(random(-20,20), random(-80,100), random(2));

  pop();
}
}



}
