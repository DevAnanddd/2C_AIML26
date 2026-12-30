const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => {
    fs.readFile('welcome.html', 'utf8', (err, data) => {
        if (err) return res.send('Error');
        res.send(data);
    });
});

app.get('/services', (req, res) => {
    fs.readFile('services.html', 'utf8', (err, data) => {
        if (err) return res.send('Error');
        res.send(data);
    });
});

app.get('/gallery', (req, res) => {
    fs.readFile('gallery.html', 'utf8', (err, data) => {
        if (err) return res.send('Error');
        res.send(data);
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});