const db = require("../models");
const Sale = db.sales;

exports.create = (req, res) => {
  if (!req.body.saleDate) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const sale = {
    idPriceList: req.body.idPriceList,
    saleDate: req.body.saleDate,
    extract: req.body.extract,
    payment: req.body.payment || null,
    receipt: req.body.receipt || null
  };
  Sale.create(sale)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while creating the Sale." }));
};

exports.findAll = (req, res) => {
  Sale.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while retrieving sales." }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  Sale.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Sale with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving Sale with id=" + id }));
};

exports.update = (req, res) => {
  const id = req.params.id;
  Sale.update(req.body, { where: { idSale: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Sale was updated successfully." });
      else res.send({ message: `Cannot update Sale with id=${id}. Maybe Sale was not found or req.body is empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating Sale with id=" + id }));
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Sale.destroy({ where: { idSale: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Sale was deleted successfully!" });
      else res.send({ message: `Cannot delete Sale with id=${id}. Maybe Sale was not found!` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete Sale with id=" + id }));
};

exports.deleteAll = (req, res) => {
  Sale.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Sales were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while removing all sales." }));
};