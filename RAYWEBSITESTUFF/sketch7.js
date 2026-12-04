let scene = 0; // which scene we are in
let message = ""; // feedback text
let dog, cat, player; // characters
let rayImg, catImg, dogImg, pondImg, endImg; // drawings
let toolButtons = []; // 3 tool buttons
let walkButton; // button to walk into the pond
let selectedTool = ""; // which tool is being used
let grabbed = false; // if i grabbed the cat
let outOfPond = false; // if i got out of the pond
let nextScene = 0; // scene we are going to
let pauseUntil = 0; // when the pause ends

// classes

class Character {
	constructor(x, y, w, h, name, img) {
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.name = name;
		this.img = img;
	}

	show() {
		image(this.img, this.x, this.y, this.w, this.h); // draw the character
	}
}

class Button {
	constructor(x, y, w, h, label, feedback) {
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.label = label;
		this.feedback = feedback;
		this.tried = false; // if player already tried this
	}

	isOver() {
		// check if mouse is inside the button
		return mouseX > this.x && mouseX < this.x + this.w &&
			mouseY > this.y && mouseY < this.y + this.h;
	}

	show() {
		// diff color for each button state
		if (this.tried) fill(100);
		else if (this.isOver()) fill(220);
		else fill(180);

		rect(this.x, this.y, this.w, this.h);

		fill(0);
		textSize(16);
		textAlign(CENTER, CENTER);
		text(this.label, this.x + this.w / 2, this.y + this.h / 2);
	}
}

async function setup() {
	// put canvas in the sketch7 div
	createCanvas(600, 400).parent('sketch7');

	// p5 2 has no preload so await them here
	// drawings come from sketch7-images.js so it works offline
	rayImg = await loadImage(sketch7Images.ray); // was: "ray.png"
	catImg = await loadImage(sketch7Images.cat); // was: "cat.png"
	dogImg = await loadImage(sketch7Images.dog); // was: "dog.png"
	pondImg = await loadImage(sketch7Images.pond); // was: "pond.png"
	endImg = await loadImage(sketch7Images.end); // was: "end.png"

	textFont("Courier");

	// create the characters
	dog = new Character(20, 120, 60, 60, "A GOLDEN RETRIVER", dogImg);
	cat = new Character(100, 140, 40, 40, "STRAY CAT", catImg);
	player = new Character(40, 130, 50, 50, "Ray", rayImg);

	// 3 tools that player needs to try 
	toolButtons.push(new Button(40, 340, 120, 40, "Hand",
		"My arm is too short. I almost fall in. The cat watches."));

	toolButtons.push(new Button(180, 340, 120, 40, "Twig",
		"There is no grip for the cat. He slides right off the twig."));

	toolButtons.push(new Button(320, 340, 120, 40, "Net",
		"The net has holes. I scoop up water. Mostly water."));

	// final choice after all tools failed
	walkButton = new Button(460, 340, 120, 40, "Walk in!", "");
}

function draw() {
	if (!endImg || !player) return; // wait for setup to finish
	background(200);
	drawPond();
	// scene change logic here
	// wait a little before changing scene
	if (pauseUntil > 0) {
		if (millis() < pauseUntil) return;

		scene = nextScene; // go to next scene
		pauseUntil = 0;
	}

	// show different scene based on scene number
	if (scene === 0) drawScene0();
	else if (scene === 1) drawScene1();
	else if (scene === 2) drawScene2();
	else drawScene3();
}

function drawPond() {
	image(pondImg, 0, 0, width, height); // pond drawing is full canvas size
}

// scene 0 

