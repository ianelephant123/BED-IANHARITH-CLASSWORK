const express = require('express');
const sql = require('mssql');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to the Book Category API');
});

app.get('/about', (req, res) => {
    res.send('Hello, I am a Year 1 polytechnic student. I am learning backend development using JavaScript and Express.');
});

app.get('/categories', (req, res) => {
    res.json([
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Biography' }
    ]);
});

app.listen(3000, () => {
    console.log('Listening on port 3000');
});