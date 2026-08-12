const express = require('express');
const router = express.Router();

let tasks = [
    { id: 1, title: 'تعلم Docker', completed: false },
    { id: 2, title: 'تعلم Nginx', completed: false },
    { id: 3, title: 'تعلم Git', completed: true },
];

router.get('/', (req, res) => {
    res.json(tasks);
});

router.post('/', (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ message: 'Task not found' });
    task.title = req.body.title || task.title;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;
    res.json(task);
});

router.delete('/:id', (req, res) => {
    tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
    res.json({ message: 'Task deleted' });
});

module.exports = router;