import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('api')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    // Registration logic here
    const createdUser = await this.authService.registerUser(registerDto);
    return createdUser;
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    // Login logic here
    const loginData = await this.authService.loginUser(loginDto);
    return loginData;
  }
}
