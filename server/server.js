require("dotenv").config();
const app= require("./src/app");
const connectToDb = require("./src/config/database")

const startServer=async ()=>{
    try{
        await connectToDb();
        app.listen(process.env.PORT,()=>{
            console.log(`app is running on port ${process.env.PORT}`)
        })
    }
    catch(err){
        console.log("are bhai kya kr rha thik se kr",err)
    }
}

startServer();