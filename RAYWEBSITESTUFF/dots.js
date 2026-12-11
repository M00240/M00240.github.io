// big dot letters for the home page, p5 version
// # = dot, . = empty. each letter is 6 wide, 7 tall (last 2 rows for the y tail)
let word = "ray";
let letters = {
  r: ["######",
      "##....",
      "##....",
      "##....",
      "##....",
      "......",
      "......"],
  a: ["######",
      "....##",
      "######",
      "##..##",
      "######",
      "......",
      "......"],
  y: ["##..##",
      "##..##",
      "##..##",
      "##..##",
      "######",
      "....##",
      "######"],
};

let rows = []; // the whole word as rows of # and .
let step; // space from one dot to the next

function setup() {
  // glue letters together w one empty column between
  for (let r = 0; r < 7; r++) {
    let row = "";
    for (let i = 0; i < word.length; i++) {
      if (i > 0) row += ".";
      row += letters[word[i]][r];
    }
    rows.push(row);
  }

  step = getStep();
  // put canvas in the dots div
  createCanvas(rows[0].length * step, rows.length * step).parent('dots');
  noStroke();
}

function draw() {
  clear(); // see-through so the pink shows behind

  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      if (rows[r][c] !== "#") continue;

      let x = c * step + step / 2;
      let y = r * step + step / 2;

      // dots near the mouse get bigger n whiter
      let d = dist(mouseX, mouseY, x, y);
      let near = constrain(map(d, 0, step * 3, 1, 0), 0, 1);
      // no glow if mouse isnt on the letters (it starts at 0,0)
      let mouseOn = mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height;
      if (!mouseOn) near = 0;

      fill(lerpColor(color(212), color(255), near));
      circle(x, y, (step - 4) * (1 + near * 0.3));
    }
  }
}

// dot size shrinks on small screens
function getStep() {
  return min(34, (windowWidth - 48) / 20);
}

function windowResized() {
  step = getStep();
  resizeCanvas(rows[0].length * step, rows.length * step);
}
