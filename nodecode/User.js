import mongoose from "mongoose";
import mongooseSequence from "mongoose-sequence";



const AutoIncrement = mongooseSequence(mongoose);
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

userSchema.plugin(AutoIncrement, { inc_field: "userId" });

const User = mongoose.model("User", userSchema);

// Insert user → auto userId generated
//await User.create({ name: "Alice", email: "alice@test.com" });

await mongoose.connection.close();

export { User };
