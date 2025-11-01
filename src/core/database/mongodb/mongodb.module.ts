import { ConfigService } from '@core.config/config.service';
import { DynamicModule, Module } from '@nestjs/common';
import { ModelDefinition, MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      // eslint-disable-next-line @typescript-eslint/require-await
      useFactory: async (config: ConfigService) => ({
        uri: config.DatabaseConnectionString,
        monitorCommands: true,
        maxPoolSize: config.DatabaseConnectionLimit,
      }),
      inject: [ConfigService],
    }),
  ],
})
export class MongoDbModule {
  static forFeature(models: ModelDefinition[]): DynamicModule {
    return MongooseModule.forFeature(models);
  }
}
