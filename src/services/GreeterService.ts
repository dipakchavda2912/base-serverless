import type { Greeting } from '../domain/Greeting';

export class GreeterService {
  greet(name: string): Greeting {
    return {
      message: `Hello, ${name}!`,
      timestamp: new Date().toISOString(),
    };
  }
}
