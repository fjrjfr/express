const express = require("express")
const path = require("path");
const app = express()


app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 6 = Saturday
    const hour = now.getHours();

    if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
        res.send("<h1>Sorry, we are only open Monday to Friday from 9am to 5pm.</h1>");
    } else {
        next();
    }
});


app.get("/", (req,res)=>{
    res.sendFile(__dirname+('/index.html'))
})

app.get("/style.css", (req,res)=>{
    res.sendFile(__dirname+('/style.css'))
})

app.get("/services", (req, res) => {
    res.sendFile(path.join(__dirname, "services.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "contact.html"));
});


const port=5000

app.listen(port, () => console.log(`my server is running on port ${port}`));