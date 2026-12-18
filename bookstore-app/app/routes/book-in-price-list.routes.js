module.exports = app => {
  const controller = require("../controllers/book-in-price-list.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     BookInPriceList:
   *       type: object
   *       properties:
   *         idBook:
   *           type: integer
   *           example: 1
   *         idPriceList:
   *           type: integer
   *           example: 1
   *         price:
   *           type: number
   *           example: 599.99
   */

  /**
   * @swagger
   * /api/book-in-price-lists:
   *   post:
   *     summary: Create a new BookInPriceList
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookInPriceList'
   *     responses:
   *       200:
   *         description: BookInPriceList created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/book-in-price-lists:
   *   get:
   *     summary: Retrieve a list of book_in_price_lists
   *     responses:
   *       200:
   *         description: A list of book_in_price_lists
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/book-in-price-lists/{idBook}/{idPriceList}:
   *   get:
   *     summary: Get BookInPriceList by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idPriceList
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: BookInPriceList object
   */
  router.get("/:idBook/:idPriceList", controller.findOne);

  /**
   * @swagger
   * /api/book-in-price-lists/{idBook}/{idPriceList}:
   *   put:
   *     summary: Update BookInPriceList by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idPriceList
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookInPriceList'
   *     responses:
   *       200:
   *         description: BookInPriceList updated
   */
  router.put("/:idBook/:idPriceList", controller.update);

  /**
   * @swagger
   * /api/book-in-price-lists/{idBook}/{idPriceList}:
   *   delete:
   *     summary: Delete BookInPriceList by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idPriceList
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: BookInPriceList deleted
   */
  router.delete("/:idBook/:idPriceList", controller.delete);

  /**
   * @swagger
   * /api/book-in-price-lists:
   *   delete:
   *     summary: Delete all book_in_price_lists
   *     responses:
   *       200:
   *         description: All book_in_price_lists deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/book-in-price-lists", router);
};