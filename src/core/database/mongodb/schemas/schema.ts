import { Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';

export class Schema {
  @Prop({
    type: Types.UUID,
  })
  _id: string;

  @Prop({
    type: Date,
  })
  created_at: Date | null;

  @Prop({ type: String })
  created_by: string;

  @Prop({ type: Date })
  modified_at: Date | null;

  @Prop({ type: String })
  modified_by: string;

  @Prop({ type: Date })
  deleted_at: Date | null;

  @Prop({ type: String })
  deleted_by: string;

  @Prop({ type: Number, default: 0, select: false })
  __v?: number;
}
