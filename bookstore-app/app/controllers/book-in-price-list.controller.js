const db = require("../models");
const { QueryTypes } = require("sequelize");
const BookInPriceList = db.bookInPriceLists;

exports.create = (req, res) => {
  if (!req.body.idBook || !req.body.idPriceList || !req.body.price) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const item = {
    idBook: req.body.idBook,
    idPriceList: req.body.idPriceList,
    price: req.body.price
  };
  BookInPriceList.create(item)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while creating BookInPriceList." }));
};

exports.findAll = (req, res) => {
  BookInPriceList.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while retrieving book_in_price_lists." }));
};

exports.findOne = (req, res) => {
  const idBook = req.params.idBook;
  const idPriceList = req.params.idPriceList;
  BookInPriceList.findOne({ where: { idBook, idPriceList } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find BookInPriceList with idBook=${idBook}, idPriceList=${idPriceList}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving BookInPriceList" }));
};

exports.update = (req, res) => {
  const idBook = req.params.idBook;
  const idPriceList = req.params.idPriceList;
  BookInPriceList.update(req.body, { where: { idBook, idPriceList } })
    .then(num => {
      if (num == 1) res.send({ message: "BookInPriceList was updated successfully." });
      else res.send({ message: `Cannot update BookInPriceList. Maybe not found or req.body is empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating BookInPriceList" }));
};

exports.delete = (req, res) => {
  const idBook = req.params.idBook;
  const idPriceList = req.params.idPriceList;
  BookInPriceList.destroy({ where: { idBook, idPriceList } })
    .then(num => {
      if (num == 1) res.send({ message: "BookInPriceList was deleted successfully!" });
      else res.send({ message: `Cannot delete BookInPriceList. Maybe not found!` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete BookInPriceList" }));
};

exports.deleteAll = (req, res) => {
  BookInPriceList.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} BookInPriceLists were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while removing all book_in_price_lists." }));
};

// === RAW QUERY МЕТОД (ЛР12) ===

// 7. Суммарная стоимость книг в списке цен по id списка
exports.getTotalPriceByPriceList = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT SUM(price) AS total_price FROM book_in_price_lists WHERE id_price_list = :id`,
    {
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send({ total_price: result[0].total_price || 0 }))
    .catch(err => {
      res.status(500).send({ message: err.message || "Error getting total price." });
    });
};