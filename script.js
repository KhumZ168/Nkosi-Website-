
document.addEventListener("DOMContentLoaded", function() {

    /* =========================
       GET HTML ELEMENTS
    ========================= */

    const openLetterButton =
        document.getElementById("openLetter");

    const showQuestionButton =
        document.getElementById("showQuestion");

    const yesButton =
        document.getElementById("yesButton");

    const noButton =
        document.getElementById("noButton");

    const responseMessage =
        document.getElementById("responseMessage");

    const envelope =
        document.getElementById("envelopeAnimation");

    const letterContent =
        document.getElementById("letterContent");

    const celebrationVideo =
    document.getElementById("celebrationVideo");

    const celebrationFallback =
        document.getElementById("celebrationFallback");


    /* =========================
       SCREEN TRANSITIONS
    ========================= */
    /**
     * @param {string} screenId
     */

    function showScreen(screenId) {

        const nextScreen =
            document.getElementById(screenId);

        if (!nextScreen) {
            console.error("Screen not found:", screenId);
            return;
        }

        document.querySelectorAll(".screen").forEach(function(page) {
            page.classList.add("hidden");
        });

        nextScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    /* =========================
       BACKGROUND MUSIC
    ========================= */

    const music = new Audio("Music/Leon Thomas YES IT IS.mp3");

    music.loop = true;
    music.volume = 0.35;

    let musicStarted = false;

    function startBackgroundMusic() {

        if (musicStarted) return;

        music.play()
            .then(function() {
                musicStarted = true;
            })
            .catch(function() {
                console.log("Music could not start:");
            });

    }


    /* =========================
       FLOATING HEARTS
    ========================= */

    function createFloatingHeart() {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        const designs = ["♡", "♥", "💗", "✧", "💕"];

        heart.textContent =
            designs[Math.floor(Math.random() * designs.length)];

        heart.style.left =
            Math.random() * 95 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 12) + "px";

        const duration = 6 + Math.random() * 3;

        heart.style.animationDuration =
            duration + "s";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, duration * 1000 + 500);

    }

    // Create hearts immediately instead of waiting for the interval.

    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 350);
    }

    // Continue creating hearts throughout the website.

    setInterval(createFloatingHeart, 1100);


    /* =========================
       HEART BURST EFFECT
    ========================= */

    function createHeartBurst() {

        for (let i = 0; i < 12; i++) {

            const heart = document.createElement("span");

            heart.classList.add("burst-heart");

            heart.textContent = "💗";

            heart.style.left = "50%";
            heart.style.top = "50%";

            heart.style.setProperty(
                "--x",
                (Math.random() - 0.5) * 200 + "px"
            );

            heart.style.setProperty(
                "--y",
                (Math.random() - 0.5) * 200 + "px"
            );

            document.body.appendChild(heart);

            setTimeout(function() {
                heart.remove();
            }, 1300);

        }

    }


    /* =========================
       OPEN LETTER
    ========================= */

    if (openLetterButton) {

        openLetterButton.addEventListener("click", function() {

            startBackgroundMusic();

            showScreen("letter");

            createHeartBurst();

            if (envelope && letterContent) {

                // Hide the actual letter completely.

                letterContent.style.display = "none";

                // Reset the envelope animation.

                envelope.style.display = "block";

                envelope.classList.remove("is-playing");

                // Allow the browser to reset the animation.

                void envelope.offsetWidth;

                // Begin opening the envelope.

                envelope.classList.add("is-playing");

                // Reveal the actual letter after the animation.

                setTimeout(function() {

                    envelope.style.display = "none";

                    envelope.classList.remove("is-playing");

                    letterContent.style.display = "block";

                }, 2800);

            }

        });

    }


    /* =========================
       LETTER → PROPOSAL
    ========================= */

    if (showQuestionButton) {

        showQuestionButton.addEventListener("click", function() {

            showScreen("proposal");

            createHeartBurst();

        });

    }


    /* =========================
       YES BUTTON
    ========================= */

    if (yesButton) {

        yesButton.addEventListener("click", function() {

            showScreen("response");

            createHeartBurst();

            if (celebrationVideo) {

                celebrationVideo.load();
            
                celebrationVideo.play().catch(function() {
                    console.log("Video playback could not start.");
                });

            }

        });

     }


    /* =========================
       NO BUTTON
    ========================= */

    if (noButton && responseMessage) {

        noButton.addEventListener("click", function() {

            responseMessage.textContent =
                "That's completely okay. Thank you for being honest. 💗";

        });

    }


    /* =========================
   CELEBRATION VIDEO
========================= */

    if (celebrationVideo && celebrationFallback) {
    
        celebrationVideo.addEventListener("error", function() {
    
            console.error(
                "Video failed to load:",
                celebrationVideo.error
            );
    
            celebrationVideo.style.display = "none";
    
            celebrationFallback.classList.remove("hidden");
    
        });
    
    }

  
    console.log("A Little Love Letter is ready! 💗");

});
