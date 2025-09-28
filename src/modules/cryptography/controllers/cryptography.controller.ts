import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CryptographyService } from '../services/cryptography.service';
import { EncryptRequestDto, DecryptRequestDto, EncryptResponseDto, DecryptResponseDto } from '../dto/cryptography.controller.dto';

@ApiTags('cryptography')
@Controller()
export class CryptographyController {
  constructor(private readonly cryptographyService: CryptographyService) {}

  @Post('get-encrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Encrypt payload using RSA public key' })
  @ApiResponse({ status: 200, description: 'Payload encrypted successfully', type: EncryptResponseDto })
  encryptData(@Body() encryptRequest: EncryptRequestDto): EncryptResponseDto {
    try {
      const result = this.cryptographyService.encryptData(encryptRequest.payload);
      return {
        successful: true,
        error_code: null,
        data: result
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'ENCRYPTION_FAILED',
        data: null
      };
    }
  }

  @Post('get-decrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Decrypt data using RSA private key' })
  @ApiResponse({ status: 200, description: 'Data decrypted successfully', type: DecryptResponseDto })
  decryptData(@Body() decryptRequest: DecryptRequestDto): DecryptResponseDto {
    try {
      const result = this.cryptographyService.decryptData(decryptRequest.data1, decryptRequest.data2);
      return {
        successful: true,
        error_code: null,
        data: result
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'DECRYPTION_FAILED',
        data: null
      };
    }
  }
}
