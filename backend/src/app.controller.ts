import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): object {
    return {
      message: '🚀 Smart Task Manager API is running!',
      endpoints: {
        register: 'POST /auth/register',
        login: 'POST /auth/login',
        profile: 'POST /auth/profile',
      },
      timestamp: new Date().toISOString(),
    };
  }
}
