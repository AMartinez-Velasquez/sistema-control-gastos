import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class DeudaFija {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column()
  fechaVencimiento: number; // día del mes

  @Column({ default: true })
  activa: boolean;
}
