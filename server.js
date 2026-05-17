const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const db = require("./db");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/index.html"));
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "views/register.html"));
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
});

app.get("/test", (req, res) => {
    res.sendFile(path.join(__dirname, "views/test.html"));
});

app.post("/register", (req, res) => {
    const { roll_no, password } = req.body;

    const sql = "INSERT INTO student (roll_no, password) VALUES (?, ?)";

    db.query(sql, [roll_no, password], (err, result) => {
        if (err) {
            res.send("Registration Failed");
        } else {
            res.send("Registration Successful");
        }
    });
});

app.post("/login", (req, res) => {
    const { roll_no, password } = req.body;

    const sql = "SELECT * FROM student WHERE roll_no=? AND password=?";

    db.query(sql, [roll_no, password], (err, result) => {
        if (err) {
            res.send("Error");
        } else {
            if (result.length > 0) {
                res.redirect("/test");
            } else {
                res.send("Invalid Credentials");
            }
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});