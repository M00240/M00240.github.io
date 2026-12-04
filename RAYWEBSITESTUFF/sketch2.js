let stateOfCat = true;
let catColor;

let lastMouseMoveTime = 0;
let previousMouseX;
let previousMouseY;

let idleX = 200;
let idleY = 200;
let velocityX = 3;
let velocityY = 2.5;
let isIdle = false;

let idleDelay = 3000;

let dotSize = 50;
let spacing = 100;

let catRotation = 0;
let isRotating = false;
let rotationSpeed = 2;

function setup() {
  let canvas = createCanvas(400, 400);
  // put canvas in the sketch2 div
  canvas.parent('sketch2');
  canvas.mouseOut(changeState);

  catColor = color(0, 100, 255);
  lastMouseMoveTime = millis();

  previousMouseX = mouseX;
  previousMouseY = mouseY;
}

function draw() {
  background(catColor, 60);
  drawPolkaDots();

  textSize(45);
  textAlign(LEFT, BASELINE);
  fill(255);
  stroke(catColor);
  strokeWeight(5);

  let cat;

  if (stateOfCat) {
    cat = "≽^•⩊•^≼";
  } else {
    cat = "ฅ^>⩊<^ ฅ";
  }

  if (mouseX !== previousMouseX || mouseY !== previousMouseY) {
    lastMouseMoveTime = millis();
    isIdle = false;

    previousMouseX = mouseX;
    previousMouseY = mouseY;
  }

  if (millis() - lastMouseMoveTime >= idleDelay) {
    if (!isIdle) {
      idleX = mouseX - 80;
      idleY = mouseY;
      isIdle = true;
    }

    moveIdleCat(cat);
    drawCat(cat, idleX, idleY);
  } else {
    drawCat(cat, mouseX - 80, mouseY);
  }
}

function drawCat(cat, x, y) {
  if (isRotating) {
    catRotation += rotationSpeed;

    if (catRotation >= TWO_PI) {
      catRotation = 0;
      isRotating = false;
    }
  }

  push();

  let catWidth = textWidth(cat);
  let catHeight = textAscent();

  translate(x + catWidth / 2, y - catHeight / 2);
  rotate(catRotation);
  text(cat, -catWidth / 2, catHeight / 2);

  pop();
}

function moveIdleCat(cat) {
  idleX += velocityX;
  idleY += velocityY;

  let catWidth = textWidth(cat);
  let topOffset = textAscent();
  let bottomOffset = textDescent();

  if (idleX <= 0) {
    idleX = 0;
    velocityX = abs(velocityX);
    changeState();
  } else if (idleX + catWidth >= width) {
    idleX = width - catWidth;
    velocityX = -abs(velocityX);
    changeState();
  }

  if (idleY - topOffset <= 0) {
    idleY = topOffset;
    velocityY = abs(velocityY);
    changeState();
  } else if (idleY + bottomOffset >= height) {
    idleY = height - bottomOffset;
    velocityY = -abs(velocityY);
    changeState();
  }
}

function drawPolkaDots() {
  push();

  let offsetX = mouseX % spacing;
  let offsetY = mouseY % spacing;

  translate(width / 2, height / 2);
  rotate(PI / 4);

  noStroke();
  fill(255);

  let gridSize = dist(0, 0, width, height);

  for (let x = -gridSize + offsetX; x < gridSize; x += spacing) {
    for (let y = -gridSize + offsetY; y < gridSize; y += spacing) {
      circle(x, y, dotSize);
    }
  }

  pop();
}

function changeState() {
  stateOfCat = !stateOfCat;
  dotSize = random(10, 60);
  spacing = random(50, 200);

  catColor = color(
    random(0, 200),
    random(60, 200),
    random(10, 255)
  );
}

function mousePressed() {
  isRotating = true;
  catRotation = 0;
}
