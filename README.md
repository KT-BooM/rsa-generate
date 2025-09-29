# RSA Encryption/Decryption API Service

A NestJS-based REST API service that provides RSA encryption and decryption functionality using public/private key pairs.

## Features

- 🔐 RSA encryption using public key
- 🔓 RSA decryption using private key
- 📝 Input validation (payload length 0-2000 characters)
- 📚 Swagger API documentation
- 🧪 Comprehensive integration tests
- ⚙️ Environment-based configuration

## Description

This service provides secure RSA encryption and decryption through RESTful API endpoints. It splits encrypted data into two parts (data1, data2) for the response format and reconstructs them during decryption.

## API Endpoints

### POST /get-encrypt-data
Encrypts a payload using RSA public key.

**Request Body:**
```json
{
  "payload": "string (0-2000 characters)"
}
```

**Response:**
```json
{
  "successful": true,
  "error_code": null,
  "data": {
    "data1": "string",
    "data2": "string"
  }
}
```

### POST /get-decrypt-data
Decrypts data using RSA private key.

**Request Body:**
```json
{
  "data1": "string",
  "data2": "string"
}
```

**Response:**
```json
{
  "successful": true,
  "error_code": null,
  "data": {
    "payload": "string"
  }
}
```

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Copy the example environment file and configure your RSA keys:
```bash
cp example.env .env
```

Edit `.env` file with your RSA public and private keys:
```env
RSA_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----
[Your RSA Public Key]
-----END PUBLIC KEY-----"

RSA_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----
[Your RSA Private Key]
-----END RSA PRIVATE KEY-----"
```

> **Note:** You can generate RSA keys using tools like [cryptotools.net/rsagen](https://cryptotools.net/rsagen) or OpenSSL.

## Running the Application

### Development Mode
```bash
# Start in watch mode
npm run start:dev
```

### Production Mode
```bash
# Build the project
npm run build

# Start production server
npm run start:prod
```

### Other Commands
```bash
# Start without watch mode
npm run start

# Debug mode
npm run start:debug
```

The application will be available at `http://localhost:3000`

## API Documentation

Once the application is running, you can access the Swagger API documentation at:
```
http://localhost:3000/docs
```

This interactive documentation allows you to:
- View all available endpoints
- Test the API directly from the browser
- See request/response schemas
- Understand parameter requirements

## Running Tests

### All Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

### Watch Mode (for development)
```bash
npm run test:watch
```

## Code Quality

### Linting
```bash
npm run lint
```

### Code Formatting
```bash
npm run format
```

## Project Structure

```
src/
├── configs/
│   ├── index.ts              # Environment configuration loader
│   └── cryptography.ts       # RSA key configuration
├── modules/
│   └── cryptography/
│       ├── controllers/       # API controllers
│       ├── services/         # Business logic
│       ├── dto/              # Data transfer objects
│       └── cryptography.module.ts
├── app.module.ts             # Main application module
└── main.ts                   # Application bootstrap

test/
└── modules/
    └── cryptography/
        └── cryptography.controller.spec.ts  # Integration tests
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RSA_PUBLIC_KEY` | RSA Public Key in PEM format | Yes |
| `RSA_PRIVATE_KEY` | RSA Private Key in PEM format | Yes |
| `PORT` | Server port (default: 3000) | No |

## License

This project is [MIT licensed](LICENSE).