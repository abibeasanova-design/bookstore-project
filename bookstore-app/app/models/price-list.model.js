module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("price_list", {
    idPriceList: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    date: {
      type: Sequelize.DATEONLY,
      allowNull: false
    }
  }, {
    tableName: "price_lists",
    timestamps: false
  });

  return PriceList;
};