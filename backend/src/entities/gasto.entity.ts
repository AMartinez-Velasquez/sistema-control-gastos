import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Categoria } from './categoria.entity';

@Entity()
export class Gasto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column()
  descripcion: string;

  @CreateDateColumn()
  fecha: Date;

  @ManyToOne(() => Categoria, categoria => categoria.gastos)
  categoria: Categoria;
}
