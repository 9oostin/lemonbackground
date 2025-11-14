class Module {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.size = width * 0.02;
    this.touched = false;
  }

  update() {
    let d = dist(mouseX, mouseY, this.pos.x, this.pos.y);

    if (d < 300 && mouseIsPressed) {
      this.touched = true;
    }

    if (d < 100 && mouseIsPressed) {
      let mouse = createVector(mouseX, mouseY);
      let gravity = mouse.copy();
      let ratio = map(d, 100, 0, 1, 0);
      if (ratio > 1) ratio = 1;

      gravity.sub(this.pos);
      gravity.setMag(ratio);

      this.vel.add(gravity);
      this.vel.mult(0.99);
      this.pos.add(this.vel);
    }
  }

  display() {
    ellipse(this.pos.x, this.pos.y, this.size, this.size);
  }
}

let modules = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

 
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  textSize(height * 0.8);
  fill("white");
  text("************", width / 2, height / 1);
  text("************", width / 1.5, height / 0.8);


  let step = width * 0.02;
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      let c = get(x, y);
      let b = brightness(c);

      if (b === 100) {
        modules.push(new Module(x, y));
      }
    }
  }
}

function draw() {
  background("#FBFAD0");
  for (let m of modules) {
    m.update();
    m.display();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}