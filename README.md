# Serverless + Node.js + TypeScript (OOP) — Minimal Skeleton (serverless.yml)

This is the **YAML-based** Serverless Framework skeleton for AWS Lambda using Node.js + TypeScript with a simple OOP layering.

## Quick Start

```bash
# 1) Install dependencies
npm i -D serverless serverless-esbuild serverless-offline typescript @types/aws-lambda

# 2) Start local dev
npm run dev
# Then open: http://localhost:3000/hello?name=Dipak

# 3) Deploy to AWS
npm run deploy
```

## Structure
```
serverless-nodejs-ts-oop-yml-skeleton/
├─ serverless.yml
├─ package.json
├─ tsconfig.json
├─ .gitignore
└─ src/
   ├─ domain/
   │  └─ Greeting.ts
   ├─ services/
   │  └─ GreeterService.ts
   ├─ controllers/
   │  └─ HelloController.ts
   └─ handlers/
      └─ http.ts
```

## Endpoint
- **GET** `/hello?name=YourName`
- Returns JSON with message and timestamp.
