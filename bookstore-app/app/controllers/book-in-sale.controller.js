const db = require("../models");
const { QueryTypes } = require("sequelize");
const BookInSale = db.bookInSales;

exports.create = (req, res) => {
  if (!req.body.idBook || !req.body.idSale || !req.body.quantity) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const item = {
    idBook: req.body.idBook,
    idSale: req.body.idSale,
    quantity: req.body.quantity
  };
  BookInSale.create(item)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while creating BookInSale." }));
};

exports.findAll = (req, res) => {
  BookInSale.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while retrieving book_in_sales." }));
};

exports.findOne = (req, res) => {
  const idBook = req.params.idBook;
  const idSale = req.params.idSale;
  BookInSale.findOne({ where: { idBook, idSale } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find BookInSale with idBook=${idBook}, idSale=${idSale}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving BookInSale" }));
};

exports.update = (req, res) => {
  const idBook = req.params.idBook;
  const idSale = req.params.idSale;
  BookInSale.update(req.body, { where: { idBook, idSale } })
    .then(num => {
      if (num == 1) res.send({ message: "BookInSale was updated successfully." });
      else res.send({ message: `Cannot update BookInSale. Maybe not found or req.body is empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating BookInSale" }));
};

exports.delete = (req, res) => {
  const idBook = req.params.idBook;
  const idSale = req.params.idSale;
  BookInSale.destroy({ where: { idBook, idSale } })
    .then(num => {
      if (num == 1) res.send({ message: "BookInSale was deleted successfully!" });
      else res.send({ message: `Cannot delete BookInSale. Maybe not found!` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete BookInSale" }));
};

exports.deleteAll = (req, res) => {
  BookInSale.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} BookInSales were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while removing all book_in_sales." }));
};

// === RAW QUERY МЕТОД (ЛР12) ===

// 8. Книги в продаже с названием книги
exports.getBookInSalesWithBook = (req, res) => {
  db.sequelize.query(
    `SELECT bis.id_sale, bis.quantity, b.name AS book_name
     FROM book_in_sales bis LEFT JOIN books b ON bis.id_book = b.id_book`,
    { type: QueryTypes.SELECT }
  )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({ message: err.message || "Error getting book_in_sales." });
    });
};