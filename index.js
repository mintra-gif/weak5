const express = require('express');
const app = express();
const port = 3020;
app.use(express.json());

let todos = [
{ "id": 1, "task": "ทำการบ้าน", "completed": false },
{ "id": 2, "task": "ออกกำลังกาย", "completed": true }
];

app.get('/todos',(req , res) => {
    res.json(todos);
});

app.post('/todos',(req,res) => {
    let newTodo = {
        id : todos.length + 1,
        task: req.body.task,
        completed : req.body.completed,

    };
    todos.push(newTodo);
    res.json(newTodo);
})

app.get('/todos/:id',(req , res) => {
    const id = req.params.id;
    let findT = todos.findIndex((e) => e.id == id);
    if(findT == -1) res.send("ไม่พบบันทึกงานที่ระบุ");
    res.json(todos[findT])
});
 app.put('/todos/:id',(req , res) =>)

app.listen(port, () => {
    console.log("Server Starting on post" , port);
});

