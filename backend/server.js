const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

// app.get("/students", (req, res) => {
//     const sql = "select * from students";
//     db.query(sql,(err,result)=>{
//         if(err){
//             return res.json({
//                 message:"Error occured",
//                 error:err
//             });
//         }
//         res.json(result);
//     });
// });
app.get("/students/:id/:name", (req, res) => {
    const id = req.params.id;
    const name = req.params.name;
    const sql = "select * from student where id=? and name = ?";
    db.query(sql,[id,name],(err,result)=>{
        if(err){
            return res.json({
                message:"Error occured",
                error1:err
            });
        }
        res.json(result);
    });
});

app.post("/students",(req,res)=>{
    const { name, branch } = req.body;

    const sql = "INSERT INTO students(name,branch) VALUES (?,?)";

    db.query(sql,[name,branch],(err,result)=>{

        if(err){
            return res.json({
                message:"Error occurred",
                error: err
            });
        }

        res.json({
            message:"Student added successfully",
            insertedId: result.insertId
        });

    });
});

//put
app.put("/students/:id", (req, res) => {

    const { id } = req.params;
    const { name, branch } = req.body;

    const sql = "UPDATE students SET name = ?, branch = ? WHERE id = ?";

    db.query(sql, [name, branch, id], (err, result) => {

        if (err) {
            return res.json({
                message: "Error occurred",
                error: err
            });
        }

        res.json({
            message: "Student updated successfully"
        });

    });

});
// DELETE
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.json({
                message: "Error occurred",
                error: err
            });
        }

        // optional: check if any row was deleted
        if (result.affectedRows === 0) {
            return res.json({
                message: "No student found with this ID"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    });
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
