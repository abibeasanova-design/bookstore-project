module.exports = app => {
  const category = require("../controllers/category.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Category:
   *       type: object
   *       properties:
   *         idCategory:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Фантастика
   *         idBaseCategory:
   *           type: integer
   *           nullable: true
   *           example: null
   *         description:
   *           type: string
   *           example: Фантастические книги
   */

  /**
   * @swagger
   * /api/categories:
   *   post:
   *     summary: Create a new Category
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Category'
   *     responses:
   *       200:
   *         description: Category created
   */
  router.post("/", category.create);

  /**
   * @swagger
   * /api/categories:
   *   get:
   *     summary: Retrieve a list of categories
   *     responses:
   *       200:
   *         description: A list of categories
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Category'
   */
  router.get("/", category.findAll);

  /**
   * @swagger
   * /api/categories/by-book/{id}/name:
   *   get:
   *     summary: Get category name by book id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category name
   */
  router.get("/by-book/:id/name", category.getCategoryNameByBook);

  /**
   * @swagger
   * /api/categories/by-book/{id}:
   *   get:
   *     summary: Get category by book id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category object
   */
  router.get("/by-book/:id", category.getCategoryByBook);

  /**
   * @swagger
   * /api/categories/{id}:
   *   get:
   *     summary: Get category by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category object
   */
  router.get("/:id", category.findOne);

  /**
   * @swagger
   * /api/categories/{id}:
   *   put:
   *     summary: Update category by id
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
   *             $ref: '#/components/schemas/Category'
   *     responses:
   *       200:
   *         description: Category updated
   */
  router.put("/:id", category.update);

  /**
   * @swagger
   * /api/categories/{id}:
   *   delete:
   *     summary: Delete category by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category deleted
   */
  router.delete("/:id", category.delete);

  /**
   * @swagger
   * /api/categories:
   *   delete:
   *     summary: Delete all categories
   *     responses:
   *       200:
   *         description: All categories deleted
   */
  router.delete("/", category.deleteAll);

  app.use("/api/categories", router);
};