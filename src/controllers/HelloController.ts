import { GreeterService } from '../services/GreeterService';
import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import type { Greeting } from '../domain/Greeting';

export class HelloController {
  private greeter: GreeterService;

  constructor(greeter?: GreeterService) {
    this.greeter = greeter ?? new GreeterService();
  }

  async sayHello(event: APIGatewayProxyEventV2): Promise<Greeting> {
    const name = event.queryStringParameters?.name ?? 'World';
    return this.greeter.greet(name);
  }
}
