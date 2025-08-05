const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all users with their favorite products
router.get('/', (req, res) => {
    const sql = 'SELECT users.name AS user, products.name AS favorite FROM users RIGHT JOIN products ON users.favorite_product = products.id';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).send('Error fetching data');
        }
        res.json(results);
    });
});

module.exports = router;
