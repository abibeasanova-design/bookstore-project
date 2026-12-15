module.exports = (sequelize, Sequelize) => {
  const BookInPriceList = sequelize.define("book_in_price_list", {
    idBook: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    idPriceList: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }
  }, {
    tableName: "book_in_price_lists",
    timestamps: false
  });

  return BookInPriceList;
};