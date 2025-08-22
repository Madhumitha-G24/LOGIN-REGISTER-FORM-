import mongoose from 'mongoose';

export const ROLES = ['admin', 'Principal', 'student', 'faculty'];

const userSchema = new mongoose.Schema(
  {
    username: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true, 
        minlength: 3, 
        maxlength: 30 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        trim: true 
    },
    password: { 
        type: String, 
        required: true 
    }, // hashed
    role: { 
        type: String, 
        enum: ROLES, 
        default: 'student' 
    }
  },
  { 
    timestamps: true 
}
);

export default mongoose.model('User', userSchema);