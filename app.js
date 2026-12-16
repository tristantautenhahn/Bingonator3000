
const video = document.querySelector("video");
const canvas = document.getElementById("canvas");
let vid_umschalten = false;

function Umschalten() {
    if (vid_umschalten) {
        video.hidden = false;
        canvas.hidden = true;
        vid_umschalten = false;
    } else { BildAufnehmen() }
}
function BildAufnehmen() {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    video.hidden = true;
    canvas.hidden = false;
    vid_umschalten = true;
}

navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false })
    .then(stream => {
        video.srcObject = stream;
        video.play();
    })
    .catch(error => {
        console.error("Fehler", error.name, error.message);
    });
