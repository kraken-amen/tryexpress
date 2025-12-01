const express = require("express");
const app = express();
const tab=[
    {id:1,name:"John",age:30},
    {id:2,name:"Jane",age:25},
    {id:3,name:"Bob",age:40},
];
app.use(express.json());
app.get("/", (req, res) => {
    res.send("first page add'/user'");
});

app.get("/user", (req, res) => {
    res.send(tab);
});
app.post("/user", (req, res) => {
    const findTab=tab.find((b)=>b.id===req.body.id);
    if(findTab){
        res.status(400).send("User already exists");
        return
    }
    tab.push(req.body);
    res.status(201).send("created!");
});
app.put("/user/:id", (req, res) => {
    const id= Number(req.params.id);
    const findTabIndex=tab.findIndex((b)=>b.id===id);
    if(findTabIndex===-1){
        res.status(400).send("User not found for update");
        return;
    }
    tab[findTabIndex]=req.body;
    res.send("updated");
});
app.delete("/user/:id", (req, res) => {
    const id= Number(req.params.id);
    const findTabIndex=tab.findIndex((b)=>b.id===id);
    if(findTabIndex===-1){
        res.status(400).send("User not found for delete");
        return;
    }
    tab.splice(findTabIndex,1);
    res.send("deleted");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});