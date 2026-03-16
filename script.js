const dropdown = document.getElementById('locationDropdown');
const video = document.getElementById('locationVideo');
const resetBtn = document.getElementById('resetBtn');

dropdown.addEventListener('change', () => {
  const location = dropdown.value;
  if (location) {
    video.src = `videos/${location}.mp4`;
    video.play();
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    }
  }
});

resetBtn.addEventListener('click', () => {
  video.pause();
  video.src = '';
  dropdown.selectedIndex = 0;

  if (document.fullscreenElement || document.webkitFullscreenElement) {
    document.exitFullscreen?.() || document.webkitExitFullscreen?.();
  }
});
