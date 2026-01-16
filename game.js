window.gameState = { hands: [] };

async function startGame() {
  console.log("Starting game...");

  const webcam = document.getElementById("webcam");
  const handCountElement = document.getElementById("handCount");
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const overlay = document.getElementById("loadingOverlay");

  if (!window.handTracking || !window.handTracking.setupHandTracking) {
    console.error("Hand tracking module not loaded!");
    return;
  }

  // Setup hand tracking
  const success = await window.handTracking.setupHandTracking(webcam, hands => {
    window.gameState.hands = hands;

    // Update number of hands
    if (handCountElement) handCountElement.innerText = "Hands: " + hands.length;

    // Draw palms on canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    hands.forEach(hand => {
      ctx.beginPath();
      ctx.arc(hand.x, hand.y, 15, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  if (success) {
    console.log("Hand tracking started!");
    window.handTracking.startDetection();
    if (overlay) overlay.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", startGame);
