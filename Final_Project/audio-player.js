async function playQuailCall(audio, status, activated) {
  if (!audio.paused) {
    return;
  }

  try {
    await audio.play();
    status.textContent = "";
  } catch (error) {
    if (!activated) {
      return;
    }

    if (error.name === "NotAllowedError") {
      status.textContent = "Your browser blocked the sound. Try clicking or tapping the photo again.";
      return;
    }

    status.textContent = "Check that quail-call.mp3 or quail.ogg is inside the Audio folder.";
  }
}