import { Injectable, NotFoundException } from '@nestjs/common';
import type { Project, ProjectTask } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectDto } from './dto/project.dto';
import { TaskDto } from './dto/task.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private async requireProject(projectId: number): Promise<void> {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });
    if (!project) {
      throw new NotFoundException(`Project with id ${projectId} not found`);
    }
  }

  async getProjects() {
    return await this.prisma.project.findMany({
      include: { tasks: true },
    });
  }

  async createProject(project: ProjectDto): Promise<Project> {
    return await this.prisma.project.create({
      data: {
        name: project.name,
        description: project.description ?? '',
      },
    });
  }

  async updateProject(id: number, project: ProjectDto): Promise<Project> {
    return await this.prisma.project.update({
      where: { id },
      data: {
        name: project.name,
        description: project.description ?? '',
      },
    });
  }

  async deleteProject(id: number): Promise<{ success: true; message: string }> {
    const result = await this.prisma.project.deleteMany({
      where: { id },
    });
    if (result.count === 0) {
      throw new NotFoundException();
    }
    return { success: true, message: 'Project deleted successfully.' };
  }

  async deleteAllProjects(): Promise<{
    success: true;
    message: string;
    deletedCount: number;
  }> {
    const result = await this.prisma.project.deleteMany();
    return {
      success: true,
      message:
        result.count === 0
          ? 'No projects to delete.'
          : 'All projects deleted successfully.',
      deletedCount: result.count,
    };
  }

  async createTask(projectId: number, task: TaskDto): Promise<ProjectTask> {
    await this.requireProject(projectId);
    return await this.prisma.projectTask.create({
      data: {
        name: task.name,
        description: task.description ?? '',
        projectId,
      },
    });
  }

  async getTasks(projectId: number): Promise<ProjectTask[]> {
    await this.requireProject(projectId);
    return await this.prisma.projectTask.findMany({
      where: { projectId: projectId },
    });
  }

  async updateTask(id: number, task: TaskDto): Promise<ProjectTask> {
    return await this.prisma.projectTask.update({
      where: { id },
      data: {
        name: task.name,
        description: task.description ?? '',
      },
    });
  }

  async deleteTask(id: number): Promise<{ success: true; message: string }> {
    const result = await this.prisma.projectTask.deleteMany({
      where: { id },
    });
    if (result.count === 0) {
      throw new NotFoundException();
    }
    return { success: true, message: 'Task deleted successfully.' };
  }

  async markTaskAsDone(projectId: number, id: number): Promise<ProjectTask> {
    await this.requireProject(projectId);
    const task = await this.prisma.projectTask.findFirst({
      where: { id, projectId },
    });
    if (!task) {
      throw new NotFoundException(
        `Task with id ${id} not found for this project`,
      );
    }
    return await this.prisma.projectTask.update({
      where: { id },
      data: { markDone: true },
    });
  }
}
