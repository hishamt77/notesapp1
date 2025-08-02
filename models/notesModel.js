
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
   
  },
  content: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const notesModel = mongoose.model("Note", noteSchema);
export default notesModel;
