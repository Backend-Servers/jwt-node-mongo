const router = require("express").Router();
const { homeRoute, getAllUsers, getUserByEmail,
     deleteUserByEmail, updateUserById,
      saveNewUser, loginWithEmailPass, 
      goToProfile} = require("../controllers/users.controller");
const passport = require("passport");
router.use(passport.initialize());
require("../config/passport");

//HOME ROUTE
router.get("/", homeRoute );

//GET ALL USERS
router.get("/api/users", getAllUsers);
//SAVE NEW USER
router.post("/api/users/new", saveNewUser);
//PROFILE ROUTE
router.get("/api/users/profile",
     passport.authenticate('jwt', { session: false }),
    goToProfile
);
//NO GET ROUTES WILL WORK BELOW THIS, CAUSE EVERYTHING WILL BE TREATED AS /:EMAIL AFTER THIS
//GET USER BY EMAIL
router.get("/api/users/:email", getUserByEmail);
//UPDATE USER BY EMAIL
router.patch("/api/users/update/:email", updateUserById);
//DELETE USER BY EMAIL
router.delete("/api/users/delete/:email", deleteUserByEmail);
//LOGIN
router.post("/api/users/login", loginWithEmailPass);



module.exports = router;