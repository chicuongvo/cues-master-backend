import { ConfigModule } from '@core.config/config.module';
import { DynamicModule, Module } from '@nestjs/common';

@Module({})
export class AppModule {
  static register(modules: any[]): DynamicModule {
    return {
      module: AppModule,
      // eslint-disable-next-line
      imports: [ConfigModule, ...modules],
    };
  }
}
