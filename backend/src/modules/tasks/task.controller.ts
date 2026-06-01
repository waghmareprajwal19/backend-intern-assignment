import { Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { AuthRequest } from "../../middleware/auth";
import { AppError } from "../../utils/AppError";

function getTaskId(req: AuthRequest): string {
  const id = req.params.id;
  if (typeof id !== "string" || !id) {
    throw new AppError(400, "Invalid task id", "INVALID_ID");
  }
  return id;
}
import {
  createTaskSchema,
  taskQuerySchema,
  updateTaskSchema,
} from "./task.validation";
import * as taskService from "./task.service";

export const listTasks = asyncHandler(async (req: AuthRequest, res: Response) => {
  const query = taskQuerySchema.parse(req.query);
  const result = await taskService.listTasks(req.user!, query);
  res.json({ success: true, data: result });
});

export const getTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const task = await taskService.getTaskById(req.user!, getTaskId(req));
  res.json({ success: true, data: task });
});

export const createTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const input = createTaskSchema.parse(req.body);
  const task = await taskService.createTask(req.user!, input);
  res.status(201).json({
    success: true,
    message: "Task created",
    data: task,
  });
});

export const updateTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const input = updateTaskSchema.parse(req.body);
  const task = await taskService.updateTask(req.user!, getTaskId(req), input);
  res.json({
    success: true,
    message: "Task updated",
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  await taskService.deleteTask(req.user!, getTaskId(req));
  res.json({ success: true, message: "Task deleted" });
});
