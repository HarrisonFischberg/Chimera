// Node-side checks for the pure helpers in chimera/youtube-v3.js. The reader
// itself runs inside a sandboxed iframe and is exercised by the live studio.
import assert from 'node:assert/strict';
const {videoId,preferItags}=await import('../chimera/youtube-v3.js');

assert.equal(videoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://youtu.be/dQw4w9WgXcQ?t=42'),'dQw4w9WgXcQ');
assert.equal(videoId('http://m.youtube.com/watch?v=dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://music.youtube.com/watch?v=dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://www.youtube.com/shorts/dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://www.youtube.com/embed/dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://www.youtube.com/live/dQw4w9WgXcQ'),'dQw4w9WgXcQ');
assert.equal(videoId('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'),'dQw4w9WgXcQ');
assert.equal(videoId('  youtu.be/abcdefghijk  '),undefined); // not an absolute URL
assert.equal(videoId('https://vimeo.com/12345'),undefined);
assert.equal(videoId('https://www.youtube.com/watch'),undefined);
assert.equal(videoId('https://www.youtube.com/watch?v=tooshort1'),undefined);
assert.equal(videoId('javascript:alert(1)'),undefined);

// WebM/Opus-capable browsers prefer opus; others get MP4/AAC first.
const webm=preferItags(true),aac=preferItags(false);
assert.ok(webm[0]===251&&webm.includes(140));
assert.ok(aac[0]===140&&aac.includes(251));
assert.equal(new Set([...webm,...aac]).size,5); // both lists are disjoint and complete

console.log('youtube-v3 helpers OK');