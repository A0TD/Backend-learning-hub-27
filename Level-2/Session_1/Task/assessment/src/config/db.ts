import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  // TODO: connect with mongoose, log success
  // TODO: on failure log the error and exit the process (process.exit(1))
  //throw new Error("Not implemented");
  const MONGO_URI = process.env.MONGO_URI as string;
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Database connected successfully.");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};
