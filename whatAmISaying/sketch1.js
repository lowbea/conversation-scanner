// let mic, delay, filter;

// function setup() {
//   let cnv = createCanvas(100, 100);
//   cnv.mousePressed(startMic);
//   background(220);
  
//   mic = new p5.AudioIn();
//   delay = new p5.Delay(0.74, 0.1);
//   filter = new p5.Biquad(600, "bandpass");
  
//   mic.disconnect();
//   mic.connect(delay);
//   delay.disconnect();
//   delay.connect(filter);
  
//   textAlign(CENTER);
//   textWrap(WORD);
//   textSize(10);
//   text('click to open mic, watch out for feedback', 0, 20, 100);
//   describe('a sketch that accesses the user\'s microphone and connects it to a delay line.')
// }

// function startMic() {
//   mic.start();
// }

// function draw() {
//   d = map(mouseX, 0, width, 0.0, 0.5);
//   delay.delayTime(d);
// }







// let img;
// let capture;
// let buffer = [];
// let replaying = false;
// let replayIndex = 0;

// const FPS = 10;
// const BUFFER_SECONDS = 30;
// const MAX_FRAMES = FPS * BUFFER_SECONDS;

// async function setup() {
//   createCanvas(800, 600);
// capture = createCapture(VIDEO);
// capture.hide();
// img = await loadImage('/assets/image.png'); //on phones no conversation


//   frameRate(FPS);

//   const replayButton = createButton('Replay last 30 seconds');
//   replayButton.mousePressed(() => {
//     if (buffer.length > 0) {
//       replaying = true;
//       replayIndex = 0;
//     }
//   });


// }


// function draw() {
//   background(220);
//   //image(capture, 0, 0, 800, 600);

//   if (!replaying) {
//     // Live feed
//     image(capture, 0, 0, width, height);

//     // Store current frame
//     buffer.push(capture.get());

//     // Trim buffer to last 30 seconds
//     if (buffer.length > MAX_FRAMES) {
//       buffer.shift();
//     }

//   } else {
//     // Replay
//     image(buffer[replayIndex], 0, 0, width, height);
//     replayIndex++;

//     // End replay → return to live
//     if (replayIndex >= buffer.length) {
//       replaying = false;
//     }
//   }





// }







// let img;
// let capture;
// let frameBuffer = []; //array that stores past frames (recoding)

// //maths
// let fps = 30; // 30 frames per second (so there isnt too much information recorded)
// let bufferSeconds = 10; //how long the replay/ frameBuffer is
// let maxFrames = fps * bufferSeconds; //total frames all together (30 frames per second x 10 seconds = 300)

// let replaying = false;
// let replayIndex = 0;
// let currentLabel = "Waiting...";
// let whichclass = "";
// let ml;

// async function setup() {
//   createCanvas(800, 600);

// capture = createCapture(VIDEO);
// capture.hide();

//     console.log("MLBridge type:", typeof MLBridge);

//     // Auto-connects to localhost:3100
//     ml = new MLBridge();

//     ml.onPrediction((data) => {
//   if (data.label) {
//   whichclass = data.label; // ← THIS IS THE KEY LINE
//   //console.log("whichclass:", typeof whichclass)
//     currentLabel = data.label + " (" + int(data.confidence * 100) + "%)"; 
//   }
// });
  
// frameRate(fps); //"speed" of replay is 30 frams per second 
//   //replayButton = createButton("Replay last 10 seconds");
//   //replayButton.mousePressed(Replay);

// img = await loadImage('/assets/image.png'); //on phones no conversation

// }


// function draw() {
//   background(220);
//   image(capture, 0, 0, 800, 600);

//    if (whichclass == "class_2"){
//  if (replaying) { //if replaying has been activated.....(ignoring webcam feed)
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

//   } else { //if class_2 is seen
//     image(capture, 0, 0, width, height); //just pay the webcame feed

//     // start recording frames
//     let currentFrame = createImage(capture.width, capture.height); //makes a blank canvas
//     currentFrame.copy(capture, 0, 0, capture.width, capture.height, 0, 0, capture.width, capture.height); //draws on the blank canvas with the webcame frames
//     frameBuffer.push(currentFrame); //added frames into array
   
//     // Keep buffer within maxFrames
//     if (frameBuffer.length > maxFrames) {
//       frameBuffer.shift();
//     }
//   }
   
// }



// A2Z F18
// Daniel Shiffman
// http://shiffman.net/a2z
// https://github.com/shiffman/A2Z-F18

// Speech Object
let speech;

function setup() {
  noCanvas();
  // Create a Speech Recognition object with callback
  speechRec = new p5.SpeechRec('en-US', gotSpeech);
  // "Continuous recognition" (as opposed to one time only)
  let continuous = true;
  // If you want to try partial recognition (faster, less accurate)
  let interimResults = false;
  // This must come after setting the properties
  speechRec.start(continuous, interimResults);

  // DOM element to display results
  let output = select('#speech');

  // Speech recognized event
  function gotSpeech() {
    // Something is there
    // Get it as a string, you can also get JSON with more info
    console.log(speechRec);
    if (speechRec.resultValue) {
      let said = speechRec.resultString;
      // Show user
      output.html(said);
    }
  }
}
