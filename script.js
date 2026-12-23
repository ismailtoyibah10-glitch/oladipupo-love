
// Get the button
const openButton = document.getElementById("openLetter");

// Listen for a button click

openButton.addEventListener("click", function() {

    document.querySelector(".welcome").innerHTML = `
        <p class="small-text">A LETTER FROM MY HEART ❤️</p>

        <h1>My Dearest Oladipupo ❤️</h1>

        <div class="intro">

            <p>
                My love, my husband, my favourite human,
                and sometimes my personal headache. 😂❤️
            </p>

            <br>

            <p>
                Today, I just want to take a moment to appreciate
                you. Not because it is your birthday, not because
                it is our anniversary, but simply because you
                deserve to be celebrated every single day.
            </p>

            <br>

            <p>
                Thank you for being part of my life. Thank you
                for the love you give, the care you show, the
                little things you do and even the things you
                probably think I don't notice.
            </p>

            <br>

            <p>
                I may not always say it, but I see you.
                I see your efforts, your sacrifices, your
                patience and everything you do to make life
                better for us.
            </p>

            <br>

            <p>
                I appreciate the moments we laugh together,
                the conversations, the silly jokes, the
                unforgettable memories and even our little
                disagreements. After all, who will I argue
                with if not you? 😂
            </p>

            <br>

            <p>
                You are not perfect, and neither am I.
                But I am grateful that we get to experience
                this beautiful journey together.
            </p>

            <br>

            <p>
                I pray that Allah continues to bless you,
                protect you, strengthen you and grant you
                success in everything you do.
                May Allah put barakah in your life,
                your work, your health and our marriage.
            </p>

            <br>

            <p>
                May we continue to grow together, understand
                each other better, support each other and
                create beautiful memories.
            </p>

            <br>

            <p>
                And please, don't let this appreciation
                letter enter your head too much. You are
                still responsible for annoying me sometimes.
                😂❤️
            </p>

            <br>

            <p>
                But jokes apart, I want you to know that
                you are appreciated more than words can
                explain. I am grateful for you, proud of you
                and thankful to Allah for the gift of having
                you in my life.
            </p>

            <br>

            <p>
                If I had to write a thousand letters,
                I would still find new reasons to appreciate
                you.
            </p>

            <br>

            <h2>Thank you for being YOU. ❤️</h2>

            <br>

            <p>
                With all my love, today and always.
            </p>

            <h2>Forever your favourite person. 💋</h2>

        </div>
    `;
const finalButton = document.createElement("button");

finalButton.innerHTML = "One Last Thing, My Love ❤️";

finalButton.style.marginTop = "25px";

document.querySelector(".welcome").appendChild(finalButton);


finalButton.addEventListener("click", function() {

    document.querySelector(".welcome").innerHTML = `

        <p class="small-text">JUST FOR YOU ❤️</p>

        <h1>10 Things I Love About You</h1>

        <p class="intro">
            My Oladipupo, here are ten little reasons
            why you are so special to me. ❤️
        </p>

        <div class="reason-box">

            <h2 id="reasonNumber">Reason 1 of 10</h2>

            <p id="reasonText">
                Click the button to discover your first reason.
            </p>

            <button id="nextReason">
                Reveal My Reasons ❤️
            </button>

        </div>

        <h2 id="reasonEnding" style="display:none;">
            And a million more reasons to love you! ❤️
        </h2>
    `;

    const reasons = [
        "I love your smile and the happiness it brings me.",
        "I love the way you make ordinary moments special.",
        "I love having you as my partner and best friend.",
        "I love your efforts, even the little ones you think I don't notice.",
        "I love the way you make me laugh, even when I'm pretending to be angry. 😂",
        "I love that I get to share life's beautiful moments with you.",
        "I love your kindness and the person you are.",
        "I love the memories we are creating together.",
        "I love that we can learn, grow and build together.",
        "I love you simply because you are my Oladipupo. ❤️"
    ];

    let currentReason = 0;

    const nextButton = document.getElementById("nextReason");

    nextButton.addEventListener("click", function() {

        document.getElementById("reasonNumber").textContent =
            "Reason " + (currentReason + 1) + " of 10";

        document.getElementById("reasonText").textContent =
            reasons[currentReason];

        currentReason++;

        if (currentReason === 10) {

    nextButton.textContent = "Continue, My Love ❤️";

    nextButton.addEventListener("click", function() {

        document.querySelector(".welcome").innerHTML = `

            <div class="envelope">🌹</div>

            <p class="small-text">OUR LOVE STORY</p>

            <h1>To My Forever Person ❤️</h1>

            <div class="intro">

                <p>
                    My dearest Oladipupo,
                </p>

                <br>

                <p>
                    If you ever forget how much you mean to me,
                    come back to this little corner of the internet.
                </p>

                <br>

                <p>
                    Here, you will always find a reminder that
                    you are loved, appreciated, celebrated and
                    cherished.
                </p>

                <br>

                <p>
                    I pray that Allah continues to guide our
                    steps, bless our marriage and fill our home
                    with peace, mercy, laughter and happiness.
                </p>

                <br>

                <p>
                    May our love continue to grow, may our
                    friendship remain strong, and may we always
                    find reasons to choose each other.
                </p>

                <br>

                <p>
                    Thank you for being my husband,
                    my favourite human and my partner in this
                    beautiful journey.
                </p>

                <br>

                <h2>Forever and Always. ❤️</h2>

                <p>
                    With love, toyibah. 💋
                </p>

            </div>

            <div class="envelope">❤️🌹❤️</div>

        `;

    }, { once: true });

}
    });

});


});



function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const decorations = ["❤️", "🌹", "💕", "🌸"];
    heart.innerHTML = decorations[
        Math.floor(Math.random() * decorations.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    heart.addEventListener("animationend", function() {
        heart.remove();
    });
}

setInterval(createHeart, 700);

// Create a new heart every 700 milliseconds
setInterval(createHeart, 700);
