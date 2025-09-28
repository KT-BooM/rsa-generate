import { Injectable } from '@nestjs/common';
import { publicEncrypt, privateDecrypt } from 'crypto';
import { cryptographyConfig } from '../../../configs';

@Injectable()
export class CryptographyService {

  encryptData(payload: string): { data1: string; data2: string } {
    try {
      const buffer = Buffer.from(payload, 'utf8');
      const encrypted = publicEncrypt(cryptographyConfig.publicKey, buffer);
      const encryptedBase64 = encrypted.toString('base64');
      
      const midpoint = Math.ceil(encryptedBase64.length / 2);
      const data1 = encryptedBase64.substring(0, midpoint);
      const data2 = encryptedBase64.substring(midpoint);
      
      return { data1, data2 };
    } catch (error) {
        console.log(error)
      throw new Error('Encryption failed');
    }
  }

  decryptData(data1: string, data2: string): { payload: string } {
    try {
      const encryptedBase64 = data1 + data2;
      const encrypted = Buffer.from(encryptedBase64, 'base64');
      const decrypted = privateDecrypt(cryptographyConfig.privateKey, encrypted);
      const payload = decrypted.toString('utf8');
      
      return { payload };
    } catch (error) {
      throw new Error('Decryption failed');
    }
  }
}
