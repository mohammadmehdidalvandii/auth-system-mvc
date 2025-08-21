const express = require('express');
const userController = require('../controller/users.controller');
const router = express.Router();

router.post('/register', userController.register);

router.post('/login', userController.login)

router.get('/users' , userController.getAllUser)

module.exports = router