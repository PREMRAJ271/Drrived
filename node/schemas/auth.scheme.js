const mongoose = require("mongoose");
const registerScheme = mongoose.Schema({
    
    user_type: {
        type: String,
        required: true
    },
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },   
    user_email: {
        type: String,
        required: true
    },
    user_phone: {
        type: String,
        required: true
    }, 
    email_verified: {
        type: String,
        required: true
    },
    phone_verified: {
        type: String,
        required: true
    },
    email_communication: {
        type: String,
        required: true
    },
    two_factor_auth: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    pincode: {
        type: String,
        required: true
    },
    country_name: {
        type: String,
        required: true
    }
});

const Register = mongoose.model('Register', registerScheme)
module.exports = Register;