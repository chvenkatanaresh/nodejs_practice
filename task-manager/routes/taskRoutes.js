//const express = require('express');
//const router = express.Router();
//const Task = require('../models/Task');
//const { protect } = require('../middleware/authMiddleware');

//// Protect ALL task routes below this line
//router.use(protect);

//// @route  GET /api/tasks
//// @desc   Get all tasks for logged-in user
//router.get('/', async (req, res) => {
//    try {
//        const tasks = await Task.find({ user: req.user.id });
//        res.status(200).json(tasks);
//    } catch (error) {
//        res.status(500).json({ error: error.message });
//    }
//});

//// @route  POST /api/tasks
//// @desc   Create a new task linked to user
////router.post('/', protect, createTask);
//router.post('/', async (req, res) => {
//    try {
//        const newTask = await Task.create({
//            title: req.body.title,
//            user: req.user.id // Injected from protect middleware
//        });
//        res.status(201).json(newTask);
//    } catch (error) {
//        res.status(400).json({ error: error.message });
//    }
//});

//// @route  PUT /api/tasks/:id
//// @desc   Update a task (Ownership checked)
//router.put('/:id', async (req, res) => {
//    try {
//        let task = await Task.findById(req.params.id);
//        if (!task) return res.status(404).json({ message: 'Task not found' });

//        // Ensure logged-in user owns the task
//        if (task.user.toString() !== req.user.id) {
//            return res.status(401).json({ message: 'User not authorized' });
//        }

//        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
//            new: true,
//            runValidators: true
//        });
//        res.status(200).json(task);
//    } catch (error) {
//        res.status(400).json({ error: error.message });
//    }
//});

//// @route  DELETE /api/tasks/:id
//// @desc   Delete a task (Ownership checked)
//router.delete('/:id', async (req, res) => {
//    try {
//        const task = await Task.findById(req.params.id);
//        if (!task) return res.status(404).json({ message: 'Task not found' });

//        // Ensure logged-in user owns the task
//        if (task.user.toString() !== req.user.id) {
//            return res.status(401).json({ message: 'User not authorized' });
//        }

//        await task.deleteOne();
//        res.status(200).json({ message: 'Task removed successfully' });
//    } catch (error) {
//        res.status(500).json({ error: error.message });
//    }
//});

//module.exports = router;


const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

router.get('/', protect, getTasks);
router.post('/', protect, createTask);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);

module.exports = router;