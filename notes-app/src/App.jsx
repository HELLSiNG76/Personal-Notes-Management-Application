import{ useState } from 'react';
import NoteForm from './components/NoteForm';
function App(){
  return(
    <div>
      <h1>My Personal Notes</h1>
      <p>Organize your thoughts and ideas in one place.</p>
      <NoteForm />
      </div>
  );
}

export default App;