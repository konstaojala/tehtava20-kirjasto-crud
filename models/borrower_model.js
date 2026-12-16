const db = require('../database');

// Get all borrowers
exports.getAll = function(callback) {
    db.query('SELECT * FROM borrower', callback);
};

// Get one borrower
exports.getOne = function(id, callback) {
    db.query(
        'SELECT * FROM borrower WHERE id_borrower = ?',
        [id],
        callback
    );
};

// Add new borrower
exports.add = function(borrower, callback) {
    db.query(
        'INSERT INTO borrower (fname, lname, streetAddress) VALUES (?, ?, ?)',
        [borrower.fname, borrower.lname, borrower.streetAddress],
        callback
    );
};

// Delete borrower
exports.delete = function(id, callback) {
    db.query(
        'DELETE FROM borrower WHERE id_borrower = ?',
        [id],
        callback
    );
};

// Update borrower
exports.update = function(id, borrower, callback) {
    db.query(
        'UPDATE borrower SET fname = ?, lname = ?, streetAddress = ? WHERE id_borrower = ?',
        [borrower.fname, borrower.lname, borrower.streetAddress, id],
        callback
    );
};