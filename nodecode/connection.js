import mongoose from "mongoose";

export const connectMongoDb = (url) => mongoose.connect(url);

export default connectMongoDb;
