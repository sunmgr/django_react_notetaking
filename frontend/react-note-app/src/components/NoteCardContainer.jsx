
import NoteCard from "./NoteCard"
import Loader from "./Loader"

const NoteCardContainer = ({notes,loading}) => {
  return (
    <div className="container">
    <div className="note-has-grid row">
      { loading && <Loader loading = {loading}/>}
    { notes.map(note=><NoteCard note={note} key ={note.id}  />)}
      
      
    </div>
    </div>
  )
}

export default NoteCardContainer