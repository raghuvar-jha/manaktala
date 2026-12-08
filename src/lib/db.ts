import mongoose from "mongoose";

// Kept on globalThis so dev hot reloads and warm serverless instances reuse it.
const cache = globalThis as typeof globalThis & {
  mongooseConnection?: Promise<typeof mongoose>;
};

export function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  cache.mongooseConnection ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 8000 })
    .catch((error) => {
      cache.mongooseConnection = undefined; // let the next request retry
      throw error;
    });
  return cache.mongooseConnection;
}
