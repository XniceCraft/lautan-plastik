import { defineConfig, services } from '@adonisjs/drive'
import type { FSDriver } from '@adonisjs/drive/drivers/fs'

declare module '@adonisjs/drive/types' {
  interface DriveDisks {
    uploads: () => FSDriver
  }
}

export default defineConfig({
  default: 'uploads',
  services: {
    uploads: services.fs({
      location: new URL('../storage/uploads', import.meta.url),
      visibility: 'public',
      serveFiles: true,
      routeBasePath: '/uploads',
    }),
  },
})
