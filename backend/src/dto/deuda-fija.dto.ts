import { IsString, IsNumber, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export class CreateDeudaFijaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  monto: number;

  @IsNumber()
  @IsNotEmpty()
  fechaVencimiento: number;

  @IsBoolean()
  @IsOptional()
  activa?: boolean;
}
