import { Schema, model, type Document } from 'mongoose';

export interface IUser {
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface IUserDocument extends IUser, Document {}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const User = model<IUserDocument>('User', userSchema);
