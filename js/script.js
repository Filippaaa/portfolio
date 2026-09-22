const video = document.querySelector("#portfolio-video");
const playButton = document.querySelector("#play-button");

function toggleVideo() {
  if (video.paused) {
    video.play();
    playButton.classList.add("hidden");
  } else {
    video.pause();
    playButton.classList.remove("hidden");
  }
}

video.addEventListener("click", toggleVideo);

playButton.addEventListener("click", toggleVideo);