import mongoose, {
  type InferSchemaType,
  type Model,
  type Schema,
} from "mongoose";

/** Reuses the compiled model after a hot reload instead of throwing. */
export function defineModel<S extends Schema>(name: string, schema: S) {
  type M = Model<InferSchemaType<S>>;
  return (
    (mongoose.models[name] as unknown as M) ??
    (mongoose.model(name, schema) as unknown as M)
  );
}

/** On every model whose documents appear on the site. */
export const contentFields = {
  isPublished: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
};

export const requiredString = {
  type: String,
  required: true,
  trim: true,
} as const;
export const uniqueString = { ...requiredString, unique: true } as const;
