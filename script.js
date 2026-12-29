
document.addEventListener("DOMContentLoaded", function() {


    // =========================
    // GET ALL SCREENS
    // =========================

    const welcomeScreen =
        document.getElementById("welcome");

    const letterScreen =
        document.getElementById("letter");

    const proposalScreen =
        document.getElementById("proposal");

    const responseScreen =
        document.getElementById("response");


    // =========================
    // GET BUTTONS
    // =========================

    const openLetterButton =
        document.getElementById("openLetter");

    const showQuestionButton =
        document.getElementById("showQuestion");

    const yesButton =
        document.getElementById("yesButton");

    const maybeButton =
        document.getElementById("maybeButton");

    const responseMessage =
        document.getElementById("responseMessage");


    // =========================
    // CHECK HTML ELEMENTS
    // =========================

    if (
        !welcomeScreen ||
        !letterScreen ||
        !proposalScreen ||
        !responseScreen ||
        !openLetterButton ||
        !showQuestionButton ||
        !yesButton ||
        !maybeButton ||
        !responseMessage
    ) {

        console.error(
            "Some HTML elements are missing. Check your IDs."
        );

        return;

    }


    // =========================
    // SCREEN TRANSITIONS
    // =========================

    /**
     * @param {string} screenId
     */

    function showScreen(screenId) {

        const nextScreen =
            document.getElementById(screenId);

        if (!nextScreen) {

            console.error(
                "Screen not found:", screenId
            );

            return;

        }

        const screens =
            document.querySelectorAll(".screen");

        screens.forEach(function(page) {

            page.classList.add("hidden");

        });

        nextScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // =========================
    // BACKGROUND MUSIC
    // =========================

    const music =
        new Audio("music/song.mp3");

    music.loop = true;

    music.volume = 0.35;

    let musicStarted = false;

    function startBackgroundMusic() {

        if (!musicStarted) {

            music.play()

                .then(function() {

                    musicStarted = true;

                })

                .catch(function(error) {

                    console.log(
                        "Music could not start:", error
                    );

                });

        }

    }


    // =========================
    // FLOATING HEARTS
    // =========================

    function createFloatingHeart() {

        const heart =
            document.createElement("span");

        heart.classList.add("floating-heart");

        const designs = [
            "♡",
            "♥",
            "💗",
            "✧"
        ];

        heart.textContent =
            designs[
                Math.floor(
                    Math.random() * designs.length
                )
            ];

        heart.style.left =
            Math.random() * 95 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 12) + "px";

        heart.style.animationDuration =
            (6 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(function() {

            heart.remove();

        }, 10000);

    }


    // Create hearts every 1.8 seconds

    setInterval(createFloatingHeart, 1800);


    // =========================
    // HEART BURST EFFECT
    // =========================

    function createHeartBurst() {

        for (let i = 0; i < 12; i++) {

            const heart =
                document.createElement("span");

            heart.classList.add("burst-heart");

            heart.textContent = "💗";

            heart.style.left = "50%";

            heart.style.top = "50%";

            const x =
                (Math.random() - 0.5) * 200;

            const y =
                (Math.random() - 0.5) * 200;

            heart.style.setProperty(
                "--x",
                x + "px"
            );

            heart.style.setProperty(
                "--y",
                y + "px"
            );

            document.body.appendChild(heart);

            setTimeout(function() {

                heart.remove();

            }, 1300);

        }

    }


    // =========================
    // PAGE 1 → PAGE 2
    // =========================

    openLetterButton.addEventListener(
        "click",
        function() {

            startBackgroundMusic();

            showScreen("letter");

            createHeartBurst();

        }
    );


    // =========================
    // PAGE 2 → PAGE 3
    // =========================

    showQuestionButton.addEventListener(
        "click",
        function() {

            showScreen("proposal");

            createHeartBurst();

        }
    );


    // =========================
    // YES BUTTON → FINAL PAGE
    // =========================

    yesButton.addEventListener(
        "click",
        function() {

            showScreen("response");

            createHeartBurst();

        }
    );


    // =========================
    // THINK ABOUT IT BUTTON
    // =========================

    maybeButton.addEventListener(
        "click",
        function() {

            responseMessage.textContent =
                "Of course! Take all the time you need. 💗";

        }
    );


    console.log(
        "A Little Love Letter is ready! 💗"
    );

});
