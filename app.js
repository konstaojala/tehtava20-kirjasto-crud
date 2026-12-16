const express = require('express');

const app = express();

const db = require('./database');

const bookRoutes = require('./routes/book');

const borrowerRoutes = require('./routes/borrower');

app.use(express.json());

// Book routes
app.use('/book', bookRoutes);

//Borrower routes
app.use('/borrower', borrowerRoutes);

// Etusivu
app.get('/', (request, response) => {
    response.send('Kirjasto API toimii');
});

// Testataan tietokantayhteys
app.get('/db-test', (request, response) => {
    db.query('SELECT 1 AS testi', (err, result) => {
        if (err) {
            return response.status(500).json(err);
        }

        response.json({
            message: 'Tietokantayhteys toimii',
            result: result
        });
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Palvelin toimii osoitteessa http://localhost:${PORT}`);
});