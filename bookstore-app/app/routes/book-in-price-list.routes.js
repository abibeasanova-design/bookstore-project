module.exports = app => {
  const controller = require("../controllers/book-in-price-list.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:idBook/:idPriceList", controller.findOne);
  router.put("/:idBook/:idPriceList", controller.update);
  router.delete("/:idBook/:idPriceList", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/book-in-price-lists", router);
};