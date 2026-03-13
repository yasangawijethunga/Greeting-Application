const express = require('express');
const app = express();
const PORT = 3000;

// Store user names (in-memory storage)
let userName = '';

// Middleware to parse form data
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

// GET route - Display the index page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// POST route - Handle name submission
app.post('/submit-name', (req, res) => {
    userName = req.body.name;
    // Redirect to greeting page using GET request
    res.redirect('/greeting?name=' + encodeURIComponent(userName));
});

// GET route - Display the greeting page with the name
app.get('/greeting', (req, res) => {
    const name = req.query.name || userName;
    res.sendFile(__dirname + '/public/greeting.html');
});

// Serve the name data as JSON (for JavaScript to fetch)
app.get('/get-name', (req, res) => {
    res.json({ name: req.query.name || userName });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
