import dotenv from 'dotenv';
import helmet from 'helmet';

if (!process.env.ENV) dotenv.config();

import { NestFactory } from '@nestjs/core';

// import { ConfigService } from '@core.config/config.service';
import { AppModule } from './app.module';
import { ConfigService } from '@core.config/config.service';

export default async function (modules: any[]) {
  const app = await NestFactory.create(AppModule.register(modules));

  const { Port, CorsOrigins, PathPrefix, EnableSwagger } =
    app.get(ConfigService);

  app.setGlobalPrefix(PathPrefix);
  if (CorsOrigins.length) {
    app.enableCors({
      origin: CorsOrigins,
      optionsSuccessStatus: 200,
    });
  }
  app.use(helmet());

  await app.listen(Port, () => {
    console.log(`Listening on port ${Port}...`);
  });
}
