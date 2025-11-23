import mongoose, { Schema, Model } from 'mongoose';

export interface IUser {
    email: string;
    walletAddress?: string;
    createdAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            index: true,
            lowercase: true,
            trim: true,
        },
        walletAddress: {
            type: String,
            default: null,
            index: true,
        },
        createdAt: {
            type: Date,
            default: () => new Date(),
        },
    },
    { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
