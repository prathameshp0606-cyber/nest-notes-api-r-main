import { Module } from '@nestjs/common';
import { NoteService } from './note.service.js';
import { NoteController } from './note.controller.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [NoteController],
  providers: [NoteService, JwtService, PrismaService],
})
export class NoteModule {}
