let audio = document.getElementById("audio");
let masterPlay = document.getElementById("masterPlay");
let progressBar = document.getElementById("progressbar");
let songName = document.getElementById("songName");

let songIndex = 0;
let isPlaying = false;

// SONG LIST
let songs = [
    { songName: "Let Me Love You", filePath: "song1.mp3" },
    { songName: "Let Me Love You", filePath: "song1.mp3" },
    { songName: "Let Me Love You", filePath: "song2.mp3" },
    { songName: "Let Me Love You", filePath: "song3.mp3" },
    { songName: "Let Me Love You", filePath: "song4.mp3" },
    { songName: "Let Me Love You", filePath: "song5.mp3" },
    { songName: "Let Me Love You", filePath: "song2.mp3" },
    { songName: "Let Me Love You", filePath: "song2.mp3" },
    { songName: "Let Me Love You", filePath: "song2.mp3" },
    { songName: "Let Me Love You", filePath: "song2.mp3" },
   
];

// load first song
audio.src = songs[0].filePath;
songName.innerText = songs[0].songName;

/* ---------- RESET LIST ICONS ---------- */
function resetListIcons() {
    document.querySelectorAll(".songPlay").forEach(btn => {
        btn.classList.replace("fa-pause", "fa-play");
    });
}

/* ---------- BOTTOM PLAY / PAUSE ---------- */
masterPlay.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        isPlaying = true;
        masterPlay.classList.replace("fa-play", "fa-pause");
    } else {
        audio.pause();
        isPlaying = false;
        masterPlay.classList.replace("fa-pause", "fa-play");
        resetListIcons();
    }
});

/* ---------- SONG LIST PLAY / PAUSE ---------- */
document.querySelectorAll(".songPlay").forEach((btn) => {

    btn.addEventListener("click", (e) => {

        let clickedIndex = parseInt(e.target.dataset.index);

        // same song & already playing → PAUSE
        if (songIndex === clickedIndex && isPlaying) {
            audio.pause();
            isPlaying = false;
            e.target.classList.replace("fa-pause", "fa-play");
            masterPlay.classList.replace("fa-pause", "fa-play");
            return;
        }

        // play new song
        songIndex = clickedIndex;
        audio.src = songs[songIndex].filePath;
        songName.innerText = songs[songIndex].songName;
        audio.currentTime = 0;
        audio.play();

        isPlaying = true;
        resetListIcons();
        e.target.classList.replace("fa-play", "fa-pause");
        masterPlay.classList.replace("fa-play", "fa-pause");
    });
});

/* ---------- PROGRESS BAR ---------- */
audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration)) {
        progressBar.value = (audio.currentTime / audio.duration) * 100;
    }
});

progressBar.addEventListener("change", () => {
    audio.currentTime = (progressBar.value * audio.duration) / 100;
});

/* ---------- NEXT ---------- */
document.getElementById("next").addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

/* ---------- PREVIOUS ---------- */
document.getElementById("prev").addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    playSong();
});

function playSong() {
    audio.src = songs[songIndex].filePath;
    songName.innerText = songs[songIndex].songName;
    audio.currentTime = 0;
    audio.play();
    isPlaying = true;
    resetListIcons();
    masterPlay.classList.replace("fa-play", "fa-pause");
}
