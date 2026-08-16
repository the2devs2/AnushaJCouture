const fs = require('fs');

async function fetchImages() {
  try {
    const response = await fetch('https://magicpin.in/Indore/Vijay-Nagar/Fashion/Anusha-J-Couture/store/10bc39/');
    const html = await response.text();
    const regex = /<img[^>]+src="([^">]+)"/g;
    let match;
    const images = new Set();
    while ((match = regex.exec(html)) !== null) {
      if (match[1].includes('magicpin') && !match[1].includes('icon') && !match[1].includes('logo')) {
        images.add(match[1]);
      }
    }
    console.log(Array.from(images));
  } catch (e) {
    console.error(e);
  }
}
fetchImages();
