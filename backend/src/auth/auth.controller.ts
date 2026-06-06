import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('api/v1')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login/access-token')
  async login(@Body() body: any) {
    const email = body.username || body.email;
    const password = body.password;

    const user = await this.authService.validateUser(email, password);
    if (!user) {
      throw new UnauthorizedException('Incorrect email or password');
    }
    if (!user.isActive) {
      throw new UnauthorizedException('Inactive user');
    }
    return this.authService.login(user);
  }
}
