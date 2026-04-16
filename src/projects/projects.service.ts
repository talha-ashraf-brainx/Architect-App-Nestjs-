import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  getProjects() {
    return [
      {
        id: 1,
        name: 'Project 1',
        description: 'Description 1',
      },
    ];
  }
}
