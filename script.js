const song = document.getElementById("song");
const status = document.getElementById("audio-status");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");

const words = document.querySelectorAll("#lyrics .lyric-line span");

/*
==================================================
INTRO
==================================================

Your MP3 has an instrumental intro.

DO NOT start the lyrics at 0.

The first lyric starts around 15 seconds.
*/

const VOCAL_START = 15.0;

let currentWord = -1;


/* =========================
   PLAY
========================= */

playBtn.addEventListener("click", function () {

    song.play().catch(function (error) {

        status.textContent =
            "⚠ Cannot play audio. Check heaven-knows.mp3";

        console.log(error);

    });

});


/* =========================
   PAUSE
========================= */

pauseBtn.addEventListener("click", function () {

    song.pause();

    status.textContent = "⏸ Paused";

});


/* =========================
   STOP
========================= */

stopBtn.addEventListener("click", function () {

    song.pause();

    song.currentTime = 0;

    currentWord = -1;

    clearLyrics();

    status.textContent = "■ Stopped";

});


/* =========================
   AUDIO TIME UPDATE
========================= */

song.addEventListener("timeupdate", function () {

    const currentTime = song.currentTime;


    /*
    ==============================================
    INTRO
    ==============================================

    While the intro is playing:
    - No word highlight
    - No lyric movement
    - No auto scrolling
    */

    if (currentTime < VOCAL_START) {

        if (currentWord !== -2) {

            clearLyrics();

            currentWord = -2;

        }

        status.textContent =
            "♫ Intro — Heaven Knows";

        return;
    }


    /*
    ==============================================
    VOCALS
    ==============================================
    */

    updateKaraoke(currentTime);

});


/* =========================
   KARAOKE
========================= */

function updateKaraoke(currentTime) {

    let nextWord = -1;


    for (let i = 0; i < words.length; i++) {

        const startTime =
            Number(words[i].dataset.time);

        if (currentTime >= startTime) {

            nextWord = i;

        }

    }


    /*
    Nothing to highlight yet.
    */

    if (nextWord === -1) {

        return;

    }


    /*
    Don't keep scrolling every
    timeupdate event.
    */

    if (nextWord === currentWord) {

        return;

    }


    currentWord = nextWord;


    /*
    Remove previous states.
    */

    words.forEach(function (word, index) {

        word.classList.remove("active-word");
        word.classList.remove("sung");


        /*
        Words before current word
        */

        if (index < currentWord) {

            word.classList.add("sung");

        }

    });


    /*
    Highlight CURRENT WORD.
    */

    const activeWord =
        words[currentWord];


    if (activeWord) {

        activeWord.classList.add(
            "active-word"
        );


        /*
        Scroll only when the
        actual word changes.
        */

        activeWord.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    status.textContent =
        "♫ Now Playing — Heaven Knows";

}


/* =========================
   CLEAR LYRICS
========================= */

function clearLyrics() {

    words.forEach(function (word) {

        word.classList.remove(
            "active-word"
        );

        word.classList.remove(
            "sung"
        );

    });

}


/* =========================
   SEEK
========================= */

song.addEventListener("seeked", function () {

    currentWord = -1;

    clearLyrics();


    if (song.currentTime < VOCAL_START) {

        currentWord = -2;

        status.textContent =
            "♫ Intro — Heaven Knows";

        return;

    }


    updateKaraoke(song.currentTime);

});


/* =========================
   PLAY EVENT
========================= */

song.addEventListener("play", function () {

    if (song.currentTime < VOCAL_START) {

        status.textContent =
            "♫ Intro — Heaven Knows";

    } else {

        status.textContent =
            "♫ Now Playing — Heaven Knows";

    }

});


/* =========================
   PAUSE EVENT
========================= */

song.addEventListener("pause", function () {

    if (!song.ended) {

        status.textContent =
            "⏸ Paused";

    }

});


/* =========================
   END
========================= */

song.addEventListener("ended", function () {

    status.textContent =
        "♫ Song Finished";

    currentWord = -1;

    clearLyrics();

});


/* =========================
   AUDIO ERROR
========================= */

song.addEventListener("error", function () {

    status.textContent =
        "⚠ MP3 error — make sure heaven-knows.mp3 is beside index.html";

});