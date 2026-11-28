import { startTerminal } from './terminal.js';
import { createGrid } from './projectGrid.js';
import { createPages } from './projectPageSetup.js';
import { createAbout } from './about.js';
import { createGallery } from './galleryGrid.js';

import { TERMINAL_LINES, PROJECTS, ABOUT, GALLERY} from './content.js';

const $ = (s) => document.querySelector(s);

const field = $('#project-field')
const preview = $('#preview');
const view = $('#project-view');
const galleryView = $('#gallery-grid');
const aboutRef = $('#about');
const previewImg = preview.querySelector('img'); 

// DPR Resizing for font
const setDpr = () => document.documentElement.style.setProperty('--dpr', window.devicePixelRatio);
setDpr();
addEventListener('resize', setDpr);  

// Calling externally imported functions
// startTerminal($('#term-text'), TERMINAL_LINES);

createAbout(ABOUT, aboutRef);
createGrid(field, PROJECTS, previewImg);
const projPages = () => createPages(PROJECTS, view);
const galleryPages = () => createGallery(GALLERY, galleryView);

// old gallery function 

addEventListener('hashchange', projPages);
projPages();
galleryPages();
