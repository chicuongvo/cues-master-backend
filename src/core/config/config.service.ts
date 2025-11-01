import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import {
  PORT,
  DATABASE_CONNECTION_STRING,
  DATABASE_CONNECTION_LIMIT,
  CORS_ORIGINS,
  APP_REQUEST_TIMEOUT,
  PATH_PREFIX,
  DEBUG_ENABLE_SWAGGER,
} from './config.properties';

export type SwaggerDocumentConfig = {
  serviceName: string;
  pathPrefix: string;
};

export type PinoConfig = {
  disablePrettyLogger: boolean;
  enableRequestBodyLog: boolean;
  enableRequestHeadersLog: boolean;
  disableHeathcheckLog: boolean;
  additionalLogRedactKeys: string[];
};

@Injectable()
export class ConfigService {
  constructor(private nestConfigService: NestConfigService) {}

  get Port(): number {
    return this.nestConfigService.get<number>(PORT) ?? 3000;
  }

  get DatabaseConnectionString(): string {
    return this.nestConfigService.get<string>(DATABASE_CONNECTION_STRING) ?? '';
  }

  get DatabaseConnectionLimit(): number {
    return this.nestConfigService.get<number>(DATABASE_CONNECTION_LIMIT) ?? 1;
  }

  get CorsOrigins(): string[] {
    const corsOrigins = this.nestConfigService.get<string>(CORS_ORIGINS);
    return corsOrigins ? corsOrigins.split(',') : [];
  }

  get AppRequestTimeout(): number {
    return this.nestConfigService.get<number>(APP_REQUEST_TIMEOUT) ?? 30000;
  }

  get PathPrefix(): string {
    return this.nestConfigService.get<string>(PATH_PREFIX) ?? '';
  }

  get EnableSwagger(): boolean {
    return this.nestConfigService.get(DEBUG_ENABLE_SWAGGER) === '1';
  }
}
