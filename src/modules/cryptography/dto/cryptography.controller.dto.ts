import { IsString, IsNotEmpty, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EncryptRequestDto {
  @ApiProperty({
    description: 'The payload to encrypt',
    minLength: 0,
    maxLength: 2000,
    example: 'Hello, this is a test message!'
  })
  @IsString()
  @IsNotEmpty()
  @Length(0, 2000)
  payload: string;
}

export class DecryptRequestDto {
  @ApiProperty({
    description: 'First part of encrypted data',
    example: 'encrypted_data_part_1'
  })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({
    description: 'Second part of encrypted data',
    example: 'encrypted_data_part_2'
  })
  @IsString()
  @IsNotEmpty()
  data2: string;
}

export class EncryptResponseDataDto {
  @ApiProperty({
    description: 'First part of encrypted data',
    example: 'encrypted_data_part_1'
  })
  data1: string;

  @ApiProperty({
    description: 'Second part of encrypted data',
    example: 'encrypted_data_part_2'
  })
  data2: string;
}

export class DecryptResponseDataDto {
  @ApiProperty({
    description: 'Decrypted payload',
    example: 'Hello, this is a test message!'
  })
  payload: string;
}

export class EncryptResponseDto {
  @ApiProperty({
    description: 'Whether the operation was successful',
    example: true
  })
  successful: boolean;

  @ApiProperty({
    description: 'Error code if operation failed',
    example: null,
    nullable: true
  })
  error_code: string | null;

  @ApiProperty({
    description: 'Encrypted data if successful',
    type: EncryptResponseDataDto,
    nullable: true
  })
  data: EncryptResponseDataDto | null;
}

export class DecryptResponseDto {
  @ApiProperty({
    description: 'Whether the operation was successful',
    example: true
  })
  successful: boolean;

  @ApiProperty({
    description: 'Error code if operation failed',
    example: null,
    nullable: true
  })
  error_code: string | null;

  @ApiProperty({
    description: 'Decrypted data if successful',
    type: DecryptResponseDataDto,
    nullable: true
  })
  data: DecryptResponseDataDto | null;
}