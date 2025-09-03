const User = require("../models/user");
const passport = require("passport");
require("dotenv").config();
const JwtStrategy = require('passport-jwt').Strategy,
    ExtractJwt = require('passport-jwt').ExtractJwt;
const opts = {}
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.TOKEN_SECRET_KEY;
passport.use(new JwtStrategy(opts, async (jwt_payload, done)=> {
    try {
        const user = await User.findOne({_id: jwt_payload.id});
        if (user) {
            return done(null, user);
        } else {
            return done(null, false);
        }
    } catch (error) {
        return done(err, false);
    }
}));