export function createGallery(images, galleryView) {
    galleryView.innerHTML = images
        .map((src, i) =>`
      <a class="gallery-item" href="#gallery">
        <img src="${src}" alt="Gallery image ${i + 1}" loading="lazy">
      </a>`)
    .join('');
}

