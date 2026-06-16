const express = require('express');
const app = express();

const simpleGuard = (req, res, next) => {
    console.log("Someone is trying to access a route...");

    // 1. What function must you call to let the request continue?
    next();
};

// 2. Apply the middleware globally
app.use(simpleGuard);

app.get('/protected', (req, res) => {
    res.send('You passed the guard!');
});

app.listen(3000, () => {
    console.log('Server is running!');
    console.log('Try visiting http://localhost:3000/protected');
});