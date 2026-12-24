/* 星芽島日記：p5.js 花瓣與星光動畫 */

console.log("🌸 sketch.js 已成功載入！");

let petals = [];
let sparkles = [];

const PETAL_COUNT = 35;
const SPARKLE_COUNT = 45;

function setup() {
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("sketch-layer");
  clear();

  for (let i = 0; i < PETAL_COUNT; i++) {
    petals.push(new Petal());
  }

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    sparkles.push(new Sparkle());
  }

  noStroke();
}

function draw() {
  clear();

  for (const sparkle of sparkles) {
    sparkle.update();
    sparkle.display();
  }

  for (const petal of petals) {
    petal.update();
    petal.display();
  }
}

class Petal {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = random(width);
    this.y = initial ? random(height) : -30;
    this.size = random(7, 15);
    this.speed = random(0.5, 1.5);
    this.swing = random(0.01, 0.035);
    this.angle = random(TWO_PI);
    this.rotationSpeed = random(-0.025, 0.025);
    this.alpha = random(130, 220);
  }

  update() {
    this.y += this.speed;
    this.x += sin(this.angle) * 0.7;
    this.angle += this.swing;
    this.rotationSpeed *= 0.999;

    if (this.y > height + 30) {
      this.reset();
    }

    if (this.x < -30) this.x = width + 20;
    if (this.x > width + 30) this.x = -20;
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);

    fill(255, 170, 195, this.alpha);
    ellipse(0, 0, this.size, this.size * 0.65);

    fill(255, 220, 230, this.alpha * 0.7);
    ellipse(
      -this.size * 0.15,
      -this.size * 0.1,
      this.size * 0.3,
      this.size * 0.2
    );

    pop();
  }
}

class Sparkle {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(2, 5);
    this.alpha = random(60, 180);
    this.speed = random(0.2, 0.7);
    this.phase = random(TWO_PI);
  }

  update() {
    this.y -= this.speed;
    this.phase += 0.04;

    if (this.y < -10) {
      this.y = height + 10;
      this.x = random(width);
    }
  }

  display() {
    const glow = this.alpha * (0.5 + 0.5 * sin(this.phase));

    push();
    noStroke();
    fill(255, 245, 190, glow);
    circle(this.x, this.y, this.size);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}