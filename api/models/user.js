const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    verified: {
        type: Boolean,
        default: false
    },
    verificationToken: String,
    addresses: [{
        name: String,
        mobileno: String,
        houseno: String,
        street: String,
        landmark: String,
        city: String,
        country: String,
        postalCode: String  // Fixed casing for consistency
    }],
    orders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order"
    }],
    createdAt: {  // Fixed typo: creatAt -> createdAt
        type: Date,  // Fixed typo: typr -> type
        default: Date.now,
    },
});

const User = mongoose.model("User", userSchema);
module.exports = User;  // Fixed typo: model.exports -> module.exports