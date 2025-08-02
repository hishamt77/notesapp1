import express from "express"
import connectDB from "./connectDB.js";
import dotenv from "dotenv";
import { loginUser, registerUser } from "./controllers/userController.js";
import { addNote, deleteNote, getNotes } from "./controllers/notesController.js";
dotenv.config();
const app=express();
const port=3000;
app.use(express.json())

app.get ('/',(req,res)=>{
    res.send("main page")
})
// for registration
app.post('/register',registerUser)
// for login
app.post('/login',loginUser)

// to get,add and delete notes
app.post('/addnote', addNote);
app.post('/getnote', getNotes);
app.delete('/deletenote/:id', deleteNote);
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
});