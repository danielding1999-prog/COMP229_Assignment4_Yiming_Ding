import express from 'express'
import authCtrl from '../controller/auth.controller.js'
const router = express.Router()
router.route('/auth/signin').post(authCtrl.signin)
router.route('/auth/signout').get(authCtrl.signout)
router.route('/auth/signout').post(authCtrl.signout)
export default router