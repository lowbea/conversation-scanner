let ml;
let img;
let img1;
let img2;

let button;
let startButton;
let testStarted = false;

let countdownTime = 30; 
let startTime = 0;
let timeLeft = 0;
let timerRunning = false;
let timerEnded = false;

let currentLabel = "Waiting...";
let whichclass = "";
let stopCounting = false;
let classCounts = {
  class_1: 0,
  class_2: 0,
  class_3: 0,
  class_4: 0,
  class_5: 0
};

async function setup() {
  createCanvas(1000, 800);
img = await loadImage('/assets/sat.jpg'); 
img1 = await loadImage('/assets/no.jpg'); 
img2 = await loadImage('/assets/YES.jpg'); 

 console.log("MLBridge type:", typeof MLBridge);
    ml = new MLBridge();

button = createButton('Reset');
button.position(940, 625);
button.hide();

startButton = createButton('Start');
startButton.position(940, 625);

startButton.mousePressed(() => {
  testStarted = true;
  stopCounting = false;
  timerEnded = false;

  startTime = millis();  
  timerRunning = true;

  startButton.hide();
});

button.mousePressed(() => {
  for (let key in classCounts) {
    classCounts[key] = 0;
  }

  stopCounting = false;
  testStarted = false;
  timerRunning = false;
  timerEnded = false;

  startButton.show();
  button.hide();
});

  ml.onPrediction((data) => {
  if (data.label && !stopCounting && testStarted) {
    
  whichclass = data.label;
  currentLabel = data.label + " (" + int(data.confidence * 100) + "%)"; 

classCounts[whichclass]++;  
   }
  });
}

function draw() {
  background(255,255,255);
  image(img,100,100,800,600)

if (classCounts.class_2 >= 10 ) {
  push();
   noFill();
  stroke(255, 247, 0);
  square(150, 150, 300);
  pop();
}
if (classCounts.class_3 >= 10 ) {
  push();
   noFill();
  stroke(255, 247, 0);
  square(575, 150, 300);
  pop();
}

if (classCounts.class_2 >= 20) {
  push();
   noFill();
  stroke(255, 157, 0);
  square(200, 200, 200);
  pop();
}
if (classCounts.class_3 >= 20) {
  push();
   noFill();
  stroke(255, 157, 0);
  square(625, 200, 200);
  pop();
}

if (classCounts.class_2 >= 30) {
  push();
   noFill();
  stroke(255, 0, 0);
  square(250, 250, 100);
  pop();
}
if (classCounts.class_3 >= 30) {
  push();
   noFill();
  stroke(255, 0, 0);
  square(675, 250, 100);
  pop();
}


if ((classCounts.class_2 >= 35 || classCounts.class_3 >= 35) && !timerEnded) { //if the timer dosent finish before 35
  stopCounting = true;
  timerRunning = false;

  image(img1, 100, 100, 800, 600);
  button.show();
}
if (timerEnded) { //if the timer finishes
  image(img2, 100, 100, 800, 600);
  button.show();
}

if (timerRunning && !stopCounting) { 
  let elapsed = (millis() - startTime) / 1000;
  timeLeft = countdownTime - elapsed;

  if (timeLeft <= 0) {
    timeLeft = 0;
    timerRunning = false;
    stopCounting = true;
    timerEnded = true;   // mark that timer caused the stop
  }
}

  fill(0);
  textSize(24);
//text("Time: " + releaseTime, 10, 30);
text("A: Incorrect: " + classCounts.class_2, 10, 60);
text("B: Incorrect: " + classCounts.class_3, 10, 90);
text("A: Correct: " + classCounts.class_4, 10, 120);
text("B: Correct: " + classCounts.class_5, 10, 150);

text("Time Left: " + nf(timeLeft, 1, 1), 10, 30);


}
