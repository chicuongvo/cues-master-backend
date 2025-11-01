/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/require-await */
import { ApiEntity } from '@common.entity/api.entity';
import { ReadOptionsDeleted } from '@common.valueObject/query-filter.value-object';
import { FilterQuery, Model, UpdateQuery } from 'mongoose';
import { Schema as BaseSchema } from './schemas/schema';

export type RepositoryType = 'api' | 'cms';

export type SchemaWithId<Schema> = {
  id: string;
} & Schema;

export type MapEntity<Entity, Schema> = (entity: Entity) => Schema;

export type MapDoc<Entity, Schema> = (doc: Schema) => Entity;

export class MongoDBRepository<Entity, Schema extends BaseSchema> {
  constructor(
    protected model: Model<Schema>,
    private toDoc: MapEntity<Entity, Schema>,
    private toEntity: MapDoc<Entity, Schema>,
  ) {}

  static parseDeleted(deleted: ReadOptionsDeleted): FilterQuery<BaseSchema> {
    switch (deleted) {
      case 'none':
        return { deleted_at: null };
      case 'is':
        return { deleted_at: { $ne: null } };
      default:
        return {};
    }
  }

  static schemaBaseProps(entity: ApiEntity): BaseSchema {
    return {
      _id: entity.id,
      created_at: null,
      created_by: '',
      modified_at: null,
      modified_by: '',
      deleted_at: null,
      deleted_by: '',
    };
  }

  static apiEntityBaseProps(doc: BaseSchema): ApiEntity {
    return {
      id: doc._id,
    };
  }

  async create(entity: Entity): Promise<void> {
    new this.model(this.toDoc(entity)).save();
  }

  async read(filter: FilterQuery<Schema>): Promise<Entity[]> {
    const docs = await this.model.find(filter).exec();
    return docs.map((doc) => this.toEntity(doc));
  }

  async readOne(filter: FilterQuery<Schema>): Promise<Entity | null> {
    const doc = await this.model.findOne(filter).exec();
    if (doc) {
      return this.toEntity(doc);
    }
    return null;
  }

  async readFirstEntities(
    filter: FilterQuery<Schema>,
    limit: number,
  ): Promise<Entity[]> {
    return this.readEntities(filter, limit, 1);
  }

  async readLastEntities(
    filter: FilterQuery<Schema>,
    limit: number,
  ): Promise<Entity[]> {
    return this.readEntities(filter, limit, -1);
  }

  async update(
    id: string,
    props: Partial<Schema>,
    actor: string,
  ): Promise<void> {
    this.model.findByIdAndUpdate(id, this.makeUpdateProps(props, actor)).exec();
  }

  async updateBy(
    filter: FilterQuery<Schema>,
    props: Partial<Schema>,
    actor: string,
  ): Promise<void> {
    this.model.updateMany(filter, this.makeUpdateProps(props, actor)).exec();
  }

  async delete(id: string, actor: string): Promise<void> {
    this.model.findByIdAndUpdate(id, this.makeDeleteProps(actor)).exec();
  }

  async deleteBy(filter: FilterQuery<Schema>, actor: string): Promise<void> {
    this.model.updateMany(filter, this.makeDeleteProps(actor)).exec();
  }

  async hardDelete(id: string): Promise<void> {
    this.model.findByIdAndDelete(id);
  }

  async hardDeleteBy(filter: FilterQuery<Schema>): Promise<void> {
    this.model.deleteMany(filter);
  }

  async restore(id: string, actor: string): Promise<void> {
    this.model.findByIdAndUpdate(id, this.makeRestoreProps(actor)).exec();
  }

  async restoreBy(filter: FilterQuery<Schema>, actor: string): Promise<void> {
    this.model.updateMany(filter, this.makeRestoreProps(actor)).exec();
  }

  async createOrUpdate(
    filter: FilterQuery<Schema>,
    props: Partial<Schema>,
    actor: string,
  ): Promise<void> {
    this.model
      .updateOne(filter, this.makeUpdateProps(props, actor), {
        upsert: true,
      })
      .exec();
  }

  private async readEntities(
    filter: FilterQuery<Schema>,
    limit: number,
    order: number,
  ): Promise<Entity[]> {
    const docs = await this.model
      .find(filter)
      .limit(limit)
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      .sort({ created_at: order, _id: order } as any)
      .exec();
    return docs.map((doc) => this.toEntity(doc));
  }

  private makeUpdateProps(
    props: UpdateQuery<Schema>,
    actor: string,
  ): UpdateQuery<Schema> {
    return {
      ...props,
      modified_at: new Date(),
      modified_by: actor,
    };
  }

  private makeDeleteProps(actor: string): UpdateQuery<Schema> {
    return {
      created_at: null,
      created_by: '',
      modified_at: null,
      modified_by: '',
      deleted_at: new Date(),
      deleted_by: actor || '',
    };
  }

  private makeRestoreProps(actor: string): UpdateQuery<Schema> {
    return {
      deleted_at: null,
      deleted_by: '',
      created_at: new Date(),
      created_by: actor || '',
    };
  }
}
