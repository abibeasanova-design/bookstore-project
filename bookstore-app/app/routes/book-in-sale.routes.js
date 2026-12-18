module.exports = app => {
  const controller = require("../controllers/book-in-sale.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/with-book", controller.getBookInSalesWithBook);
  router.get("/:idBook/:idSale", controller.findOne);
  router.put("/:idBook/:idSale", controller.update);
  router.delete("/:idBook/:idSale", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/book-in-sales", router);
};