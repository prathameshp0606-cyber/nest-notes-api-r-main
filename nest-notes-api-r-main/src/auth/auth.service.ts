import { ConflictException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { UserService } from '../user/user.service.js';
import { PasswordHasher } from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {

  private readonly logger = new Logger(AuthService.name);
  constructor(
    private readonly userService: UserService,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService,
  ) {}
  
  async registerUser(registerDto: RegisterDto) {
    const user = await this.userService.getUserByEmail(registerDto.email);
    if (user) {
      throw new ConflictException('Email is already taken')
    }
    const hashedPassword = await this.passwordHasher.hash(registerDto.password);
    this.logger.log(`hashedPassword ->${hashedPassword}`)
    const createdUser = await this.userService.createUser({
      ...registerDto,
      password: hashedPassword,
    })
    const payload = { sub: createdUser.id, email: createdUser.email };
    const accessToken = await this.jwtService.signAsync(payload)
    this.logger.log(`User is created successfully ->${createdUser.id}`)
    return {
      message: "User is created successfully",
      access_token: accessToken,
    };
  }

  async loginUser(loginDto: LoginDto) {
    const user = await this.userService.getUserByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Email or Password is not correct');
    }

    const isValidUser = await this.passwordHasher.verify(loginDto.password, user.password);
    this.logger.log(`isValidUser -> ${isValidUser}`)
    
    if (!isValidUser) {
      throw new UnauthorizedException('Email or Password is not correct');
    }

    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload)
    this.logger.log(`User logged in successfully -> ${user.id}`)
    return {
      message: "User logged in successfully",
      access_token: accessToken,
    };
  }
}
