const http = require('node:http');
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const name = (url.searchParams.get('name') || '').trim();
    const safeName = name.replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const greeting = name ? 'Hello, ' + safeName + '!' : '';

    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html><head><title>My Cloud App</title>
<style>body {font-family: Arial; text-align: center;
background: #f0f4f8; padding-top: 80px;}
input, button {padding: 10px; margin: 5px;}</style>
</head><body>
<h1>Welcome to My Cloud App</h1>
<form method="GET" action="/">
<input name="name" placeholder="Enter your name" required>
<button type="submit">Submit</button></form>
<h2>${greeting}</h2>
</body></html>`);
}).listen(port, '0.0.0.0', () => console.log('Server running'));
