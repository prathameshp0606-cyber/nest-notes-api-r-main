import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from '../auth/dto/register.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaSerrvice: PrismaService) {}

  async getUserByEmail(email: string) {
    const user = await this.prismaSerrvice.user.findFirst({where : { email }});
    return user;
  }

  async createUser(registerDto: RegisterDto) {
    try {
      const createdUser = await this.prismaSerrvice.user.create({data: registerDto})
      return createdUser;
    } catch(error: any) {
      throw new ConflictException("Insert into table is failed");
    }
  }
}
