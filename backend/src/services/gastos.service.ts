import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gasto } from '../entities/gasto.entity';
import { Categoria } from '../entities/categoria.entity';
import { CreateGastoDto } from '../dto/gasto.dto';

@Injectable()
export class GastosService {
  constructor(
    @InjectRepository(Gasto)
    private gastosRepository: Repository<Gasto>,
    @InjectRepository(Categoria)
    private categoriasRepository: Repository<Categoria>,
  ) {}

  async create(createGastoDto: CreateGastoDto) {
    const categoria = await this.categoriasRepository.findOne({
      where: { id: createGastoDto.categoriaId }
    });
    
    const gasto = this.gastosRepository.create({
      ...createGastoDto,
      categoria
    });
    
    return this.gastosRepository.save(gasto);
  }

  async findAll(mes?: string, año?: string) {
    const query = this.gastosRepository.createQueryBuilder('gasto')
      .leftJoinAndSelect('gasto.categoria', 'categoria');

    if (mes && año) {
      query.where('EXTRACT(MONTH FROM gasto.fecha) = :mes', { mes })
           .andWhere('EXTRACT(YEAR FROM gasto.fecha) = :año', { año });
    }

    return query.orderBy('gasto.fecha', 'DESC').getMany();
  }

  async getReporte(mes?: string, año?: string) {
    const gastos = await this.findAll(mes, año);
    
    const totalGastos = gastos.reduce((sum, gasto) => sum + Number(gasto.monto), 0);
    
    const gastosPorCategoria = gastos.reduce((acc, gasto) => {
      const categoria = gasto.categoria.nombre;
      acc[categoria] = (acc[categoria] || 0) + Number(gasto.monto);
      return acc;
    }, {});

    return {
      totalGastos,
      gastosPorCategoria,
      cantidadGastos: gastos.length,
      periodo: mes && año ? `${mes}/${año}` : 'Todos'
    };
  }
}
