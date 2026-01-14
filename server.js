const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// IMPORTANT: Render will provide a PORT via environment variables
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ROOT HANDLER
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'home', 'index.html'));
});

// ... (Rest of your API and database code remains the same)

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});