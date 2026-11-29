import React, {useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {saveNote} from './model.mjs';
import './style.css';
function App(){
 const [notes,setNotes]=useState([]),[open,setOpen]=useState(false),[editingId,setEditingId]=useState(null),[title,setTitle]=useState(''),[content,setContent]=useState(''),[error,setError]=useState('');
 const nextId=useRef(1),titleInput=useRef(null);
 function edit(note){setEditingId(note?.id??null);setTitle(note?.title??'');setContent(note?.content??'');setError('');setOpen(true);requestAnimationFrame(()=>titleInput.current?.focus());}
 function save(event){event.preventDefault();try{const updated=saveNote(notes,{title,content},editingId,nextId.current);if(editingId===null)nextId.current++;setNotes(updated);setOpen(false);setError('');}catch(e){setError(e.message);titleInput.current?.focus();}}
 return <main><h1>Ghi chú</h1><p>Tạo và sửa ghi chú trong phiên làm việc này.</p><button data-testid="note-new" onClick={()=>edit(null)}>Tạo ghi chú</button>
 {open&&<form onSubmit={save} noValidate><h2>{editingId===null?'Ghi chú mới':'Sửa ghi chú'}</h2><label htmlFor="title">Tiêu đề</label><input ref={titleInput} id="title" data-testid="note-title" value={title} onChange={e=>setTitle(e.target.value)} aria-invalid={!!error} aria-describedby={error?'title-error':undefined}/><label htmlFor="content">Nội dung</label><textarea id="content" data-testid="note-content" value={content} onChange={e=>setContent(e.target.value)}/>{error&&<p id="title-error" data-testid="note-error" role="alert">{error}</p>}<button type="submit" data-testid="note-save">Lưu</button><button type="button" onClick={()=>setOpen(false)}>Hủy</button></form>}
 <section aria-label="Danh sách ghi chú">{notes.length===0&&<p>Chưa có ghi chú nào.</p>}{notes.map(note=><article key={note.id} data-testid="note-card"><h2>{note.title}</h2><p className="content">{note.content}</p><button data-testid="note-edit" onClick={()=>edit(note)}>Sửa</button></article>)}</section></main>;
}
createRoot(document.getElementById('root')).render(<App/>);
