import { IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class CreateGastoDto {
  @IsNumber()
  @IsNotEmpty()
  monto: number;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsNumber()
  @IsNotEmpty()
  categoriaId: number;
}
