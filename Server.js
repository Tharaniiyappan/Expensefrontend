const express = require("express")
const mongoose= require("mongoose")
const cors = require("cors");
const Expense=require("./models/Expense");
const app=express()
const PORT=3333;
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb+srv://tharaniei23_db_user:ExpenseTracker@cluster0.3zbe4oo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("connect to MongoDB");
})
.catch((error)=>{
    console.log(error)
})
app.get("/",(req,res)=>{
    res.send("Expense Tracker");
});

app.post("/expenses", async (req, res) => {
    try {
        const { title, amount } = req.body;
        const expense = new Expense({ title, amount });
        await expense.save();
        res.json(expense);
    } catch (error) {
        res.json({ error: error.message });
    }
});


app.get("/expenses",async (req,res)=>{
    try {
        const expenses=await Expense.find();
        res.json(expenses);
    } catch (error) {
        res.json({error:error.message});
    }
})

app.delete("/expenses/:id",async(req,res)=>{
    try {
        const {id}=req.params;
        const deletedExpense=await Expense.findByIdAndDelete(id);
        if(!deletedExpense){
            return res.json({error:"expense not found"});
        }
        res.json({message:"expense deleted successfully",deletedExpense});
    } catch (error) {
        res.json({error:error.message});
    }
})

app.listen (PORT,()=>{
    console.log(`server is running on port ${PORT}`)
});