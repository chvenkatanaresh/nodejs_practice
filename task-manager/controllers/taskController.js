const Task = require('../models/Task');

const getTasks = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const filter = {};

        if (req.query.completed) {
            filter.completed = req.query.completed === 'true';
        }

        if (req.query.search) {
            filter.title = {
                $regex: req.query.search,
                $options: 'i'
            };
        }

        const sort = {};

        if (req.query.sortby) {
            sort[req.query.sortby] =
                req.query.sortorder === 'desc' ? -1 : 1;
        }

        const tasks = await Task.find(filter)
            .skip(skip)
            .sort(sort)
            .limit(limit);

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTask = async (req, res) => {
    const { title } = req.body;
    try {
        const newTask = await Task.create({
            title: title,
            user: req.user.id // Injected from protect middleware
        });
        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,          // Return the updated document
                runValidators: true // Validate before updating
            }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Ensure logged-in user owns the task
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await task.deleteOne();
        res.status(200).json({ message: 'Task removed successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};






//const express = require('express');
//const router = express.Router();
//const Task = require('../models/Task');
//const { protect } = require('../middleware/authMiddleware');

//// Protect ALL task routes below this line
//router.use(protect);

//// @route  GET /api/tasks
//// @desc   Get all tasks for logged-in user
//const getTasks = async (req, res) => {
//    try {
//        const tasks = await Task.find({ user: req.user.id });
//        res.status(200).json(tasks);
//    } catch (error) {
//        res.status(500).json({ error: error.message });
//    }
//}
////router.get('/', async (req, res) => {
////    try {
////        const tasks = await Task.find({ user: req.user.id });
////        res.status(200).json(tasks);
////    } catch (error) {
////        res.status(500).json({ error: error.message });
////    }
////});

//// @route  POST /api/tasks
//// @desc   Create a new task linked to user
////router.post('/', protect, createTask);

////// Register User
////const createTask = async (req, res) => {
////    const { title } = req.body;
////    try {
////        const newTask = await Task.create({
////            title: title,
////            user: req.user.id // Injected from protect middleware
////        });
////        res.status(201).json(newTask);
////    } catch (error) {
////        res.status(400).json({ error: error.message });
////    }
////}
////router.post('/', async (req, res) => {
////    try {
////        const newTask = await Task.create({
////            title: req.body.title,
////            user: req.user.id // Injected from protect middleware
////        });
////        res.status(201).json(newTask);
////    } catch (error) {
////        res.status(400).json({ error: error.message });
////    }
////});

//// @route  PUT /api/tasks/:id
//// @desc   Update a task (Ownership checked)
////router.put('/:id', async (req, res) => {
////    try {
////        let task = await Task.findById(req.params.id);
////        if (!task) return res.status(404).json({ message: 'Task not found' });

////        // Ensure logged-in user owns the task
////        if (task.user.toString() !== req.user.id) {
////            return res.status(401).json({ message: 'User not authorized' });
////        }

////        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
////            new: true,
////            runValidators: true
////        });
////        res.status(200).json(task);
////    } catch (error) {
////        res.status(400).json({ error: error.message });
////    }
////});

////// @route  DELETE /api/tasks/:id
////// @desc   Delete a task (Ownership checked)
////router.delete('/:id', async (req, res) => {
////    try {
////        const task = await Task.findById(req.params.id);
////        if (!task) return res.status(404).json({ message: 'Task not found' });

////        // Ensure logged-in user owns the task
////        if (task.user.toString() !== req.user.id) {
////            return res.status(401).json({ message: 'User not authorized' });
////        }

////        await task.deleteOne();
////        res.status(200).json({ message: 'Task removed successfully' });
////    } catch (error) {
////        res.status(500).json({ error: error.message });
////    }
////});

//module.exports = {
//    getTasks
//};