import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectDto } from './dto/project.dto';
import { TaskDto } from './dto/task.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}
  @Get()
  getProjects() {
    return this.projectsService.getProjects();
  }

  @Post()
  createProject(@Body() project: ProjectDto) {
    return this.projectsService.createProject(project);
  }

  @Put(':id')
  updateProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() project: ProjectDto,
  ) {
    return this.projectsService.updateProject(id, project);
  }

  @Delete('all')
  deleteAllProjects() {
    return this.projectsService.deleteAllProjects();
  }

  @Delete(':id')
  deleteProject(@Param('id', ParseIntPipe) id: number) {
    return this.projectsService.deleteProject(id);
  }

  @Post(':projectId/tasks/:id/done')
  markTaskAsDone(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.projectsService.markTaskAsDone(projectId, id);
  }

  @Post(':projectId/tasks')
  createTask(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() task: TaskDto,
  ) {
    return this.projectsService.createTask(projectId, task);
  }

  @Get(':projectId/tasks')
  getTasks(@Param('projectId', ParseIntPipe) projectId: number) {
    return this.projectsService.getTasks(projectId);
  }

  @Put(':projectId/tasks/:id')
  updateTask(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() task: TaskDto,
  ) {
    return this.projectsService.updateTask(id, task);
  }

  @Delete(':projectId/tasks/:id')
  deleteTask(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.projectsService.deleteTask(id);
  }
}
