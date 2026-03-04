import express from 'express'
import { createNote, getNotes, getNoteById, editNoteById, deleteNoteById } from './controller.js'

const router = express.Router()

router.post('/notes', createNote)
router.get('/notes', getNotes)
router.get('/note/:id', getNoteById)
router.put('/note/:id', editNoteById)
router.delete('/note/:id', deleteNoteById)

export default router;