const soundPhoto = document.querySelector("#sound-photo");
const quailCall = document.querySelector("#quail-call");
const soundStatus = document.querySelector("#sound-status");

soundPhoto.disabled = false;

soundPhoto.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    playQuailCall(quailCall, soundStatus, false);
  }
});

// A button's click event also works with taps, Enter, and Space.
soundPhoto.addEventListener("click", () => {
  playQuailCall(quailCall, soundStatus, true);
});