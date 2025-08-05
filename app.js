const express = require('express');
const customerRoutes = require('./routes/customers');
const userRoutes = require('./routes/users');

// Create Express app
const app = express();
app.use(express.json());
const port = 3000;

// Use routes
app.use('/customers', customerRoutes);
app.use('/users', userRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

// module.exports = app;
