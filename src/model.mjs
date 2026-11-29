export function saveNote(notes, draft, editingId, nextId) {
  if (typeof draft.title !== 'string' || !draft.title.trim()) throw Error('Tiêu đề (title) là bắt buộc.');
  const title = draft.title.trim();
  const content = typeof draft.content === 'string' ? draft.content : '';
  if (editingId === null) return [...notes, { id: nextId, title, content }];
  if (!notes.some(note => note.id === editingId)) throw Error('Ghi chú cần sửa không còn tồn tại.');
  return notes.map(note => note.id === editingId ? { ...note, title, content } : note);
}
