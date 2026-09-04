const http = require('http');
const fs = require('fs');

const brainDir = 'C:/Users/Naqqash/.gemini/antigravity/brain/789e608f-ea54-4693-a127-ef6de46ff205/';
const origMaskPath = brainDir + 'media__1788463569394.png';

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync('scratch/restore_original_reveal.html'));
  } else if (req.url === '/images/Base_image_desktop.png') {
    res.writeHead(200, { 'Content-Type': 'image/png' });
    res.end(fs.readFileSync('public/images/Base_image_desktop.png'));
  } else if (req.url === '/orig.png') {
    res.writeHead(200, { 'Content-Type': 'image/png' });
    res.end(fs.readFileSync(origMaskPath));
  } else if (req.url === '/save' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body);
      const base64Data = data.dataUrl.replace(/^data:image\/png;base64,/, '');
      fs.writeFileSync('public/images/Reveal_image_desktop.png', Buffer.from(base64Data, 'base64'));
      console.log('RESTORE_SUCCESS');
      res.writeHead(200);
      res.end('ok');
      process.exit(0);
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(8890, () => {
  console.log('Restore server listening on 8890');
});
