// src/data/movies.js
// 9 mock movies. Replace preview/stream links with your own if you want.
// For interview, mp4 links are simplest and reliable across browsers.
const s1 = "https://www.w3schools.com/html/mov_bbb.mp4";
const s2 = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const s3 = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/bee.mp4";

const movies = [
  { id: "m1", title: "Big Buck Bunny", preview: s1, stream: s1 },
  { id: "m2", title: "Flower Fields", preview: s2, stream: s2 },
  { id: "m3", title: "Busy Bee", preview: s3, stream: s3 },
  { id: "m4", title: "Sample 4", preview: s1, stream: s1 },
  { id: "m5", title: "Sample 5", preview: s2, stream: s2 },
  { id: "m6", title: "Sample 6", preview: s3, stream: s3 },
  { id: "m7", title: "Sample 7", preview: s1, stream: s1 },
  { id: "m8", title: "Sample 8", preview: s2, stream: s2 },
  { id: "m9", title: "Sample 9", preview: s3, stream: s3 }
];

export default movies;
