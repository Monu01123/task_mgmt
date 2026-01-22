import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { taskSchema, updateTaskSchema } from '../utils/validation';

export const getTasks = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  const { page = 1, limit = 10, status, search } = req.query;
  
  const skip = (Number(page) - 1) * Number(limit);
  
  const where: any = { userId };
  if (status) where.status = status;
  if (search) where.title = { contains: String(search) };

  try {
    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy: { createdAt: 'desc' },
    });
    
    const total = await prisma.task.count({ where });
    
    res.json({ tasks, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  try {
    const { title, description } = taskSchema.parse(req.body);
    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId: userId!,
      },
    });
    res.status(201).json(task);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Error creating task' });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  const { id } = req.params;
  try {
    const data = updateTaskSchema.parse(req.body);
    const task = await prisma.task.findUnique({ where: { id: Number(id) } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const updatedTask = await prisma.task.update({
      where: { id: Number(id) },
      data,
    });
    res.json(updatedTask);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Error updating task' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  const { id } = req.params;
  try {
    const task = await prisma.task.findUnique({ where: { id: Number(id) } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await prisma.task.delete({ where: { id: Number(id) } });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting task' });
  }
};
