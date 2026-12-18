module.exports = app => {
  const book = require("../controllers/book.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Book:
   *       type: object
   *       properties:
   *         idBook:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Дюна
   *         isbn:
   *           type: string
   *           example: 978-5-17-000000-0
   *         idCategory:
   *           type: integer
   *           example: 1
   *         author:
   *           type: string
   *           example: Фрэнк Герберт
   *         publisher:
   *           type: string
   *           example: АСТ
   *         year:
   *           type: integer
   *           example: 1965
   *         description:
   *           type: string
   *           example: Фантастика
   */

  /**
   * @swagger
   * /api/books:
   *   post:
   *     summary: Create a new Book
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       200:
   *         description: Book created
   */
  router.post("/", book.create);

  /**
   * @swagger
   * /api/books:
   *   get:
   *     summary: Retrieve a list of books
   *     responses:
   *       200:
   *         description: A list of books
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Book'
   */
  router.get("/", book.findAll);

  /**
   * @swagger
   * /api/books/with-category:
   *   get:
   *     summary: Get books with category name (raw query)
   *     responses:
   *       200:
   *         description: A list of books with category name
   */
  router.get("/with-category", book.getBooksWithCategory);

  /**
   * @swagger
   * /api/books/{id}:
   *   get:
   *     summary: Get book by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Book object
   */
  router.get("/:id", book.findOne);

  /**
   * @swagger
   * /api/books/{id}:
   *   put:
   *     summary: Update book by id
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
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       200:
   *         description: Book updated
   */
  router.put("/:id", book.update);

  /**
   * @swagger
   * /api/books/{id}:
   *   delete:
   *     summary: Delete book by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Book deleted
   */
  router.delete("/:id", book.delete);

  /**
   * @swagger
   * /api/books:
   *   delete:
   *     summary: Delete all books
   *     responses:
   *       200:
   *         description: All books deleted
   */
  router.delete("/", book.deleteAll);

  app.use("/api/books", router);
};