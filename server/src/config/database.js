const mongoose = require("mongoose")

async function connectToDb(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("connected to database")
    }
    catch(err){
        console.log("bhai databasee problem h ",err)
    }
}

module.exports=connectToDb