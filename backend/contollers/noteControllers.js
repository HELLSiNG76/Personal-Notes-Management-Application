const Note = require('../models/Note');

const createNote = async (req, res) =>{
    try{ 
        const{title, description} = req.body;

        const newNote = new Note({
            title,
            description
        });
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};
const getNotes = async (req, res) =>{
    try{
        const notes = await Note.find();
        res.status(200).json(notes);
    }
    catch (error){
        res.status(500).json({
            message: error.message
        });
    }
};
const updateNote = async (req,res) =>{
    try{
        const { id } = req.params;
        const { title,description } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            {title,description},
            {
                returnDocument: 'after',
                runValidators: true
            }
        );
        if(!updatedNote){
            return res.status(404).json({message: "Note not found"});
    }
    else{
        res.status(200).json(updatedNote);
    }
}
catch(error){
    res.status(500).json({
        message: error.message
    });
}
};

const deleteNote = async (req, res)=>{
    try{
        const { id } = req.params;
        const deletedNote = await Note.findByIdAndDelete(id);
         
        if(!deletedNote){
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted Successfuly",
            deletedNote
        });
    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};
module.exports = {createNote, getNotes, updateNote, deleteNote};