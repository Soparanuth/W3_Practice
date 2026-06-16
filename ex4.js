const express = require('express');
const app = express();

// Test URL: http://localhost:3000/shop?item=Laptop&price=1000
app.get('/shop', (req, res) => {

    // 1. Extract 'item' and 'price' from the query string
    const itemName = req.query.item;
    const itemPrice = req.query.price;

    res.json({
        product: itemName,
        cost: itemPrice
    });
});

app.listen(3000 , () => {
    console.log('Server is running!');
    console.log('Try visiting http://localhost:3000/shop?item=Laptop&price=1000');
});