import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeudaFija } from '../entities/deuda-fija.entity';
import { CreateDeudaFijaDto } from '../dto/deuda-fija.dto';

@Injectable()
export class DeudasFijasService {
  constructor(
    @InjectRepository(DeudaFija)
    private deudasFijasRepository: Repository<DeudaFija>,
  ) {}

  create(createDeudaFijaDto: CreateDeudaFijaDto) {
    const deudaFija = this.deudasFijasRepository.create(createDeudaFijaDto);
    return this.deudasFijasRepository.save(deudaFija);
  }

  findAll() {
    return this.deudasFijasRepository.find();
  }

  async toggle(id: number) {
    const deuda = await this.deudasFijasRepository.findOne({ where: { id } });
    deuda.activa = !deuda.activa;
    return this.deudasFijasRepository.save(deuda);
  }
}
