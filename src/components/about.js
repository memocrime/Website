import { textFormat } from './textFormat.js'

export function createAbout(ABOUT, aboutRef) {
    /* About paragraphs
    const aboutText1 = document.getElementById('about-text-1');
    aboutText1.innerHTML = textFormat(ABOUT[0]);

    const aboutText2 = document.getElementById('about-text-2');
    aboutText2.innerHTML = textFormat(ABOUT[1]);

    const aboutText3 = document.getElementById('about-text-3');
    aboutText3.innerHTML = textFormat(ABOUT[2]);

    const aboutText4 = document.getElementById('about-text-4');
    aboutText4.innerHTML = textFormat(ABOUT[3]);
    */

    ABOUT.forEach((text, i) => {
        const num = aboutRef.querySelector(`#about-text-${i + 1}`)
        if (num) num.innerHTML = textFormat(text);
    });
}
