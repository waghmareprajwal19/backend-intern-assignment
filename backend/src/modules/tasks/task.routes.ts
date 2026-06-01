import { Router } from "express";
import { authenticate, authorize } from "../../middleware/auth";
import * as taskController from "./task.controller";

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: List tasks (users see own; admins see all)
 *     security:
 *       - bearerAuth: []
 */
router.get("/", taskController.listTasks);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get task by ID
 *     security:
 *       - bearerAuth: []
 */
router.get("/:id", taskController.getTask);

/**
 * @openapi
 * /api/v1/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Create a task
 *     security:
 *       - bearerAuth: []
 */
router.post("/", taskController.createTask);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   patch:
 *     tags: [Tasks]
 *     summary: Update a task
 *     security:
 *       - bearerAuth: []
 */
router.patch("/:id", taskController.updateTask);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task
 *     security:
 *       - bearerAuth: []
 */
router.delete("/:id", taskController.deleteTask);

export default router;
