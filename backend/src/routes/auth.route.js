import express from 'express';

const router = express.Router();


router.get('/signup', (req, res) => {
  res.send('signup endpoint');
});
// login
router.get('/login', (req, res) => {
  res.send('login endpoint');
});
// logout
router.get("/logout", (req, res) => {
  res.send('logout endpoint');
});





 export default router;

