import express from 'express'
import contactCtrl from '../controller/Contact.controller.js'
import authCtrl from '../controller/auth.controller.js'
const router = express.Router()
router.route('/api/contacts').post(contactCtrl.create)
router.route('/api/contacts').get(authCtrl.requireSignin, authCtrl.requireAdmin, contactCtrl.list)
router.param('contactId', contactCtrl.contactByID)
router.route('/api/contacts/:contactId').get(authCtrl.requireSignin, authCtrl.requireAdmin, contactCtrl.read)
router.route('/api/contacts/:contactId').put(authCtrl.requireSignin, authCtrl.requireAdmin, contactCtrl.update)
router.route('/api/contacts/:contactId').delete(authCtrl.requireSignin, authCtrl.requireAdmin, contactCtrl.remove)
router.route('/api/contacts').delete(authCtrl.requireSignin, authCtrl.requireAdmin, contactCtrl.removeAll)
export default router