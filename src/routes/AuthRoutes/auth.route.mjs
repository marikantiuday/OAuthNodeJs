import express from 'express';
import AuthController from '../../controllers/Auth.controller.mjs';
import passport from 'passport';

const AuthRouter = express.Router();

AuthRouter.post('/register', AuthController.register);
AuthRouter.post('/login', AuthController.login);
AuthRouter.post("/logout", AuthController.logout);
AuthRouter.get("/test", AuthController.test);
AuthRouter.post('/refresh', AuthController.refresh);



AuthRouter.get("/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
        accessType: "offline",
        prompt: "consent"
    })
);

AuthRouter.get("/google/callback",
  passport.authenticate("google", { failureRedirect: "/error", session: true }),
  (req, res) => {
    res.redirect("/v1/auth/profile");
  }
);


AuthRouter.get("/profile", (req, res) => {
    if (!req.isAuthenticated()) return res.redirect("/");
    res.json({
        name: req.user.name,
        email: req.user.email,
        // avatar: req.user.avatar
    });
});

AuthRouter.get("/logout", (req, res) => {
    req.logout(() => { });
    req.session.destroy(() => res.redirect("/"));
});

export default AuthRouter;