const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Регистрация моделей
db.categories = require("./category.model.js")(sequelize, Sequelize);
db.books = require("./book.model.js")(sequelize, Sequelize);
db.priceLists = require("./price-list.model.js")(sequelize, Sequelize);
db.sales = require("./sale.model.js")(sequelize, Sequelize);
db.bookInPriceLists = require("./book-in-price-list.model.js")(sequelize, Sequelize);
db.bookInSales = require("./book-in-sale.model.js")(sequelize, Sequelize);

// Category: самоссылка (базовая категория)
db.categories.hasMany(db.categories, {
  as: "subcategories",
  foreignKey: "idBaseCategory"
});
db.categories.belongsTo(db.categories, {
  as: "baseCategory",
  foreignKey: "idBaseCategory"
});

// Category 1 -> N Book
db.categories.hasMany(db.books, { foreignKey: "idCategory" });
db.books.belongsTo(db.categories, { foreignKey: "idCategory" });

// PriceList 1 -> N BookInPriceList
db.priceLists.hasMany(db.bookInPriceLists, { foreignKey: "idPriceList" });
db.bookInPriceLists.belongsTo(db.priceLists, { foreignKey: "idPriceList" });

// Book 1 -> N BookInPriceList
db.books.hasMany(db.bookInPriceLists, { foreignKey: "idBook" });
db.bookInPriceLists.belongsTo(db.books, { foreignKey: "idBook" });

// PriceList 1 -> N Sale
db.priceLists.hasMany(db.sales, { foreignKey: "idPriceList" });
db.sales.belongsTo(db.priceLists, { foreignKey: "idPriceList" });

// Sale 1 -> N BookInSale
db.sales.hasMany(db.bookInSales, { foreignKey: "idSale" });
db.bookInSales.belongsTo(db.sales, { foreignKey: "idSale" });

// Book 1 -> N BookInSale
db.books.hasMany(db.bookInSales, { foreignKey: "idBook" });
db.bookInSales.belongsTo(db.books, { foreignKey: "idBook" });

module.exports = db;