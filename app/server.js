const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let groceries = []; // In-memory storage

// API: Get all items
app.get('/items', (req, res) => {
    res.json(groceries);
});

// API: Add an item
app.post('/items', (req, res) => {
    const newItem = {
        id: Date.now(), // Unique ID based on time
        name: req.body.name,
        quantity: req.body.quantity
    };
    
    // INTENTIONAL BUG 1: No server-side validation for empty names
    groceries.push(newItem);
    res.status(201).json(newItem);
});

// API: Delete an item
app.delete('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    // INTENTIONAL BUG 2: Using '==' instead of '===' or filtering incorrectly 
    // so it might fail if types don't match perfectly.
    groceries = groceries.filter(item => item.id !== id);
    res.status(204).send();
});

// TEST-ONLY ENDPOINT: Resets the in-memory database
app.post('/api/test/reset', (req, res) => {
    // Assuming your in-memory array is named 'groceryList' or 'items'
    // Replace 'groceryList' with the exact variable name used in your server.js
    groceries = []; 
    
    console.log('🧪 Test Database cleared successfully.');
    res.status(200).json({ success: true, message: 'Database reset' });
});

app.listen(3000, () => {
    console.log('App is running on http://localhost:3000');
});