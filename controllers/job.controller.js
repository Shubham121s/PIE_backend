import Job from "../models/job.model.js";

// ✅ Create a new job posting (Admin Only)
export const createJob = async (req, res, next) => {
    try {
        const { title, jobId, description, experience, location, openings, responsibilities, requirements } = req.body;

        // Validation
        if (!title || !jobId || !description) {
            return res.status(400).json({ message: "Title, Job ID, and Description are required fields." });
        }

        // Check for duplicate Job ID
        const existingJob = await Job.findOne({ jobId });
        if (existingJob) {
            return res.status(409).json({ message: "A job with this Job ID already exists." });
        }

        const newJob = await Job.create({
            title,
            jobId,
            description,
            experience,
            location,
            openings,
            responsibilities,
            requirements
        });

        res.status(201).json({
            success: true,
            message: "Job posting created successfully!",
            data: newJob,
        });
    } catch (error) {
        next(error); // Error handling middleware ko pass karein
    }
};

// ✅ Get all job postings (Public)
export const getAllJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 }); // Naye jobs pehle
        res.status(200).json({ success: true, data: jobs });
    } catch (error) {
        next(error);
    }
};

// ✅ Get a single job by ID (Public)
export const getJobById = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.status(200).json({ success: true, data: job });
    } catch (error) {
        next(error);
    }
};

// ✅ Update a job posting (Admin Only)
export const updateJob = async (req, res, next) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } // `new: true` se updated document return hota hai
        );
        if (!updatedJob) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.status(200).json({ success: true, message: 'Job updated successfully!', data: updatedJob });
    } catch (error) {
        next(error);
    }
};

// ✅ Delete a job posting (Admin Only)
export const deleteJob = async (req, res, next) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);
        if (!deletedJob) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.status(200).json({ success: true, message: 'Job deleted successfully!' });
    } catch (error) {
        next(error);
    }
};