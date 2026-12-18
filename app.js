
const video = document.querySelector("video");
const canvas = document.getElementById("canvas");
const frame_vid = document.getElementById("frame");
const frame_pic = document.getElementById("frame_pic");
frame_pic.hidden = true;
canvas.hidden = true;

let vid_umschalten = false;
let worker_exsist = false;
let worker;

function CreateWorker() {
    Tesseract.createWorker("eng")
        .then(w => {
            worker = w;
            return w.setParameters({ tessedit_char_whitelist: '0123456789' });
        })
        .then(() => {
            worker_exsist = true;
        }).catch(error => {
            console.error("Fehler beim Erstellen des Workers:", error);
        });
}
CreateWorker();

function Umschalten() {
    if (vid_umschalten) {
        video.hidden = false;
        canvas.hidden = true;
        vid_umschalten = false;
        frame_pic.hidden = true;
        frame_vid.hidden = false;
    } else { BildAufnehmen() }
}
function BildAufnehmen() {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    if (worker_exsist) {
        worker.recognize(canvas)
            .then(result => {
                console.log("Erkanntes Ergebnis:", result.data.text);
            })
            .catch(error => {
                console.error("Läd noch:", error);
            });
    }
    video.hidden = true;
    canvas.hidden = false;
    frame_vid.hidden = true;
    frame_pic.hidden = false;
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
