const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  interestAnswers: { type: Map, of: Number, default: {} },
  skillAnswers: { type: Map, of: Number, default: {} },
  interestScore: { type: Number, default: 0 },
  skillScore: { type: Number, default: 0 },
  totalScore: { type: Number, default: 0 },
  bestCareer: { type: String, default: "" },
  careerNotes: { type: String, default: "" },
  actionPlan: { type: String, default: "" },
  learningResources: { type: [Object], default: [] },
  resourceProgress: { type: [Object], default: [] }
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);