const express = require('express');

const app = express();

app.use("/",(req,res)=>{
    res.send('Hello form first server');
});
app.use("/test" ,(req,res)=>{
    res.send('Suprise Test!!!!!!');
});


app.listen(3000,()=>{
   console.log("server started successfully");
}) 