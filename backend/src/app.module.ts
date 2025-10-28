import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Gasto } from './entities/gasto.entity';
import { Categoria } from './entities/categoria.entity';
import { DeudaFija } from './entities/deuda-fija.entity';
import { GastosController } from './controllers/gastos.controller';
import { CategoriasController } from './controllers/categorias.controller';
import { DeudasFijasController } from './controllers/deudas-fijas.controller';
import { GastosService } from './services/gastos.service';
import { CategoriasService } from './services/categorias.service';
import { DeudasFijasService } from './services/deudas-fijas.service';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'gastos_db',
      entities: [Gasto, Categoria, DeudaFija],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Gasto, Categoria, DeudaFija]),
  ],
  controllers: [GastosController, CategoriasController, DeudasFijasController],
  providers: [GastosService, CategoriasService, DeudasFijasService],
})
export class AppModule {}
