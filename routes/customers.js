const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Create a new customer
router.post('/', (req, res) => {
    const { name, address } = req.body;
    const sql = 'INSERT INTO customers (name, address) VALUES (?, ?)';
    db.query(sql, [name, address], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).send('Error inserting data');
        }
        res.status(201).send(`Customer added with ID: ${result.insertId}`);
    });
});

// Get all customers
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM customers';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).send('Error fetching data');
        }
        res.json(results);
    });
});

// Get a specific customer by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM customers WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).send('Error fetching data');
        }
        if (results.length === 0) {
            return res.status(404).send('Customer not found');
        }
        res.json(results[0]);
    });
});

// Update a customer
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, address } = req.body;
    const sql = 'UPDATE customers SET name = ?, address = ? WHERE id = ?';
    db.query(sql, [name, address, id], (err, result) => {
        if (err) {
            console.error('Error updating data:', err);
            return res.status(500).send('Error updating data');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Customer not found');
        }
        res.send('Customer updated successfully');
    });
});

// Delete a customer
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM customers WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting data:', err);
            return res.status(500).send('Error deleting data');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Customer not found');
        }
        res.send('Customer deleted successfully');
    });
});

module.exports = router;
