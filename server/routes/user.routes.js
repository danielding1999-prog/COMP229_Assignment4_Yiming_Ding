import express from 'express';
import userCtrl from '../controller/User.controller.js';
import authCtrl from '../controller/auth.controller.js';

const router = express.Router();

router.param('userId', userCtrl.userByID);
router.post('/api/users', userCtrl.create);
router.get('/api/users', authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.list);
router.delete('/api/users', authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.removeAll);
router.get('/api/users/:userId', authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.read);
router.put('/api/users/:userId', authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update);
router.delete('/api/users/:userId', authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.remove);

export default router;
