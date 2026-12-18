module.exports = app => {
  const controller = require("../controllers/book-in-sale.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     BookInSale:
   *       type: object
   *       properties:
   *         idBook:
   *           type: integer
   *           example: 1
   *         idSale:
   *           type: integer
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 2
   */

  /**
   * @swagger
   * /api/book-in-sales:
   *   post:
   *     summary: Create a new BookInSale
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookInSale'
   *     responses:
   *       200:
   *         description: BookInSale created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/book-in-sales:
   *   get:
   *     summary: Retrieve a list of book_in_sales
   *     responses:
   *       200:
   *         description: A list of book_in_sales
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/book-in-sales/with-book:
   *   get:
   *     summary: Get book_in_sales with book names (raw query)
   *     responses:
   *       200:
   *         description: book_in_sales with book names
   */
  router.get("/with-book", controller.getBookInSalesWithBook);

  /**
   * @swagger
   * /api/book-in-sales/{idBook}/{idSale}:
   *   get:
   *     summary: Get BookInSale by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idSale
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: BookInSale object
   */
  router.get("/:idBook/:idSale", controller.findOne);

  /**
   * @swagger
   * /api/book-in-sales/{idBook}/{idSale}:
   *   put:
   *     summary: Update BookInSale by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idSale
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookInSale'
   *     responses:
   *       200:
   *         description: BookInSale updated
   */
  router.put("/:idBook/:idSale", controller.update);

  /**
   * @swagger
   * /api/book-in-sales/{idBook}/{idSale}:
   *   delete:
   *     summary: Delete BookInSale by composite key
   *     parameters:
   *       - in: path
   *         name: idBook
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: idSale
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: BookInSale deleted
   */
  router.delete("/:idBook/:idSale", controller.delete);

  /**
   * @swagger
   * /api/book-in-sales:
   *   delete:
   *     summary: Delete all book_in_sales
   *     responses:
   *       200:
   *         description: All book_in_sales deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/book-in-sales", router);
};