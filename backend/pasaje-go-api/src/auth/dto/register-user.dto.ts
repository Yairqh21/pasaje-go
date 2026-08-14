import { IsEmail, IsOptional, IsString, MinLength, IsIn } from 'class-validator';

export class RegisterUserDto {
  @IsString()
  @MinLength(3, { message: 'El nombre de usuario debe tener al menos 3 caracteres' })
  username: string;

  @IsEmail({}, { message: 'El correo debe ser válido' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;

  @IsString()
  @IsOptional()
  @IsIn(['pasajero', 'admin', 'chofer'])
  role?: string;
}
