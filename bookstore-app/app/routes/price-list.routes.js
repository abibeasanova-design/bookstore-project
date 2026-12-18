module.exports = app => {
  const priceList = require("../controllers/price-list.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PriceList:
   *       type: object
   *       properties:
   *         idPriceList:
   *           type: integer
   *           example: 1
   *         category:
   *           type: string
   *           example: Льготный
   *         date:
   *           type: string
   *           format: date
   *           example: 2025-01-01
   */

  /**
   * @swagger
   * /api/price-lists:
   *   post:
   *     summary: Create a new PriceList
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: PriceList created
   */
  router.post("/", priceList.create);

  /**
   * @swagger
   * /api/price-lists:
   *   get:
   *     summary: Retrieve a list of price lists
   *     responses:
   *       200:
   *         description: A list of price lists
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PriceList'
   */
  router.get("/", priceList.findAll);

  /**
   * @swagger
   * /api/price-lists/{id}/books:
   *   get:
   *     summary: Get books with prices from price list
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Books with prices
   */
  router.get("/:id/books", priceList.getBooksWithPrice);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   get:
   *     summary: Get price list by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: PriceList object
   */
  router.get("/:id", priceList.findOne);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   put:
   *     summary: Update price list by id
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
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: PriceList updated
   */
  router.put("/:id", priceList.update);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   delete:
   *     summary: Delete price list by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: PriceList deleted
   */
  router.delete("/:id", priceList.delete);

  /**
   * @swagger
   * /api/price-lists:
   *   delete:
   *     summary: Delete all price lists
   *     responses:
   *       200:
   *         description: All price lists deleted
   */
  router.delete("/", priceList.deleteAll);

  app.use("/api/price-lists", router);
};