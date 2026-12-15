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

router.get('/', [controllers.Public, 'sales']).as('home')
router.get('/id', [controllers.Public, 'sales']).as('public.sales.id')
router.get('/en', [controllers.Public, 'sales']).as('public.sales.en')
router.get('/id/pemasok', [controllers.Public, 'suppliers']).as('public.suppliers.id')
router.get('/en/suppliers', [controllers.Public, 'suppliers']).as('public.suppliers.en')
router
  .post('/:locale/inquiries', [controllers.Public, 'submitInquiry'])
  .as('public.inquiries.store')

router
  .group(() => {
    router.get('login', [controllers.Session, 'create']).as('auth.login')
    router.post('login', [controllers.Session, 'store']).as('auth.login.store')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/admin', [controllers.admin.Dashboard, 'index']).as('admin.dashboard')

    router
      .group(() => {
        router.get('/', [controllers.admin.Purchases, 'index']).as('admin.purchases.index')
        router.get('/create', [controllers.admin.Purchases, 'create']).as('admin.purchases.create')
        router.post('/', [controllers.admin.Purchases, 'store']).as('admin.purchases.store')
        router.get('/:id', [controllers.admin.Purchases, 'edit']).as('admin.purchases.edit')
        router.put('/:id', [controllers.admin.Purchases, 'update']).as('admin.purchases.update')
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
        router.get('/:id', [controllers.admin.Sales, 'edit']).as('admin.sales.edit')
        router.put('/:id', [controllers.admin.Sales, 'update']).as('admin.sales.update')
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

    router
      .group(() => {
        router.get('/', [controllers.admin.Products, 'index']).as('admin.products.index')
        router.get('/create', [controllers.admin.Products, 'create']).as('admin.products.create')
        router.post('/', [controllers.admin.Products, 'store']).as('admin.products.store')
        router.get('/:id', [controllers.admin.Products, 'edit']).as('admin.products.edit')
        router.put('/:id', [controllers.admin.Products, 'update']).as('admin.products.update')
        router.delete('/:id', [controllers.admin.Products, 'destroy']).as('admin.products.destroy')
      })
      .prefix('/products')

    router
      .group(() => {
        router
          .get('/', [controllers.admin.AcceptedPlastics, 'index'])
          .as('admin.accepted-plastics.index')
        router
          .get('/create', [controllers.admin.AcceptedPlastics, 'create'])
          .as('admin.accepted-plastics.create')
        router
          .post('/', [controllers.admin.AcceptedPlastics, 'store'])
          .as('admin.accepted-plastics.store')
        router
          .get('/:id', [controllers.admin.AcceptedPlastics, 'edit'])
          .as('admin.accepted-plastics.edit')
        router
          .put('/:id', [controllers.admin.AcceptedPlastics, 'update'])
          .as('admin.accepted-plastics.update')
        router
          .delete('/:id', [controllers.admin.AcceptedPlastics, 'destroy'])
          .as('admin.accepted-plastics.destroy')
      })
      .prefix('/accepted-plastics')

    router
      .group(() => {
        router.get('/', [controllers.admin.Inquiries, 'index']).as('admin.inquiries.index')
        router.post('/', [controllers.admin.Inquiries, 'store']).as('admin.inquiries.store')
        router.put('/:id', [controllers.admin.Inquiries, 'update']).as('admin.inquiries.update')
        router
          .delete('/:id', [controllers.admin.Inquiries, 'destroy'])
          .as('admin.inquiries.destroy')
      })
      .prefix('/inquiries')

    router
      .group(() => {
        router.get('/', [controllers.admin.SiteSettings, 'index']).as('admin.site-settings.index')
        router.put('/', [controllers.admin.SiteSettings, 'update']).as('admin.site-settings.update')
      })
      .prefix('/site-settings')

    router.post('logout', [controllers.Session, 'destroy']).as('auth.logout')
  })
  .use(middleware.auth())
