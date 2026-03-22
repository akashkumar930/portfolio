import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
    {
        institution: {
            type: String,
            required: [true, 'Institution name is required'],
            trim: true,
        },
        degree: {
            type: String,
            required: [true, 'Degree is required'],
            trim: true,
        },
        field: {
            type: String,
            default: '',
            trim: true,
        },
        startDate: {
            type: Date,
            required: [true, 'Start date is required'],
        },
        endDate: {
            type: Date,
            default: null,
        },
        description: {
            type: String,
            default: '',
        },
        type: {
            type: String,
            enum: ['education', 'experience'],
            default: 'education',
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

export default mongoose.model('Education', educationSchema);
