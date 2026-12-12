import express from 'express'
import projectCtrl from '../controller/Project.controller.js'
import authCtrl from '../controller/auth.controller.js'
const router = express.Router()
router.route('/api/projects')
  .post(authCtrl.requireSignin, authCtrl.requireAdmin, projectCtrl.create)
.get(projectCtrl.list)
.delete(authCtrl.requireSignin, authCtrl.requireAdmin, projectCtrl.removeAll)

router.route('/api/projects/:projectId')
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, projectCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, projectCtrl.remove)
router.param('projectId', projectCtrl.projectByID)

export default router