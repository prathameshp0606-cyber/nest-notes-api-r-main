import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { NoteService } from './note.service.js';
import { CreateNoteDto } from './dto/create-note.dto.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { User } from '../user/user.decorator.js';

@Controller('api/notes')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Post()
  @UseGuards(AuthGuard)
  async create(@User() user: any,  @Body() createNoteDto: CreateNoteDto) {

    const createdNote = await this.noteService.create({
      ...createNoteDto,
      userId: +user.sub,
    });
    return {
      message: 'Note is created successfully',
      data: createdNote,
    }
  }

  @Get()
  @UseGuards(AuthGuard)
  async findAll(@User() user: any) {
    const notes = await this.noteService.findAll(+user.sub);
    return {
      message: 'Notes are fetched successfully',
      data: notes,
    }
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(@Param('id') id: string, @User() user: any) {
    const note = await this.noteService.findOne(+id, +user.sub);
    return {
      message: 'Note is fetched successfully',
      data: note,
    }
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto) {
    return this.noteService.update(+id, updateNoteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.noteService.remove(+id);
  }
}
