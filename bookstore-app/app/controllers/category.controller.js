const db = require("../models");
const { QueryTypes } = require("sequelize");
const Category = db.categories;

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const category = {
    name: req.body.name,
    idBaseCategory: req.body.idBaseCategory || null,
    description: req.body.description || null
  };
  Category.create(category)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while creating the Category." }));
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [db.Sequelize.Op.iLike]: `%${name}%` } } : null;
  Category.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while retrieving categories." }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  Category.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Category with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving Category with id=" + id }));
};

exports.update = (req, res) => {
  const id = req.params.id;
  Category.update(req.body, { where: { idCategory: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Category was updated successfully." });
      else res.send({ message: `Cannot update Category with id=${id}. Maybe Category was not found or req.body is empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating Category with id=" + id }));
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Category.destroy({ where: { idCategory: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Category was deleted successfully!" });
      else res.send({ message: `Cannot delete Category with id=${id}. Maybe Category was not found!` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete Category with id=" + id }));
};

exports.deleteAll = (req, res) => {
  Category.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Categories were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Some error occurred while removing all categories." }));
};

// === RAW QUERY МЕТОДЫ (ЛР12) ===

// 1. Название категории по id книги (параметризация через replacements)
exports.getCategoryNameByBook = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.name FROM categories c LEFT JOIN books b ON c.id_category = b.id_category WHERE b.id_book = :id`,
    {
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      res.send({ name: result[0] ? result[0].name : "NO_NAME_ERROR" });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error getting category name." });
    });
};

// 2. Вся категория по id книги (маппинг на модель Category)
exports.getCategoryByBook = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.* FROM categories c LEFT JOIN books b ON c.id_category = b.id_category WHERE b.id_book = :id`,
    {
      model: db.categories,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      res.send(result[0] || {});
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error getting category." });
    });
};