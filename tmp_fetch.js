const https = require('https');

function getRedirect(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.headers.location);
    });
  });
}

(async () => {
  const queries = [
    'fashion,shirt',
    'fashion,dress',
    'streetwear,hoodie',
    'fashion,accessories',
    'fashion,lookbook',
    'garment,factory',
    'luxury,fashion'
  ];
  for (const q of queries) {
    const loc = await getRedirect('https://source.unsplash.com/random/800x800/?' + q);
    console.log(`${q}: ${loc}`);
  }
})();
