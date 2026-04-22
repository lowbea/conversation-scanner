let img; 
let whichclass = "";
let currentLabel = "";

async function setup () {
   
    createCanvas(800, 600);
    img = await loadImage('/assets/cross.jpg');

    console.log("MLBridge type:", typeof MLBridge);

    ml = new MLBridge();
  ml.onPrediction((data) => {
  if (data.label) {
  whichclass = data.label;
  currentLabel = data.label + " (" + int(data.confidence * 100) + "%)"; 
  }
});

}

function draw() {
  background(220);

  if (mouseIsPressed)
    {image(img, 0, 0, width, height); }
 
if (whichclass === "class_1") {
      fill(0);
  textSize(24);
  textAlign(LEFT, TOP);
  text("bad", 10, 10);

  }
}









// let img;
// let capture;
// let frameBuffer = []; //array that stores past frames (recoding)

// //maths
// let fps = 15; // 15 frames per second (so there isnt too much information recorded)
// let bufferSeconds = 5; //how long the replay/ frameBuffer is
// let maxFrames = fps * bufferSeconds; //total frames all together (15 frames per second x 5 seconds = 75)

// let replaying = false;
// let replayTriggered = false;
// let replayIndex = 0;
// let currentLabel = "Waiting...";
// let whichclass = "";
// let ml;

// async function setup() {
//   createCanvas(800, 600);

// capture = createCapture(VIDEO);
// capture.hide();

// //     console.log("MLBridge type:", typeof MLBridge);

// //     ml = new MLBridge();
// //   ml.onPrediction((data) => {
// //   if (data.label) {
// //   whichclass = data.label;
// //   currentLabel = data.label + " (" + int(data.confidence * 100) + "%)"; 
// //   }
// // });
  
// frameRate(fps); //"speed" of replay is 30 frams per second 

// img = await loadImage('/assets/image.png'); //on phones no conversation

// }


// function draw() {
//   background(220);
//   //image(capture, 0, 0, 800, 600);
 
// // replaying = (whichclass === "class_2");
// replaying = (mouseIsPressed);
  
// if (replaying) { //if replaying has been activated.....(ignoring webcam feed)
//  if (frameBuffer.length > 0) //if the array that stores frames as at least one frame stored...
//         {  image(frameBuffer[replayIndex], 0, 0, width, height); //display what is in the frame array (the video)
//       replayIndex++; //go through all the frames in the array
    
//       // Stop replay when the end of array is reached 
//       if (replayIndex >= frameBuffer.length) { //when the last frame in the array is reached...
//         replaying = false; //stop playing the video (false)
//         replayIndex = 0; //re set
//       }
//     }
// }
//  else { //if class_2 is not seen
//     image(capture, 0, 0, width, height); //just pay the webcame feed

//     // start recording frames
//     let currentFrame = createImage(capture.width, capture.height); //makes a blank canvas
//     currentFrame.copy(capture, 0, 0, capture.width, capture.height, 0, 0, capture.width, capture.height); //draws on the blank canvas with the webcame frames
//     frameBuffer.push(currentFrame); //added frames into array
   
//     // Keep buffer within maxFrames
//     if (frameBuffer.length > maxFrames) frameBuffer.shift();
    
//   }
    
//   fill(0);
//   textSize(24);
//   textAlign(LEFT, TOP);
//   text(currentLabel, 10, 10);

// }







// button = createButton('reset');
// button.position(940, 625);
// button.hide();

// button.mousePressed(() => {
//   for (let key in classCounts) {
//     classCounts[key] = 0;
//   }
//   stopCounting = false;
//   testStarted = false;
//     startButton.show();
//     button.hide();
// });

// startButton = createButton('Start');
// startButton.position(940, 625);

// button.mousePressed(() => {
//   for (let key in classCounts) {
//     classCounts[key] = 0;
//   }
//   stopCounting = false;
//   testStarted = false;
//     startButton.show();
//     button.hide();
// });




// if (classCounts.class_2 >= 35 || classCounts.class_3 >= 35) {
//   stopCounting = true;   // stop counting
//   image(img1, 100, 100, 800, 600);
//   button.show();
// } else {
//   button.hide();
// }