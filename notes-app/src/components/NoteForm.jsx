import {useState, useEffect} from 'react';
import axios from 'axios';
function NoteForm(){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [notes, setNotes] = useState([]);
    const [editId, setEditId] = useState(null);
    useEffect(()=>{
        async function fetchNotes(){
            try{
                const response = await axios.get(
                'http://localhost:5000/api/notes/get'
                );

                setNotes(response.data);


            }
            catch(err){
                console.log('Error fetching notes: ', err);
            }
        }
        fetchNotes();
    },[]);
    async function addNote() {
    if (!title.trim()) {
        alert('Please enter a title for the note.');
        return;
    }

    try {
        const response = await axios.post(
            'http://localhost:5000/api/notes/create',
            {
                title: title.trim(),
                description: description.trim()
            }
        );

        // Add the database response to React state
        setNotes(prevNotes => [...prevNotes, response.data]);

        setTitle('');
        setDescription('');

    } catch (err) {
        console.log('Error creating note:', err);
    }
}
    async function deleteNote(id) {
    try {
        await axios.delete(
            `http://localhost:5000/api/notes/delete/${id}`
        );

        setNotes(prevNotes =>
            prevNotes.filter(note => note._id !== id)
        );

    } catch (err) {
        console.log('Error deleting note:', err);
    }
}
    function editNote(note){
        setTitle(note.title);
        setDescription(note.description);
        setEditId(note._id);
    }
    async function updateNote() {
    if (!title.trim()) {
        alert('Please enter a title for the note.');
        return;
    }

    try {
        const response = await axios.put(
            `http://localhost:5000/api/notes/update/${editId}`,
            {
                title: title.trim(),
                description: description.trim()
            }
        );

        setNotes(prevNotes =>
            prevNotes.map(note =>
                note._id === editId ? response.data : note
            )
        );

        setTitle('');
        setDescription('');
        setEditId(null);

    } catch (err) {
        console.log('Error updating note:', err);
    }
}
return(
    <div>
        <h2>Create a Note</h2>
        <div>
        <input 
        type="text" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder = "Title" 
        style ={{marginBottom: '10px',width: '100%'}}
        />
        <textarea 
        value={description}
        onChange={(e) =>setDescription(e.target.value)}
        placeholder = "Write your note here" 
        style ={{marginBottom: '10px',width: '100%'}}></textarea>
        </div>
        <p>Title: {title}</p>
        <p>Description: {description}</p>
        <button onClick={editId?updateNote:addNote}>{editId ? "UpdateNote" : "Add Note"}</button>
        <h2>My Notes</h2>
           { notes.map((note)=>(
            <div key={note._id}>
                <h3>{note.title}</h3>
                <p>{note.description}</p>
                <button onClick={()=> editNote(note)}>Edit</button>
                <button onClick={() =>deleteNote(note._id)}>
                Delete
                </button>
            </div>
        ))}
    </div>
);
}

export default NoteForm;