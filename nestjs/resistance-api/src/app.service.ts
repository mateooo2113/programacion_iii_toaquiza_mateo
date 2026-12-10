import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Mateoo!';
  }

  getHealth() {
  return{
    service: 'resistance-api',
    autor : 'Mateo Toaquiza',
    version: '0.0.1'
  };
  }

}

