const Scraper = require('images-scraper');

const google = new Scraper({
  puppeteer: {
    headless: true,
  },
});

(async () => {
  try {
    const results = await google.scrape('Anusha J Couture Indore bridal dress', 5);
    console.log(JSON.stringify(results.map(r => r.url)));
  } catch (error) {
    console.error('Error fetching images:', error);
  }
})();
