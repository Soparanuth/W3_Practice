// 1. Import the express module
const express = require('express');

// 2. Initialize the app
const app = express();

app.get('/', (req, res) => {
    res.send('The foundation is solid!');
});

// 3. Start the server on port 3000
app.listen(3000, () => {
    console.log('Server is running!');
    console.log('Try visiting http://localhost:3000/');
});