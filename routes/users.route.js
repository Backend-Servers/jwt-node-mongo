const { homeRoute, getAllUsers, getUserByEmail, deleteUserByEmail, updateUserById, saveNewUser, loginUser, loginWithEmailPass } = require("../controllers/users.controller");

const router = require("express").Router();

//HOME ROUTE
router.get("/", homeRoute );

//GET ALL USERS
router.get("/api/users", getAllUsers);
//SAVE NEW USER
router.post("/api/users/new", saveNewUser);
//GET USER BY EMAIL
router.get("/api/users/:email", getUserByEmail);
//UPDATE USER BY EMAIL
router.patch("/api/users/update/:email", updateUserById);
//DELETE USER BY EMAIL
router.delete("/api/users/delete/:email", deleteUserByEmail);
//LOGIN
router.post("/api/users/login", loginWithEmailPass);

module.exports = router;