const db = require('../database');

// Get all books
exports.getAll = function(callback) {
    db.query('SELECT * FROM book', callback);
};

// Get one book
exports.getOne = function(id, callback) {
    db.query(
        'SELECT * FROM book WHERE id_book = ?',
        [id],
        callback
    );
};

// Add new book
exports.add = function(book, callback) {
    db.query(
        'INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)',
        [book.name, book.author, book.isbn],
        callback
    );
};

// Delete book
exports.delete = function(id, callback) {
    db.query(
        'DELETE FROM book WHERE id_book = ?',
        [id],
        callback
    );
};

// Update book
exports.update = function(id, book, callback) {
    db.query(
        'UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?',
        [book.name, book.author, book.isbn, id],
        callback
    );
};