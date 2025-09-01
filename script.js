// Audio playback function
let audio = new Audio('hello.mp3');
function playSong() {
    audio.play().catch(error => {
        console.log("Error playing audio: ", error);
        alert("Please upload a song file named 'hello.mp3' to the folder!");
    });
}

// Affirmation function (removed pulse to reduce lag)
function showAffirmation() {
    const affirmations = [
        "Shortie, you're stronger than these cramps! 💪",
        "You're a superstar, Shortie! Keep shining! 🌟",
        "Sending you a big virtual hug, Shortie! 🥰",
        "You’ve got this, Shortie! Take it easy! 💕"
    ];
    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    document.getElementById('affirmation').innerText = randomAffirmation;
}