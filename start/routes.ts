/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { controllers } from '#generated/controllers'
import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router.get('login', [controllers.Session, 'create']).as('auth.login')
    router.post('login', [controllers.Session, 'store']).as('auth.login.store')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/', [controllers.admin.Dashboard, 'index']).as('admin.dashboard')

    router
      .group(() => {
        router.get('/', [controllers.admin.Purchases, 'index']).as('admin.purchases.index')
        router.get('/create', [controllers.admin.Purchases, 'create']).as('admin.purchases.create')
        router.post('/', [controllers.admin.Purchases, 'store']).as('admin.purchases.store')
        router
          .delete('/:id', [controllers.admin.Purchases, 'destroy'])
          .as('admin.purchases.destroy')

        router.get('/print/:id', [controllers.admin.Purchases, 'print']).as('admin.purchases.print')
      })
      .prefix('/purchases')

    router
      .group(() => {
        router.get('/', [controllers.admin.Sales, 'index']).as('admin.sales.index')
        router.get('/create', [controllers.admin.Sales, 'create']).as('admin.sales.create')
        router.post('/', [controllers.admin.Sales, 'store']).as('admin.sales.store')
        router.delete('/:id', [controllers.admin.Sales, 'destroy']).as('admin.sales.destroy')

        router.get('/print/:id', [controllers.admin.Sales, 'print']).as('admin.sales.print')
      })
      .prefix('/sales')

    router
      .group(() => {
        router.get('/', [controllers.admin.PlasticSeeds, 'index']).as('admin.plastic-seed.index')
        router.post('/', [controllers.admin.PlasticSeeds, 'store']).as('admin.plastic-seed.store')
        router
          .put('/:id', [controllers.admin.PlasticSeeds, 'update'])
          .as('admin.plastic-seed.update')
        router
          .delete('/:id', [controllers.admin.PlasticSeeds, 'destroy'])
          .as('admin.plastic-seed.destroy')
      })
      .prefix('/plastic-seeds')

    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
