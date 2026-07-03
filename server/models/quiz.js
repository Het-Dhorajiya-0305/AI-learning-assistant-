import mongoose from "mongoose";

const quizeSchema = new mongoose.schema({
    userId: {
        type: mongoose.schema.types.objectId,
        ref: "User",
        required: true
    },
    documentId: {
        type: mongoose.schema.types.objectId,
        ref: "Document",
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    score: {
        type: Number,
        required: true
    },
    questions: [{
        question: {
            type: String,
            required: true
        },
        options: [{
            type: [String],
            required: true,
            validate: [array => array.length === 4, "Options must contain exactly 4 items"]
        }],
        correctAnswer: {
            type: String,
            required: true
        },
        explaination: {
            type: String,
            defualt: ""
        },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            required: true
        }
    }],
    userAnswers: [{
        questionId: {
            type: Number,
            required: true
        },
        selectedOption: {
            type: String,
            required: true
        },
        isCorrect: {
            type: Boolean,
            required: true
        },
        answeredAt: {
            type: Date,
            default: Date.now
        }
    }],
    score: {
        type: Number,
        default: 0
    },
    totalQuestions: {
        type: Number,
        default: 0
    },
    completedAt: {
        type: Date,
        default: null
    }

},{timestamps:true});


quizeSchema.index({ userId: 1, documentId: 1 });

const Quiz = mongoose.model("Quiz", quizeSchema);

export default Quiz;