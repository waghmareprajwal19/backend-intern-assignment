import { prisma } from "../../config/database";
import { AppError } from "../../utils/AppError";
import { JwtPayload } from "../../utils/jwt";
import {
  CreateTaskInput,
  TaskQueryInput,
  UpdateTaskInput,
} from "./task.validation";

export async function listTasks(user: JwtPayload, query: TaskQueryInput) {
  const where = {
    ...(user.role === "ADMIN" ? {} : { userId: user.userId }),
    ...(query.status ? { status: query.status } : {}),
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: "insensitive" as const } },
            {
              description: {
                contains: query.search,
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {}),
  };

  const skip = (query.page - 1) * query.limit;

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: query.limit,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    }),
    prisma.task.count({ where }),
  ]);

  return {
    tasks,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function getTaskById(user: JwtPayload, taskId: string) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
  });

  if (!task) {
    throw new AppError(404, "Task not found", "NOT_FOUND");
  }

  if (user.role !== "ADMIN" && task.userId !== user.userId) {
    throw new AppError(403, "You do not have access to this task", "FORBIDDEN");
  }

  return task;
}

export async function createTask(user: JwtPayload, input: CreateTaskInput) {
  return prisma.task.create({
    data: {
      title: input.title,
      description: input.description,
      status: input.status ?? "PENDING",
      userId: user.userId,
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function updateTask(
  user: JwtPayload,
  taskId: string,
  input: UpdateTaskInput
) {
  await getTaskById(user, taskId);

  return prisma.task.update({
    where: { id: taskId },
    data: input,
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function deleteTask(user: JwtPayload, taskId: string) {
  await getTaskById(user, taskId);
  await prisma.task.delete({ where: { id: taskId } });
}

export async function adminDeleteAnyTask(taskId: string) {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) {
    throw new AppError(404, "Task not found", "NOT_FOUND");
  }
  await prisma.task.delete({ where: { id: taskId } });
}
