import { nanoid } from "nanoid";
import notes from "./notes.js";

export const createNote = (req, res) => {
    let { title, tags, body } = req.body;

    const id = nanoid();
    title = title || 'Untitled';
    body = body || '';
    tags = tags || [];
    const createAt = new Date().toISOString();
    const updateAt = createAt;

    const note = { id, title, tags, body, createAt, updateAt };
    notes.push(note);
    const isSuccess = notes.filter((note) => note.id === id).length > 0;

    if (isSuccess) {
        return res.status(201).json({ status: 'success', data: { noteId: id } });
    }

    return res.status(500).json({ status: 'error', message: 'Failed to create note' });
}

export const getNotes = (_, res) => {
    return res.status(200).json({
        status: 'success',
        data: { notes }
    })
}

export const getNoteById = (req, res) => {
    const { id } = req.params;
    const note = notes.find((n) => n.id === id);

    if (note) {
        return res.status(200).json({
            status: 'success',
            data: { note }
        })
    }

    return res.status(404).json({
        status: 'fail',
        message: 'note is not found',
    })
}

export const editNoteById = (req, res) => {
    const id = req.params;
    const { title, body, tags } = req.body;
    const updateAt = new Date();
    const index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes[index] = { ...notes[index], title, body, tags, updateAt };
        return res.status(201).json({
            status: 'success',
            message: 'Note updated',
        })
    }

    res.status(404).json({
        status: 'fail',
        message: 'Note is not found'
    })
}

export const deleteNoteById = (req, res) => {
    const id = req.params;

    index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes.slice(index, 1);

        return res.status(201).json({
            status: 'success',
            message: 'Note deleted',
        })
    }

    return res.status(404).json({
        status: 'fail',
        message: 'Note is not found',
    })
}