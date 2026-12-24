import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class NoteService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(noteObj: any) {
    console.log('noteObj ->', noteObj);
    const newNote = await this.prismaService.note.create({ data: noteObj });
    console.log('newNote ->', newNote)
    return newNote;
  }

  async findAll(userId: number) {
    const notes = await this.prismaService.note.findMany({ where: {userId} });
    return notes;
  }

  async findOne(id: number, userId: number ) {
    const notes = await this.prismaService.note.findFirst({ where: { userId, id } });
    return notes;
  }

  update(id: number, updateNoteDto: UpdateNoteDto) {
    return `This action updates a #${id} note`;
  }

  remove(id: number) {
    return `This action removes a #${id} note`;
  }
}
