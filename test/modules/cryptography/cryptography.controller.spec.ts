import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { CryptographyController } from '../../../src/modules/cryptography/controllers/cryptography.controller';
import { CryptographyService } from '../../../src/modules/cryptography/services/cryptography.service';

describe('CryptographyController (Integration)', () => {
  let app: INestApplication;
  let cryptographyService: CryptographyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CryptographyController],
      providers: [CryptographyService],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    
    cryptographyService = module.get<CryptographyService>(CryptographyService);
    
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('POST /get-encrypt-data', () => {
    it('should encrypt payload successfully', async () => {
      const payload = 'Hello, this is a test message!';
      
      const response = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload })
        .expect(200);

      expect(response.body).toHaveProperty('successful', true);
      expect(response.body).toHaveProperty('error_code', null);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('data1');
      expect(response.body.data).toHaveProperty('data2');
      expect(typeof response.body.data.data1).toBe('string');
      expect(typeof response.body.data.data2).toBe('string');
      expect(response.body.data.data1.length).toBeGreaterThan(0);
      expect(response.body.data.data2.length).toBeGreaterThan(0);
    });

    it('should return error for payload exceeding 2000 characters', async () => {
      const longPayload = 'a'.repeat(2001);
      
      const response = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload: longPayload })
        .expect(400);

      expect(response.body.message).toContain('payload must be shorter than or equal to 2000 characters');
    });

    it('should return error for empty payload', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload: '' })
        .expect(400);

      expect(response.body.message).toContain('payload should not be empty');
    });

    it('should return error for missing payload', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({})
        .expect(400);

      expect(response.body.message).toContain('payload should not be empty');
    });

    it('should return error for non-string payload', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload: 123 })
        .expect(400);

      expect(response.body.message).toContain('payload must be a string');
    });
  });

  describe('POST /get-decrypt-data', () => {
    it('should decrypt data successfully', async () => {
      const originalPayload = 'Hello, this is a test message!';
      
      const encryptResult = cryptographyService.encryptData(originalPayload);
      
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({
          data1: encryptResult.data1,
          data2: encryptResult.data2
        })
        .expect(200);

      expect(response.body).toHaveProperty('successful', true);
      expect(response.body).toHaveProperty('error_code', null);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('payload', originalPayload);
    });

    it('should return error for invalid encrypted data', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({
          data1: 'invalid_data',
          data2: 'invalid_data'
        })
        .expect(200);

      expect(response.body).toHaveProperty('successful', false);
      expect(response.body).toHaveProperty('error_code', 'DECRYPTION_FAILED');
      expect(response.body).toHaveProperty('data', null);
    });

    it('should return error for missing data1', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data2: 'some_data' })
        .expect(400);

      expect(response.body.message).toContain('data1 should not be empty');
    });

    it('should return error for missing data2', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data1: 'some_data' })
        .expect(400);

      expect(response.body.message).toContain('data2 should not be empty');
    });

    it('should return error for empty data1', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data1: '', data2: 'some_data' })
        .expect(400);

      expect(response.body.message).toContain('data1 should not be empty');
    });

    it('should return error for empty data2', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data1: 'some_data', data2: '' })
        .expect(400);

      expect(response.body.message).toContain('data2 should not be empty');
    });

    it('should return error for non-string data1', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data1: 123, data2: 'some_data' })
        .expect(400);

      expect(response.body.message).toContain('data1 must be a string');
    });

    it('should return error for non-string data2', async () => {
      const response = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({ data1: 'some_data', data2: 123 })
        .expect(400);

      expect(response.body.message).toContain('data2 must be a string');
    });
  });

  describe('Full encryption/decryption cycle', () => {
    it('should successfully encrypt and decrypt various payloads', async () => {
      const testPayloads = [
        'Simple text',
        'Text with special chars: !@#$%^&*()',
        'Text with unicode: =� Hello World! -�',
        'A'.repeat(1000),
        '{"json": "object", "number": 123}',
        'Multi\nline\ntext\nwith\ntabs\t\tand\nspaces   ',
      ];

      for (const originalPayload of testPayloads) {
        const encryptResponse = await request(app.getHttpServer())
          .post('/get-encrypt-data')
          .send({ payload: originalPayload })
          .expect(200);

        expect(encryptResponse.body.successful).toBe(true);
        expect(encryptResponse.body.data).toBeDefined();

        const decryptResponse = await request(app.getHttpServer())
          .post('/get-decrypt-data')
          .send({
            data1: encryptResponse.body.data.data1,
            data2: encryptResponse.body.data.data2
          })
          .expect(200);

        expect(decryptResponse.body.successful).toBe(true);
        expect(decryptResponse.body.data.payload).toBe(originalPayload);
      }
    });

    it('should produce different encrypted data for the same payload', async () => {
      const payload = 'Same payload';
      
      const response1 = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload })
        .expect(200);

      const response2 = await request(app.getHttpServer())
        .post('/get-encrypt-data')
        .send({ payload })
        .expect(200);

      expect(response1.body.data.data1).not.toBe(response2.body.data.data1);
      expect(response1.body.data.data2).not.toBe(response2.body.data.data2);

      const decrypt1 = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({
          data1: response1.body.data.data1,
          data2: response1.body.data.data2
        })
        .expect(200);

      const decrypt2 = await request(app.getHttpServer())
        .post('/get-decrypt-data')
        .send({
          data1: response2.body.data.data1,
          data2: response2.body.data.data2
        })
        .expect(200);

      expect(decrypt1.body.data.payload).toBe(payload);
      expect(decrypt2.body.data.payload).toBe(payload);
    });
  });
});