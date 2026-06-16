const express = require('express');
const app = express();

// Task: Make this route accept any student ID in the URL
// Example: /student/123 or /student/abc
app.get('/student/:studentId', (req, res) => {

    // 1. Extract the ID from the request parameters
    const studentId = req.params.studentId;

    res.send(`Searching for student with ID: ${studentId}`);
});

app.listen(3000, () => {
    console.log('Server is running!');
    console.log('Try visiting http://localhost:3000/student/123');
});