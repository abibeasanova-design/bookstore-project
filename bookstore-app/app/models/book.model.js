module.exports = (sequelize, Sequelize) => {
  const Book = sequelize.define("book", {
    idBook: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    isbn: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    idCategory: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    author: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    publisher: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    year: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
    description: {
      type: Sequelize.STRING(256),
      allowNull: true
    }
  }, {
    tableName: "books",
    timestamps: false
  });

  return Book;
};