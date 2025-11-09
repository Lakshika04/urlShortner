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
       
    }


},{timestamps: true})

const Url= mongoose.model("Url",UrlSchema);
export default Url;