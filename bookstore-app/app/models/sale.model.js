module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    idSale: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    idPriceList: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    saleDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    extract: {
      type: Sequelize.TIME,
      allowNull: false
    },
    payment: {
      type: Sequelize.TIME,
      allowNull: true
    },
    receipt: {
      type: Sequelize.TIME,
      allowNull: true
    }
  }, {
    tableName: "sales",
    timestamps: false
  });

  return Sale;
};