import { Module } from '@nestjs/common';
import { CryptographyController } from './controllers/cryptography.controller';
import { CryptographyService } from './services/cryptography.service';

@Module({
  imports: [],
  controllers: [CryptographyController],
  providers: [CryptographyService],
})
export class CryptographyModule {}
