const express = require('express');
const router = express.Router();

const { createNote,getNotes,updateNote,deleteNote } = require('../contollers/noteControllers');


router.post('/create',createNote);
router.get('/get',getNotes);
router.put('/update/:id',updateNote);
router.delete('/delete/:id',deleteNote);

module.exports = router;