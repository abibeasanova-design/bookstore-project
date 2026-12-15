module.exports = (sequelize, Sequelize) => {
  const BookInSale = sequelize.define("book_in_sale", {
    idBook: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    idSale: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  }, {
    tableName: "book_in_sales",
    timestamps: false
  });

  return BookInSale;
};