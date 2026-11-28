import { textFormat } from './textFormat.js'

export function createPages(PROJECTS, view){

    document.body.classList.remove('previewing');

    // this pattern basically means start with #project/ and capture everything after it

    const m = location.hash.match(/^#project\/(.+)$/);

    const p = m && PROJECTS.find((x) => x.slug === m[1]);

    // if p is null and there is no matching project it hides the project view and stops the function
    if (!p) { view.hidden = true; return; }

    // fills the view with that projects details (multi line template literal)

    view.innerHTML = `
      <a class="back" href="#projects">&larr; back</a>
      <h2>${p.title}</h2>
      <p class="meta">${p.year} / ${p.tags.join(', ')}</p>

      ${p.images.map((src, i) => {
      const s = p.text?.[i];
      return`
      <section class="block">
        <img src="${src}" alt="${p.title}">
        ${s ? `
          <div class="text-row">
            ${s.heading ? `<h2>${s.heading}</h2>` : ''}
            ${s.textLeft ? `<p class="text-left">${textFormat(s.textLeft)}</p>` : ''}
            ${s.textRight ? `<p class="text-right">${textFormat(s.textRight)}</p>` : ''}
            ${s.textCenter ? `<p class="text-center">${textFormat(s.textCenter)}</p>` : ''}
          </div>`: ''} </section>`;
    }).join('')}`;

      view.hidden = false;
      view.scrollTop = 0;
}

