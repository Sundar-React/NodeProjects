const mongoose = require("mongoose");

const AutoIncrement = require("mongoose-sequence")(mongoose);

const employeeSchema = new mongoose.Schema({
  id: { type: String, require: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
});
//employeeSchema.plugin(AutoIncrement, { inc_field: "id" });
module.exports = mongoose.model("employee", employeeSchema);
