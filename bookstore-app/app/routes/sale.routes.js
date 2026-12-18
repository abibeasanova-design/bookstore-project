module.exports = app => {
  const sale = require("../controllers/sale.controller.js");
  var router = require("express").Router();

  router.post("/", sale.create);
  router.get("/", sale.findAll);
  router.get("/with-price-list", sale.getSalesWithPriceList);
  router.get("/:id/total-quantity", sale.getTotalQuantityBySale);
  router.get("/:id", sale.findOne);
  router.put("/:id", sale.update);
  router.delete("/:id", sale.delete);
  router.delete("/", sale.deleteAll);

  app.use("/api/sales", router);
};