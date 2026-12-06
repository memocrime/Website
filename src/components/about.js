import { textFormat } from './textFormat.js'

export function createAbout(ABOUT, aboutRef) {

    ABOUT.forEach((text, i) => {
        const num = aboutRef.querySelector(`#about-text-${i + 1}`)
        if (num) num.innerHTML = textFormat(text);
    });
}
