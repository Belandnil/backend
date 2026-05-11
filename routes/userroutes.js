const express = require("express");
const router = express.Router();

const UserController = require("../controller/usercontroller");

router.post("/users/add", UserController.createUser);
router.get("/users/all", UserController.getAllUsers);
router.get("/users/:id", UserController.getUserById);
router.put("/users/:id", UserController.updateUser);
router.delete("/users/:id", UserController.deleteUser);

module.exports = router;