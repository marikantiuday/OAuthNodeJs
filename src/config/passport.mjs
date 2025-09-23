import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { encrypt } from "../utils/crypto.mjs";
import OAuthUser from "../models/Users/OAuthUser.model.mjs";

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "http://localhost:4005/v1/auth/google/callback"
},
async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails?.[0]?.value || null;
    const full_name = profile.displayName || null;

    let user = await OAuthUser.findOne({ where: { email } });

    if (!user) {
      user = await OAuthUser.create({
        email,
        full_name,
        mobile: null, // optional
        user_type: 0,
        status: 1,
        role: 0,
        isValid: 0,
        accessToken: accessToken || null,
        refreshToken: refreshToken ? encrypt(refreshToken) : null
      });
    } else {
      user.accessToken = accessToken || null;
      if (refreshToken) user.refreshToken = encrypt(refreshToken);
      await user.save();
    }

    done(null, user);
  } catch (err) {
    console.error("OAuth error:", err);
    done(err);
  }
}));

// --- Important: Serialize / Deserialize ---
passport.serializeUser((user, done) => {
  // Ensure user.id exists
  if (!user.id) return done(new Error("User ID not found for serialization"));
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await OAuthUser.findByPk(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export default passport;
