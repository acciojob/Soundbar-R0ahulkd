//your JS code here. If required.
const sounds = ["applause", "boo", "gasp", "tada", "victory", "wrong"];

const buttons = document.getElementById("buttons");

let currentAudio = null;

sounds.forEach(function(sound) {
	const btn = document.createElement("button");
	btn.classList.add("btn");
	btn.innerText = sound;
	buttons.appendChild(btn);

	btn.addEventListener("click",function() {
		if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
	}
		currentAudio = new Audio(`sounds/${sound}.mp3`);
	    currentAudio.play();
	});
});

const stopBtn = document.createElement("button");

stopBtn.classList.add("stop");
stopBtn.innerText = "Stop";

stopBtn.addEventListener("click", function() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
});

buttons.appendChild(stopBtn);