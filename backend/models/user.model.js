// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     name:{
//         type:String,
//         required:true,
//         trim:true
//     },
//     email:{
//         type:String,
//         required:true,
//         unique:true,
//         trim:true
//     },
//     password:{
//         type:String,
//         required:true
//     },
//     role:{
//         type:String,
//         enum:['user','admin'],
//         default:'user'
//     },
//     isVerified:{
//         type:Boolean,
//         default:false
//     },
//     otp:{
//         type: String,
//         default: null
//     },
//     otpExpires:{
//         type: Date,
//         default: null
//     }
// }, {timestamps: true})


// const User = mongoose.model('User', userSchema);

// export default User;



import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    fullname: {
        type: String,
        trim: true,
        default: ''
    },
    landmark: {
        type: String,
        trim: true,
        default: ''
    },
    village: {
        type: String,
        trim: true,
        default: ''
    },
    post: {
        type: String,
        trim: true,
        default: ''
    },
    district: {
        type: String,
        trim: true,
        default: ''
    },
    state: {
        type: String,
        trim: true,
        default: ''
    },
    pinCode: {
        type: String,
        trim: true,
        default: ''
    },
    phoneNumber: {
        type: String,
        trim: true,
        default: ''
    }
}, { _id: false });

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String,
        default: null
    },
    otpExpires: {
        type: Date,
        default: null
    },

    // Profile information
    phoneNumber: {
        type: String,
        trim: true,
        default: ''
    },

    // Saved delivery address
    address: {
        type: addressSchema,
        default: () => ({})
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;