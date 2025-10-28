import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { GastosService } from '../services/gastos.service';
import { CreateGastoDto } from '../dto/gasto.dto';

@Controller('gastos')
export class GastosController {
  constructor(private readonly gastosService: GastosService) {}

  @Post()
  create(@Body() createGastoDto: CreateGastoDto) {
    return this.gastosService.create(createGastoDto);
  }

  @Get()
  findAll(@Query('mes') mes?: string, @Query('año') año?: string) {
    return this.gastosService.findAll(mes, año);
  }

  @Get('reporte')
  getReporte(@Query('mes') mes?: string, @Query('año') año?: string) {
    return this.gastosService.getReporte(mes, año);
  }
}
