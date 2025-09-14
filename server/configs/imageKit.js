// configs/imagekit.js
const ImageKit = require("imagekit");

// const imagekit = new ImageKit({
//   publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
//   privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
//   urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
// });

var imagekit = new ImageKit({
    publicKey : 'public_LQZ66cVEw2mP8TiKXYswVaq7lp8=',
    privateKey : 'private_ZAnS0WatLXaDlITSiq6BHJcH7+o=',
    urlEndpoint : 'https://ik.imagekit.io/2z5qzo0el'
});

module.exports = imagekit;
