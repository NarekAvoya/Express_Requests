const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
const port = 3000;

app.use(express.json());

let users = [];

app.post("/users", async (req, res) => {
    const { id, username, name, surname, age, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
        id,
        username,
        name,
        surname,
        age,
        password: hashedPassword
    };

    users.push(user);

    res.status(201).json({
        message: "User added",
        user: {
            id: user.id,
            username: user.username,
            name: user.name,
            surname: user.surname,
            age: user.age
        }
    });
});

app.get("/users", (req, res) => {
    res.json(users.map(user => ({
        id: user.id,
        username: user.username,
        name: user.name,
        surname: user.surname,
        age: user.age
    })));
});

app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json({
        id: user.id,
        username: user.username,
        name: user.name,
        surname: user.surname,
        age: user.age
    });
});

app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const userExists = users.some(user => user.id === id);

    if (!userExists) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users = users.filter(user => user.id !== id);

    res.status(200).json({
        message: "Successfully deleted"
    });
});

app.patch("/users/:id",(req,res)=>{
    const userId = Number(req.params.id)
    const user = users.find(user => user.id == userId)

    if(!user){
        res.status(400).json({
            message:"User not found"
        })
    }

    else if(req.username){
        user.username = req.body.name
    }
    else if(req.name){
        user.name = req.body.name
    }
    else if(req.surname){
        user.surname = req.body.surname
    }
    else if(req.age){
        user.age = req.body.age
    }
    else if(req.password){
        user.password = req.body.password
    }
    else{
        res.status(400).json({
            message:"unknown parametr to change"
        })
    }
})


app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
