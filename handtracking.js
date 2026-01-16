let detector, video, sendHandsCallback;

async function setupHandTracking(videoElement, sendHands) {
  video = videoElement;
  sendHandsCallback = sendHands;

  // Get webcam
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: 640, height: 480 }
  });
  video.srcObject = stream;
  await video.play();

  // Load hand pose model
  const model = window.handPoseDetection.SupportedModels.MediaPipeHands;
  const detectorConfig = {
    runtime: "mediapipe",
    solutionPath: "https://cdn.jsdelivr.net/npm/@mediapipe/hands",
    maxHands: 2,
    modelType: "full"
  };

  detector = await window.handPoseDetection.createDetector(model, detectorConfig);
  return true;
}

function startDetection() {
  detectHands();
}

async function detectHands() {
  if (!detector) return;

  const hands = await detector.estimateHands(video);

  const handPositions = hands.map(hand => {
    const palmBase = [0, 5, 9, 13, 17].map(i => hand.keypoints[i]);
    const avgX = palmBase.reduce((s, p) => s + p.x, 0) / palmBase.length;
    const avgY = palmBase.reduce((s, p) => s + p.y, 0) / palmBase.length;
    return { x: 640 - avgX, y: avgY };
  });

  if (sendHandsCallback) sendHandsCallback(handPositions);

  requestAnimationFrame(detectHands);
}

window.handTracking = { setupHandTracking, startDetection };
