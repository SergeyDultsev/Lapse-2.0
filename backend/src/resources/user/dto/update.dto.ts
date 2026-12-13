import {
  IsEmail,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Match } from '@common/decorators/match.decorator';

export class UpdateDto {
  @IsString()
  @IsOptional()
  username?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @IsString()
  @Length(8)
  @Match('password', {
    message: 'The password and repeat password must match.',
  })
  repeatPassword?: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  bio?: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;
}
