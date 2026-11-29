import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {saveNote} from '../src/model.mjs';
test('blank titles are rejected without mutating the list',()=>{const notes=[];assert.throws(()=>saveNote(notes,{title:'  ',content:'a'},null,1),/title/);assert.deepEqual(notes,[]);});
test('create and edit preserve identity and do not duplicate a card',()=>{const created=saveNote([],{title:' A ',content:'one'},null,1);const edited=saveNote(created,{title:'B',content:'two'},1,2);assert.deepEqual(edited,[{id:1,title:'B',content:'two'}]);assert.equal(created[0].title,'A');});
test('editing changes only the selected note',()=>{const notes=[{id:1,title:'A',content:''},{id:2,title:'C',content:''}];assert.equal(saveNote(notes,{title:'B'},1,3)[1],notes[1]);});
test('an unknown edit cannot create a hidden duplicate',()=>{assert.throws(()=>saveNote([],{title:'B'},9,2),/không còn/);});
