const express=require("express");
const app=express();

/*ROUTING ,GET POST DELETE REQUESTS
app.post("/user",(req,res)=>{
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

/*MULTIPLE ROUTES[can also make array of different routes and pass it as second parameter in app.use()]
app.use("/user",(req,res,next)=>{
    console.log("first route");
    next();
},(req,res,next)=>{
    console.log("second route");    //these functions inside app.use() are called middleware functions or middleware 
    next();
},
(req,res,next)=>{
    console.log("third route");
    res.send("routing");          //the function that actually sends the response is called route handler
}
)*/

/*MIDDLEWARES AND AUTHENTICATION
app.use("/user",(req,res,next)=>{
    console.log("admin auth is getting checked");   //can also create a separate file for middleware and import it here
    const token="xyz";
    const isAuthorized= token==="xyz";
    if(isAuthorized){
        next();
    }
    else{
        res.status(401).send("not authorized");
    }
})
app.get("/user/getalldata",(req,res)=>{
    res.send("get all data");
})
app.get("/user/deletealldata",(req,res)=>{
    res.send("delete all data");
})*/

/*ERROR HANDLING
app.get("/getalldata",(req,res)=>{
    throw new Error("jihguh");       //here we will use try catch
    res.send("data send");
})
app.use("/",(err,req,res,next)=>{    //this is error handling middleware, it should be defined after all the routes
    console.log(err.message);
    res.status(500).send("something went wrong");
})*/

app.listen(2010,()=>{
    console.log("server is running on port 2010");
}) 