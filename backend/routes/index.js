import { Router } from 'express'
import lessonsRoutes from './lessons.js'
import recipesRoutes from './recipes.js'
import culturalRoutes from './cultural.js'
import dashboardRoutes from './dashboard.js'

const router = Router()

router.use('/lessons', lessonsRoutes)
router.use('/recipes', recipesRoutes)
router.use('/cultural', culturalRoutes)
router.use('/dashboard', dashboardRoutes)

export default router
