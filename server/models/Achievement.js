import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Achievement title is required'],
            trim: true,
        },
        issuer: {
            type: String,
            default: '',
            trim: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        description: {
            type: String,
            default: '',
        },
        icon: {
            type: String,
            default: 'trophy',
        },
        link: {
            type: String,
            default: '',
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

export default mongoose.model('Achievement', achievementSchema);