function drawScene0() {

	// dog chases the cat and cat runs toward pond
	if (cat.x < 250) {
		cat.x += 2;
		dog.x += 2.2;
	} else if (cat.y < 250) {
		cat.y += 4; // cat falls into water
	}

	// dog stops at the pond
	if (dog.x > 150) {
		dog.x = 150;
	}

	dog.show();
	cat.show();

	fill(0);
	textAlign(CENTER, CENTER);
	textSize(18);

	// show next instruction after cat falls in
	if (cat.y >= 250) {
		text("Cats can swim... right?", width / 2, 30);
		textSize(14);
		text("(click to continue)", width / 2, 55);
	} else {
		text("A dog is chasing a cat toward a pond!", width / 2, 30);
	}
}

// scene 1

function drawScene1() {
	// cat moves up and down in water
	cat.y = 250 + sin(frameCount * 0.3) * 6; //https://p5js.org/reference/p5/sin/

	// set player position
	player.x = 40;
	player.y = 130;

	player.show();
	cat.show();

	// draw the tool the player picked
	fill(120);

	if (selectedTool === "Twig") rect(70, 150, 150, 6);

	if (selectedTool === "Net") {
		rect(70, 150, 140, 6);
	}

	if (selectedTool === "Hand") rect(70, 150, 60, 12);

	// show all tools, player can pick any of them
	for (let b of toolButtons) {
		b.show();
	}

	// let player walk in after all tools failed
	if (allTried()) walkButton.show();

	fill(0);
	textAlign(CENTER, CENTER);
	textSize(16);
	text("The cat is drowning! Pick a tool!", width / 2, 30);

	textSize(14);
	text(message, width / 2, 80);
}

// scene 2

function drawScene2() {
	// player walks toward the cat
	if (!grabbed) {
		player.x += 2;
		player.y = 190;

		// still moving in water
		cat.y = 250 + sin(frameCount * 0.3) * 6;

		// check if player reaches the cat
		if (player.x >= cat.x - 30) grabbed = true;

	} else if (!outOfPond) {
		// player carries the cat out
		player.y -= 1.5;
		player.x += sin(frameCount * 0.3) * 0.8;

		// check if player is out of the pond
		if (player.y <= 130) outOfPond = true;
	}

	// make cat follow player after being grabbed
	if (grabbed) {
		cat.x = player.x + 30;
		cat.y = player.y + 20;
	}

	player.show();
	cat.show();

	fill(0);
	textAlign(CENTER, CENTER);
	textSize(16);

	// change text based on rescue progress
	if (!grabbed) {
		text("I walk into the dirty pond...", width / 2, 30);
	} else if (!outOfPond) {
		text("Got him! Carrying him out of the pond...", width / 2, 30);
	} else {
		text("Safe! (click to continue)", width / 2, 30);
	}
}

// scene 3

function drawScene3() {
	// ending drawing
	image(endImg, 0, 0, width, height);

	// caption
	fill(0);
	noStroke();
	textAlign(CENTER, CENTER);
	textSize(14);
	text("I ran home to get milk and a towel for him.", width / 2, 30);
	
}

// functions

function allTried() {
	// check if every tool has been used
	for (let b of toolButtons) {
		if (!b.tried) return false;
	}
	return true;
}

function changeScene(newScene) {
	// switch scene after 800ms
	nextScene = newScene;
	pauseUntil = millis() + 800;
}

function mousePressed() {
	// no clicking during scene transition
	if (pauseUntil > 0) return;

	// click to continue after cat falls in
	if (scene === 0 && cat.y >= 250) {
		changeScene(1);

	} else if (scene === 1) {
		// check if player clicked any tool
		for (let b of toolButtons) { // go through all 3 tool buttons
			if (b.isOver()) { // mouse is on this button
				b.tried = true; // mark tried, button goes dark
				message = b.feedback; // show what happened with this tool
				selectedTool = b.label; // remember which tool to draw
			}
		}

		// walk into pond after trying everything
		if (allTried() && walkButton.isOver()) { // all tools failed and clicked walk
			player.x = 150; // move player to the edge of the pond
			changeScene(2); // rescue scene after a lil pause
		}

		// continue to ending after rescue
	} else if (scene === 2 && outOfPond) {
		changeScene(3);
	}
}