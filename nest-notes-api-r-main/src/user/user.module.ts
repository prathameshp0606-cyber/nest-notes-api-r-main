import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';

@Module({
  providers: [UserService, ConfigService, PrismaService],
  exports: [UserService],
})
export class UserModule {}
