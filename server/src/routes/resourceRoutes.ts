import { Router } from 'express'

import { createResource, listResources } from '../controllers/resourceController.js'

const router = Router()

router.get('/', listResources)
router.post('/', createResource)

export default router
