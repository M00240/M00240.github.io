//font comes from billamount-font.css now so it works offline too
function setup() {
	// put canvas in the sketch3 div
	createCanvas(400, 400).parent('sketch3');
}
//draw clock
function draw() {
	//display
	background(250,255,255);
	//my font
	textFont("BillaMount");
	textSize(42);
	textAlign(CENTER, CENTER);
	fill(129, 216, 208);
	//get hour
	let h = hour() % 12;
	//if 00:00
	if (h === 0) {
	h = 12;
	}
	//get minutes and no display minutes placeholder
	let m = minute();
	let mins = "xx";
	///change time to actual  if it is 59 min
	if (m === 59) {
		mins = nf(m, 2);
	}
	// add a shake gets stronger as the hour ends to visualize it better
	let shake = map(m, 0, 59, 0, 3);
	let dx = random(-shake, shake);
	let dy = random(-shake, shake);
	//display texts
	text("Time is " + h + ":" + mins, width / 2 + dx, height / 2 + dy);
	textFont("Palatino");
	textSize(12)
	text("Only show the minutes when the hour is about to end.",width/2,370)
}
