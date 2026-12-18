module.exports = app => {
  const sale = require("../controllers/sale.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Sale:
   *       type: object
   *       properties:
   *         idSale:
   *           type: integer
   *           example: 1
   *         idPriceList:
   *           type: integer
   *           example: 1
   *         saleDate:
   *           type: string
   *           format: date
   *           example: 2025-01-01
   *         extract:
   *           type: string
   *           example: "10:00:00"
   *         payment:
   *           type: string
   *           example: "10:30:00"
   *         receipt:
   *           type: string
   *           example: "11:00:00"
   */

  /**
   * @swagger
   * /api/sales:
   *   post:
   *     summary: Create a new Sale
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       200:
   *         description: Sale created
   */
  router.post("/", sale.create);

  /**
   * @swagger
   * /api/sales:
   *   get:
   *     summary: Retrieve a list of sales
   *     responses:
   *       200:
   *         description: A list of sales
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Sale'
   */
  router.get("/", sale.findAll);

  /**
   * @swagger
   * /api/sales/with-price-list:
   *   get:
   *     summary: Get sales with price list category (raw query)
   *     responses:
   *       200:
   *         description: Sales with price list info
   */
  router.get("/with-price-list", sale.getSalesWithPriceList);

  /**
   * @swagger
   * /api/sales/{id}/total-quantity:
   *   get:
   *     summary: Get total quantity of books in sale
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Total quantity
   */
  router.get("/:id/total-quantity", sale.getTotalQuantityBySale);

  /**
   * @swagger
   * /api/sales/{id}:
   *   get:
   *     summary: Get sale by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Sale object
   */
  router.get("/:id", sale.findOne);

  /**
   * @swagger
   * /api/sales/{id}:
   *   put:
   *     summary: Update sale by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       200:
   *         description: Sale updated
   */
  router.put("/:id", sale.update);

  /**
   * @swagger
   * /api/sales/{id}:
   *   delete:
   *     summary: Delete sale by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Sale deleted
   */
  router.delete("/:id", sale.delete);

  /**
   * @swagger
   * /api/sales:
   *   delete:
   *     summary: Delete all sales
   *     responses:
   *       200:
   *         description: All sales deleted
   */
  router.delete("/", sale.deleteAll);

  app.use("/api/sales", router);
};