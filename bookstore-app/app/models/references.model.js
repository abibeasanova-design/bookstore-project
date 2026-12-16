module.exports = (db) => {

    // Category: самоссылка (базовая категория)
    db.categories.belongsTo(db.categories, {
        as: "baseCategory",
        foreignKey: "idBaseCategory"
    });

    // Category 1 -> N Book
    db.books.belongsTo(db.categories, { foreignKey: "idCategory" });

    // PriceList 1 -> N BookInPriceList
    db.bookInPriceLists.belongsTo(db.priceLists, { foreignKey: "idPriceList" });

    // Book 1 -> N BookInPriceList
    db.bookInPriceLists.belongsTo(db.books, { foreignKey: "idBook" });

    // PriceList 1 -> N Sale
    db.sales.belongsTo(db.priceLists, { foreignKey: "idPriceList" });

    // Sale 1 -> N BookInSale
    db.bookInSales.belongsTo(db.sales, { foreignKey: "idSale" });

    // Book 1 -> N BookInSale
    db.bookInSales.belongsTo(db.books, { foreignKey: "idBook" });

};