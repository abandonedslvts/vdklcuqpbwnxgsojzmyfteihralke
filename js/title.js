const titles = ['mawjob.lol', 'ambition', 'astro', 'sorrow'];

const TYPING_SPEED_MS = 120;
const DELETING_SPEED_MS = 60;
const HOLD_FULL_MS = 1000;
const HOLD_EMPTY_MS = 250;

let currentTitleIndex = 0;
let titleLength = 0;
let deletingTitle = false;

function tick() {
    const fullText = titles[currentTitleIndex];
    titleLength += deletingTitle ? -1 : 1;
    document.title = fullText.slice(0, titleLength) || '@';

    let delay = deletingTitle ? DELETING_SPEED_MS : TYPING_SPEED_MS;
    if (!deletingTitle && titleLength === fullText.length) {
        deletingTitle = true;
        delay = HOLD_FULL_MS;
    } else if (deletingTitle && titleLength === 0) {
        deletingTitle = false;
        currentTitleIndex = (currentTitleIndex + 1) % titles.length;
        delay = HOLD_EMPTY_MS;
    }
    setTimeout(tick, delay);
}

tick();