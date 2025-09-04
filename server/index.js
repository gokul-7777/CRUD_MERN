//load packages
const express = require('express');
const mongoose =require('mongoose');
const cors = require('cors');

//create Express App
const app = express();
app.use(express.json());
app.use(cors());

//Database connect
mongoose.connect("mongodb://127.0.0.1:27017/BIT")
.then(()=> console.log("BIT MongooseDB connected"))
.catch(err=> console.log("Connection Error",err));

//Model+Schema
const Person=mongoose.model(
    "Person",new mongoose.Schema({ name:String, age:Number,email:String,dept:String,phone:Number,address:String}), "Students");

//Read Route

app.get("/",async(_req,res)=>{
    try{
        const people =await Person.find().sort({name:1});
        res.json(people);

    } catch{
        res.status(500).json({error:e.error});
    }
});

//Create Route
app.post("/",async(req,res)=>{
    try{
        const people= await Person.create({
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            dept:req.body.dept,
            phone:Number(req.body.phone),
            address:req.body.address,
        });
        res.status(201).json(people);
    } catch{
        res.status(400).json({error:e.message});
    }
});

app.put("/:id",async(req, res) =>
    {
    try{
        const updated= await Person.findByIdAndUpdate(
            req.params.id,
            {name:req.body.name,age:Number(req.body.age),email:req.body.email,dept:req.body.dept,phone:Number(req.body.phone),address:req.body.address},
            {new:true}
        );
            if(!updated)return res.status(404).json({error:"not founded"});
            res.json(updated);
    } catch(e)
    {
        res.status(400).json({error:e.message});
    }
    });

// Delete CRUD

app.delete("/:id",async(req,res)=>{
    try{
       const deleted= await Person.findByIdAndDelete(req.params.id);
       if(!deleted) return res.status(404).json({error:"NOt Found"});
       res.json({ok:true});
    }catch (e){
           res.status(400).json({error:e.message});
    }
  
}
)



//start server
app.listen(4000,()=> console.log("server is running in htpp://localhost:4000"));



