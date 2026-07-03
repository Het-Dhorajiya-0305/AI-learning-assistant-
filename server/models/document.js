import mongoose from "mongoose";

const documentSchema=new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title:{
        type: String,
        required: [true, "Please provide a title for the document"],
        trim: true
    },
    fileName:{
        type: String,
        required:true
    },
    filePath:{
        type: String,
        required:true
    },
    fileSize:{
        type: String,
        required:true
    },
    extractedText:{
        type: String,
        default: ""
    },
    chunks:[{
        content:{
            type: String,
            required: true
        },
        pageNumber:{
            type: Number,
            required: true
        },
        chunkNumber:{
            type: Number,
            required: true
        }
    }],
    uploadedAt:{
        type: Date,
        default: Date.now
    },
    lastAccessedAt:{
        type: Date,
        default: null
    },
    status:{
        type: String,
        enum: ["processing", "ready", "error"],
        default: "processing"
    },

},{timestamps:true});

documentSchema.index({ userId: 1, uploadedAt: -1 }, { unique: true });

const Document=mongoose.model("Document", documentSchema);

export default Document;