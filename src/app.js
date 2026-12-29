const express=require("express");
const app=express();
app.use("/home",(req, res) => {
    res.send("hello home");
})
app.use("/test",(req, res) => {
    res.send("hello ");
})
app.use((req,res)=>{
    res.send("hello world");
})

app.listen(2010,()=>{
    console.log("server is running on port 2010");
}) 