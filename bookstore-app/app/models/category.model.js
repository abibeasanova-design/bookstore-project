module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define("category", {
    idCategory: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    idBaseCategory: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
    description: {
      type: Sequelize.STRING(256),
      allowNull: true
    }
  }, {
    tableName: "categories",
    timestamps: false
  });

  return Category;
};