import mongoose from "mongoose";

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true },
    location: { type: String, default: "" },
    salary: { type: String, default: "" },
    type: { type: String, default: "Full Time" },
    category: { type: String, default: "Other" },
    description: { type: String, default: "" },
    applyLink: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Job =
  mongoose.models.Job ||
  mongoose.model("Job", JobSchema);

export default Job;