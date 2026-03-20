import { Document, model, Schema } from "mongoose";

export interface IUserDocument extends Document<string> {
    name: string;
    email: string;
    passwordHash: string;
    role: string;
}

const UserSchema = new Schema<IUserDocument> ({
    _id: { type: String, required: true},
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    passwordHash: { type: String, required: true},
    role: { type: String, enum: ['Student', 'Instructor', 'Admin'], default: 'Student'}
},{
    timestamps: true
});

export const UserModel = model<IUserDocument>('User', UserSchema);
