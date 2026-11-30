import { Router } from "express";
import {
  getAllTreasures,
  createTreasure,
  getTreasureById,
} from "../controllers/treasure.controller";
import { authMiddleware, requireRole } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Treasures
 *   description: Treasure management endpoints
 */

/**
 * @swagger
 * /treasures:
 *   get:
 *     tags: [Treasures]
 *     summary: Get all treasures
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter treasures by category
 *     responses:
 *       200:
 *         description: Treasures retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Treasures retrieved successfully
 *                 treasures:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Treasure'
 */

router.get("/", getAllTreasures);
/**
 * @swagger
 * /treasures:
 *   post:
 *     tags: [Treasures]
 *     summary: Create a new treasure
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - value
 *             properties:
 *               name:
 *                 type: string
 *                 example: Golden Chalice
 *               category:
 *                 type: string
 *                 example: Artifacts
 *               value:
 *                 type: number
 *                 example: 250
 *               description:
 *                 type: string
 *                 example: Golden Cup
 *     responses:
 *       201:
 *         description: Treasure created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Treasure created successfully.
 *                 treasure:
 *                   $ref: '#/components/schemas/Treasure'
 *       400:
 *         description: Invalid treasure data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (admin role required)
 *       500:
 *         description: Internal server error
 */
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  validateTreasure,
  createTreasure,
);
/**
 * @swagger
 * /treasures/{id}:
 *   get:
 *     tags: [Treasures]
 *     summary: Get a treasure by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Treasure ID
 *     responses:
 *       200:
 *         description: Treasure retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Treasure retrieved successfully.
 *                 treasure:
 *                   $ref: '#/components/schemas/Treasure'
 *       404:
 *         description: Treasure not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", getTreasureById);

/**
 * @swagger
 * components:
 *   schemas:
 *     Treasure:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 65f1a2b3c4d5e6f7a8b9c0d1
 *         name:
 *           type: string
 *           example: Golden Chalice
 *         category:
 *           type: string
 *           example: Artifacts
 *         value:
 *           type: number
 *           example: 250
 *         description:
 *           type: string
 *           example: Golden Cup
 */

export default router;
