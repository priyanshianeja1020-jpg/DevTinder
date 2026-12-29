const express=require("express");
const app=express();
app.post("/user",(req,res)=>{
    res.send("post successfully");
})
app.get("/user",(req,res)=>{
    res.send({firstname:'priyanshi',lastname:'aneja'});
})
app.delete("/user",(req,res)=>{
    res.send("deleted successfully");
})

app.listen(2010,()=>{
    console.log("server is running on port 2010");
}) 