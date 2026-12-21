/* Loop videos */
document.querySelectorAll(".loop-video").forEach(container => {
  const video = container.querySelector("video");
  const playButton = container.querySelector(".play-button");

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