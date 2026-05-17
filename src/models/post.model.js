import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true
    }
}, {timestamps: true})

export const postModel = mongoose.model("post", postSchema)