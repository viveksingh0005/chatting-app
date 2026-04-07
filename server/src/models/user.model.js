const mongoose = require("mongoose")

const userSchema =new mongoose.Schema({
    username:{
        type:String,
        required:[true,"naam likh bhai"],
        trim :true
    },
    email:{
        type:String,
        required:[true,"Bhai dusram email use kr isse nhi hoga"],
        lowercase:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:[true,"password glt h bhai"]
    }
},{
    timestamps:true
})

const userModel = mongoose.model("users",userSchema);
module.exports =userModel;