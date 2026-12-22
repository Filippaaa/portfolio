/* Loop videos */
document.querySelectorAll(".loop-video").forEach(container => {
  const video = container.querySelector("video");
  const playButton = container.querySelector(".play-button");
  const pauseButton = container.querySelector(".pause-button");

  function updateButtonState() {
    if (video.paused) {
      playButton.classList.add("hidden");
      pauseButton.classList.remove("hidden");
    } else {
      playButton.classList.add("hidden");
      pauseButton.classList.add("hidden");
    }
  }

  function toggleVideo() {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
    updateButtonState();
  }

  video.addEventListener("click", toggleVideo);
  playButton.addEventListener("click", toggleVideo);
  pauseButton.addEventListener("click", toggleVideo);
  video.addEventListener("play", updateButtonState);
  video.addEventListener("pause", updateButtonState);

  container.addEventListener("mouseenter", () => {
    if (!video.paused) {
      playButton.classList.remove("hidden");
    }
  });

  container.addEventListener("mouseleave", () => {
    playButton.classList.add("hidden");
  });

  updateButtonState();
});


/* Plus Button */
const buildInfo = document.getElementById("build-info");
const plusButton = document.getElementById("plus-button");
const plusIcon = document.getElementById("plus-icon");

let open = false;

plusButton.addEventListener("click", () => {
  open = !open;

  buildInfo.classList.toggle("open", open);

  if (open) {
    plusIcon.classList.remove("ph-plus");
    plusIcon.classList.add("ph-minus");

    plusButton.setAttribute("aria-label", "Hide tools used");
    plusButton.setAttribute("aria-expanded", "true");
  } else {
    plusIcon.classList.remove("ph-minus");
    plusIcon.classList.add("ph-plus");

    plusButton.setAttribute("aria-label", "Show tools used");
    plusButton.setAttribute("aria-expanded", "false");
  }
});