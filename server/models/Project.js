import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Project title is required'],
            trim: true,
        },
        slug: {
            type: String,
            required: [true, 'Slug is required'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            trim: true,
        },
        techStack: [
            {
                type: String,
                trim: true,
            },
        ],
        images: [
            {
                type: String,
            },
        ],
        thumbnail: {
            type: String,
            default: '',
        },
        liveUrl: {
            type: String,
            default: '',
        },
        repoUrl: {
            type: String,
            default: '',
        },
        caseStudy: {
            problem: { type: String, default: '' },
            process: { type: String, default: '' },
            result: { type: String, default: '' },
        },
        featured: {
            type: Boolean,
            default: false,
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
