import { Prop } from '@nestjs/mongoose';
import { Schema } from './schema';

export class ApiSchema extends Schema {
  @Prop({
    type: Date,
    select: false,
  })
  declare created_at: Date;

  @Prop({ type: String, select: false })
  declare created_by: string;

  @Prop({ type: Date, select: false })
  declare modified_at: Date;

  @Prop({ type: Date, select: false })
  declare deleted_at: Date;
}
