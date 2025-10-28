import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { DeudasFijasService } from '../services/deudas-fijas.service';
import { CreateDeudaFijaDto } from '../dto/deuda-fija.dto';

@Controller('deudas-fijas')
export class DeudasFijasController {
  constructor(private readonly deudasFijasService: DeudasFijasService) {}

  @Post()
  create(@Body() createDeudaFijaDto: CreateDeudaFijaDto) {
    return this.deudasFijasService.create(createDeudaFijaDto);
  }

  @Get()
  findAll() {
    return this.deudasFijasService.findAll();
  }

  @Patch(':id/toggle')
  toggle(@Param('id') id: string) {
    return this.deudasFijasService.toggle(+id);
  }
}
