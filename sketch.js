let video;
let classifier;
let label = "waiting...";
let confidence = 0;

let modelURL = "https://teachablemachine.withgoogle.com/models/DPAoPEqWx/";

function preload() {
  classifier = ml5.imageClassifier(modelURL + "model.json");
}

function setup() {
  createCanvas(640, 520);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  classifyVideo();
}

function classifyVideo() {
  classifier.classify(video, gotResults);
}

function draw() {
  background(0);
  image(video, 0, 0);

  // Label yaz
  fill(255);
  textSize(24);
  textAlign(CENTER);
  text(label + " (" + nf(confidence, 0, 2) + ")", width / 2, height - 10);

  // Emoji seçimi
  let emoji = "🤩";

  if (label === "Minimonk") {
    emoji = "🙉";
  } else if (label === "Simcow") {
    emoji = "🦄";
  } else if (label === "Emotopus") {
    emoji = "🐙";
  }

  textSize(200);
  text(emoji, width / 2, height / 2);
}

function gotResults(error, results) {
  if (error) {
    console.error(error);
    return;
  }

  label = String(results[0].label);
  confidence = results[0].confidence;

  classifyVideo();
}