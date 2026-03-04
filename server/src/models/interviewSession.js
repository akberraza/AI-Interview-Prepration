const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: {type: String,},
    answer : {type:String, required: true},
    score: {type: Number},
    feedback: {type: String}
});

const interviewSessionSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    jobRole: String,
    experiencelevel: String,
    question: [questionSchema],
    overallScore: Number
},{timestamps: true});

module.exports = mongoose.model("InterviewSession", interviewSessionSchema);