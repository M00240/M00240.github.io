// exquisite corpse - ray head/nismah body/ ann boots
let order = [0, 1, 2];

function setup() {
  // put canvas in the sketch4 div
  createCanvas(400, 600).parent('sketch4');
}

function draw() {
  background(246, 240, 228);

  // i misread the canvas to a 600 x 900, so i shrink them to fit 400 x 600
  scale(400 / 600);

  stroke(60, 40, 40);
  strokeWeight(4);

  //draw the three sections
  for (let i = 0; i < 3; i++) {
    let y = i * 300;
    if (order[i] === 0) {
      drawHead(300, y);
    } else if (order[i] === 1) {
      drawTorso(300, y);
    } else {
      drawFeet(300, y);
    }
  }

  // fold lines
  strokeWeight(2);
  line(0, 300, 600, 300);
  line(0, 600, 600, 600);
}

//head

function drawHead(x, y) {
  // neck
  fill(230, 205, 189);
  rect(x - 30, y + 230, 60, 70);

  // ears
  drawEar(x - 110, y + 90, 110, 130);
  drawEar(x + 105, y + 100, 70, 90);

  // head
  fill(230, 205, 189);
  ellipse(x, y + 160, 260, 200);

  // eyes
  drawEye(x - 50, y + 145, 18);
  drawEye(x + 50, y + 145, 18);

  // nose
  fill(200, 90, 110);
  ellipse(x, y + 180, 30, 20);

  // mouth
  noFill();
  arc(x, y + 195, 50, 30, 0, PI);
}

function drawEar(x, y, w, h) {
  fill(230, 205, 189);
  ellipse(x, y, w, h);
  fill(242, 167, 167);
  ellipse(x, y, w * 0.6, h * 0.6);
}

function drawEye(x, y, size) {
  fill(60, 40, 40);
  ellipse(x, y, size, size);
}

//torso
function drawTorso(x, y) {
  //arms
  fill(226, 207, 159);
  rect(x - 220, y + 20, 140, 70);
  rect(x + 80, y + 20, 140, 70);

  //jacket
  rect(x - 90, y, 180, 270);

  for (let i = 0; i < 6; i++) {
    triangle(x - 90 + i * 30, y + 270, x - 60 + i * 30, y + 270, x - 75 + i * 30, y + 295);
  }

  //shirt
  fill(232, 53, 95);
  rect(x - 30, y, 60, 270);

  fill(243, 230, 200);
  noStroke();
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 2; col++) {
      if ((row + col) % 2 === 0) {
        rect(x - 30 + col * 30, y + row * 30, 30, 30);
      }
    }
  }
  stroke(60, 40, 40);
}

//feet

function drawFeet(x, y) {
  // legs
  fill(230, 205, 189);
  rect(x - 66, y, 32, 160);
  rect(x + 34, y, 32, 160);

  // shoes
  drawShoe(x - 50, y + 160, -1);
  drawShoe(x + 50, y + 160, 1);
}


function drawShoe(x, y, dir) {
  fill(232, 53, 95);
  rect(x - 30, y, 60, 60);
  ellipse(x + dir * 40, y + 40, 80, 40);

  // sole
  fill(243, 230, 200);
  if (dir === 1) {
    rect(x - 30, y + 60, 100, 14);
  } else {
    rect(x - 70, y + 60, 100, 14);
  }
}

function mousePressed() {
  order = shuffle(order);
}
