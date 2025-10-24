let startbutton = document.querySelector('#start');
let stopbutton = document.querySelector('#stop');

startbutton.addEventListener('click', speak);
stopbutton.addEventListener('click', stop);

let textToSpeak = document.querySelector('#texttospeak').innerText;
const highlight = new Highlight();
let range;

function speak() {
    let utterance = new SpeechSynthesisUtterance(textToSpeak);

    utterance.addEventListener('boundary', handleWordChange);
    utterance.addEventListener('end', handleSpeechFinish);
    utterance.rate = 2;
    speechSynthesis.speak(utterance);

}

function stop() {
    speechSynthesis.cancel();
}

function handleWordChange(event) {
    console.log("Event:", event);
    const index = event.charIndex;
    const offset = event.charLength
    highlightWord(index, offset);
}

function handleSpeechFinish() {
    console.log('end event fired');
    highlight.clear()
}

function highlightWord(index, offset) {
    const parentNode = document.querySelector("#texttospeak");
    const textNode = parentNode.firstChild;

    highlight.clear();
    range = new Range();
    range.setStart(textNode, index);
    range.setEnd(textNode, index + offset);
    highlight.add(range);
}


CSS.highlights.set("speaking", highlight);