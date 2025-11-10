import mongoose from "mongoose";
const UrlSchema=new mongoose.Schema({
    OriginalURL:{
        type: String,
        required: true,
    },

    ShortID:{
        type: String,
        unique: true,
        require:true,
    },

    Clicks:{
        type: Number,
       default: 0,
    },

    lastAccess:{
        type: Date,
        default: null,
    }


},{timestamps: true})

const Url= mongoose.model("Url",UrlSchema);
export default Url;