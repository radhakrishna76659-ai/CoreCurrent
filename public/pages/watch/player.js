const video = document.getElementById('corePlayer');
const playBtn = document.getElementById('playBtn');
const progressFilled = document.getElementById('progressFilled');
const speedBtn = document.getElementById('speedBtn');

// 1. Play / Pause Logic
function togglePlay() {
    if (video.paused) {
        video.play();
        playBtn.innerHTML = "⏸";
    } else {
        video.pause();
        playBtn.innerHTML = "▶";
    }
}

// 2. Skip +/- 10 Seconds
function skip(seconds) {
    video.currentTime += seconds;
}

// 3. Speed Control (1x -> 1.5x -> 2x -> 1x)
function changeSpeed() {
    if (video.playbackRate === 1) {
        video.playbackRate = 1.5;
        speedBtn.innerText = "1.5x";
    } else if (video.playbackRate === 1.5) {
        video.playbackRate = 2;
        speedBtn.innerText = "2x";
    } else {
        video.playbackRate = 1;
        speedBtn.innerText = "1x";
    }
}

// 4. Volume Control
function setVolume(value) {
    video.volume = value;
}

// 5. Snapshot Feature (Creates an image from the video)
function takeSnapshot() {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Create a download link for the user
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'CoreCurrent_Snap.png';
    link.click();
}

// 6. Update Progress Bar automatically
video.addEventListener('timeupdate', () => {
    const percent = (video.currentTime / video.duration) * 100;
    progressFilled.style.width = `${percent}%`;
});

// 7. Fullscreen Toggle
function toggleFullScreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}