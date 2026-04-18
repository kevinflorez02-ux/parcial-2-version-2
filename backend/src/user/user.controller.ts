import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBody } from '@nestjs/swagger';
import { UserService } from './user.service';

@ApiTags('Usuarios')
@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Post()
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string', example: 'Kevin' },
        favoritos: {
          type: 'array',
          items: { type: 'number' },
          example: []
        }
      },
      required: ['nombre']
    }
  })
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Post(':id/favorite/:animeId')
  addFavorite(
    @Param('id') id: string,
    @Param('animeId') animeId: string
  ) {
    return this.service.addFavorite(Number(id), Number(animeId));
  }

  // 🔥 NUEVO: ELIMINAR USUARIO
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
