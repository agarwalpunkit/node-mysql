const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());
const port = 3000;

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Oister@123',
    database: 'newdb'
});

// con.connect(function(err) {
//   if (err) throw err;
//   console.log("Connected!");
//   let sql = "CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), favorite_product INT)";
//   con.query(sql, function (err, result) {
//     if (err) throw err;
//     console.log("Table created");
//   });
// });

con.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the database');
    // let sql = "INSERT INTO customers (name, address) VALUES ?";
    // let sql = "INSERT INTO users (name, favorite_product) VALUES ?";
    // let values = [
    //     ['John', 'Highway 71'],
    //     ['Peter', 'Lowstreet 4'],
    //     ['Amy', 'Apple st 652'],
    //     ['Hannah', 'Mountain 21'],
    //     ['Michael', 'Valley 345'],
    //     ['Sandy', 'Ocean blvd 2'],
    //     ['Betty', 'Green Grass 1'],
    //     ['Richard', 'Sky st 331'],
    //     ['Susan', 'One way 98'],
    //     ['Vicky', 'Yellow Garden 2'],
    //     ['Ben', 'Park Lane 38'],
    //     ['William', 'Central st 954'],
    //     ['Chuck', 'Main Road 989'],
    //     ['Viola', 'Sideway 1633']
    // ];
    // let values2 = [
    //     ['John', 154],
    //     ['Peter', 154],
    //     ['Amy', 155],
    //     ['Hannah', null],
    //     ['Michael', null],
    // ];
    // con.query(sql, [values2], function (err, result) {
    //     if (err) throw err;
    //     console.log("Records inserted", result );
    // });
});

// con.connect((err) => {
//     if (err) {
//         console.error('Error connecting to the database:', err);
//         return;
//     }
//     console.log('Connected to the database');
//     // let sql = "INSERT INTO customers (name, address) VALUES ?";
//     let sql = "INSERT INTO products (id, name) VALUES ?";
//     let values2 = [
//         [154, 'Chocolate Heaven'],
//         [155, 'Tasty Lemons'],
//         [156, 'Vanilla Dreams']
//     ];
//     con.query(sql, [values2], function (err, result) {
//         if (err) throw err;
//         console.log("Records inserted", result );
//     });
// });

// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM customers", function (err, result, fields) {
//     if (err) throw err;
//     console.log(result);
//   });
// });

app.post('/customers', (req, res) => {
    const { name, address } = req.body;
    const sql = 'INSERT INTO customers (name, address) VALUES (?, ?)';
    con.query(sql, [name, address], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).send('Error inserting data');
        }
        res.status(201).send(`Customer added with ID: ${result.insertId}`);
    });
});

app.get('/customers', (req, res) => {
    const sql = 'SELECT * FROM customers';
    con.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).send('Error fetching data');
        }
        res.json(results);
    });
});

app.get('/customers/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM customers WHERE id = ?';
    con.query(sql, [id], (err, results) => {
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

app.put('/customers/:id', (req, res) => {
    const { id } = req.params;
    const { name, address } = req.body;
    const sql = 'UPDATE customers SET name = ?, address = ? WHERE id = ?';
    con.query(sql, [name, address, id], (err, result) => {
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

app.delete('/customers/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM customers WHERE id = ?';
    con.query(sql, [id], (err, result) => {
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

app.get('/users', (req, res) => {
    const sql = 'SELECT users.name AS user, products.name AS favorite FROM users RIGHT JOIN products ON users.favorite_product = products.id';
    con.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).send('Error fetching data');
        }
        res.json(results);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});