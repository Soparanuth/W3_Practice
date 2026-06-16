const express = require('express');
const app = express();

// 1. Use the built-in middleware to parse JSON bodies
app.use(express.json());

app.post('/echo', (req, res) => {

    // 2. Access the data sent in the request body
    const receivedData = req.body;

    res.json({
        message: "I received your data!",
        data: receivedData
    });
});

app.listen(3000);