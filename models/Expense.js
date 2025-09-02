const mongoose=require("mongoose");
const expenseschema = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
})
module.exports=mongoose.model("Expense",expenseschema);