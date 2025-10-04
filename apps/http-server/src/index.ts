import express from "express"

const app = express();

app.get("/",(req,res)=>{
    res.send("This is home Page")
})


app.listen(3001)