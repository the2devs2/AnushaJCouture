const https = require('https');
const zlib = require('zlib');

const url = 'https://www.justdial.com/Indore/Anusha-J-Couture-Vijay-Nagar/0731P731STD11142_BZDET';
const options = {
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
    }
};

https.get(url, options, (res) => {
    let data = '';
    const isGzip = res.headers['content-encoding'] === 'gzip';
    const stream = isGzip ? res.pipe(zlib.createGunzip()) : res;
    
    stream.on('data', chunk => data += chunk);
    stream.on('end', () => {
        const regex = /https:\/\/images\.jdmagicbox\.com\/[^"'\s]*\.(?:jpg|jpeg|png)/gi;
        const matches = data.match(regex) || [];
        const unique = [...new Set(matches)];
        console.log(unique);
    });
}).on('error', err => console.error(err));
