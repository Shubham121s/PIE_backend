import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    jobId: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    experience: {
        type: String
    },
    location: {
        type: String
    },
    openings: {
        type: Number
    },
    responsibilities: [String],
    requirements: [String]
}, { timestamps: true });


const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);

export default Job;