import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class InputDTO {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsString()
  chatId?: string;
}

export class OutputDTO {
  reply: string;
  chatId: string;
}
