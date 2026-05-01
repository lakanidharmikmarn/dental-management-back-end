const passport = require("passport");

const GoogleStrategy = require("passport-google-oauth20").Strategy;

const googleProvider = () => {
  try {
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_SECRET_KEY,
          callbackURL: "http://localhost:4000/api/v1/users/google/callback",
        },
        function (accessToken, refreshToken, profile, cb) {
            console.log(profile);
            
        //   User.findOrCreate({ googleId: profile.id }, function (err, user) {
        //     return cb(err, user);
        //   });
        },
      ),
    );
  } catch (error) {
    console.log(error);
    
  }
};

module.exports = googleProvider