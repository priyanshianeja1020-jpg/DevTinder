const express=require("express");
const app=express();
/*app.post("/user",(req,res)=>{
    res.send("post successfully");
})
app.get("/user",(req,res)=>{
    console.log(req.query);//http://localhost:2010/user?userid=101&password=testing,to read thhe query parameters 
    //app.get("/user/:userid",(req,res)=>{
    // console.log(req.params);   //http://localhost:2010/user/107 
    // }) for params(dynamic routing)
    res.send({firstname:'priyanshi',lastname:'aneja'});
})
app.delete("/user",(req,res)=>{
    res.send("deleted successfully");
})*/

app.use("/user",(req,res,next)=>{
    console.log("first route");
    next();
},(req,res,next)=>{
    console.log("second route");
    next();
},
(req,res,next)=>{
    console.log("third route");
    res.send("routing");
}
)

app.listen(2010,()=>{
    console.log("server is running on port 2010");
}) 