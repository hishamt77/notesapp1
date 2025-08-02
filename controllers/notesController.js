import notesModel from "../models/notesModel.js";
import mongoose from "mongoose";


// to add note
const addNote = async (req, res) => {

    const usersId = req.body.userId
    const notesContent = req.body.content
    if (!usersId || !notesContent) {
        return res.status(400).json({ message: "userId and content required" });
    }

    const note = await notesModel.create(
        {
            userId: usersId,
            content: notesContent
        }
    );
    res.status(201).json({ message: "Note added", note });
};

// to get notes
const getNotes = async (req, res) => {
    const usersId = req.body.userId; 

    if (!usersId) {
        return res.status(400).json({ message: "userId required" });
    }

    const notes = await notesModel.find({ userId:usersId });
    res.json(notes);
};

// to delete notes

const deleteNote = async (req, res) => {
    const userId = req.query.userId;
    const id = req.params.id;

    const note = await notesModel.findById(id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }
    await notesModel.findByIdAndDelete(id);
    res.json({ message: "Note deleted" });
};



export {addNote,getNotes,deleteNote}