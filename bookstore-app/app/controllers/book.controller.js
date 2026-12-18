const db = require("../models");
const { QueryTypes } = require("sequelize");
const Book = db.books;

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const book = {
    name: req.body.name,
    isbn: req.body.isbn,
    idCategory: req.body.idCategory,
    author: req.body.author,
    publisher: req.body.publisher,
    year: req.body.year || null,
    description: req.body.description || null
  };
  Book.create(book)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while creating the Book." }));
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [db.Sequelize.Op.iLike]: `%${name}%` } } : null;
  Book.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while retrieving books." }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  Book.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Book with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving Book with id=" + id }));
};

exports.update = (req, res) => {
  const id = req.params.id;
  Book.update(req.body, { where: { idBook: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Book was updated successfully." });
      else res.send({ message: `Cannot update Book with id=${id}. Maybe Book was not found or req.body is empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating Book with id=" + id }));
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Book.destroy({ where: { idBook: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Book was deleted successfully!" });
      else res.send({ message: `Cannot delete Book with id=${id}. Maybe Book was not found!` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete Book with id=" + id }));
};

exports.deleteAll = (req, res) => {
  Book.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Books were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while removing all books." }));
};

// === RAW QUERY МЕТОД (ЛР12) ===

// 3. Книги с названием категории (JOIN)
exports.getBooksWithCategory = (req, res) => {
  db.sequelize.query(
    `SELECT b.id_book, b.name AS book_name, c.name AS category_name
     FROM books b LEFT JOIN categories c ON b.id_category = c.id_category`,
    { type: QueryTypes.SELECT }
  )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({ message: err.message || "Error getting books with category." });
    });
};