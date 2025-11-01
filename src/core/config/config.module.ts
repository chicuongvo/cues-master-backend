import { Global, Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import {
  PORT,
  DATABASE_CONNECTION_STRING,
  DATABASE_CONNECTION_LIMIT,
  CORS_ORIGINS,
  APP_REQUEST_TIMEOUT,
  PATH_PREFIX,
  DEBUG_ENABLE_SWAGGER,
} from './config.properties';
import { ConfigService } from './config.service';

@Global()
@Module({
  imports: [
    NestConfigModule.forRoot({
      validationSchema: Joi.object({
        [PORT]: Joi.number().port().required(),
        [DATABASE_CONNECTION_STRING]: Joi.string().required(),
        [DATABASE_CONNECTION_LIMIT]: Joi.number().required(),
        [CORS_ORIGINS]: Joi.string(),
        [APP_REQUEST_TIMEOUT]: Joi.number().required(),
        [PATH_PREFIX]: Joi.string().required(),
        [DEBUG_ENABLE_SWAGGER]: Joi.string().valid('0', '1').required(),
      }),
    }),
  ],
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
