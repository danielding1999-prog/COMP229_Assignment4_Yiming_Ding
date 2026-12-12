import express from 'express'
import educationCtrl from '../controller/Education.controller.js'
import authCtrl from '../controller/auth.controller.js'
const router = express.Router()
router.route('/api/educations').post(authCtrl.requireSignin, authCtrl.requireAdmin, educationCtrl.create)
router.route('/api/educations').get(educationCtrl.list)
router.param('educationId', educationCtrl.educationByID)
router.route('/api/educations/:educationId').get(educationCtrl.read)
router.route('/api/educations/:educationId').put(authCtrl.requireSignin, authCtrl.requireAdmin, educationCtrl.update)
router.route('/api/educations/:educationId').delete(authCtrl.requireSignin, authCtrl.requireAdmin, educationCtrl.remove)
router.route('/api/educations').delete(authCtrl.requireSignin, authCtrl.requireAdmin, educationCtrl.removeAll)
export default router