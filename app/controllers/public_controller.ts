import { createInquiryValidator } from '#validators/inquiry'

import type { HttpContext } from '@adonisjs/core/http'

type Locale = 'id' | 'en'

function resolveLocale(url: string): Locale {
  return url.startsWith('/en') ? 'en' : 'id'
}

const SITE_SETTINGS = {
  companyName: 'CV. Lautan Plastik',
  capacityPerMonth: {
    id: '[X] ton / bulan',
    en: '[X] tons / month',
  },
  minimumOrder: {
    id: '[X] ton',
    en: '[X] tons',
  },
  bagWeight: '25 kg',
  shippingArea: {
    id: 'Wilayah Indonesia & Ekspor',
    en: 'Indonesia & Export Regions',
  },
  whatsappNumber: '6281200000000',
  email: 'sales@lautanplastik.example',
  address: {
    id: 'Jln. Raya Srono, Desa Mangir, Rogojampi, Jawa Timur, Indonesia',
    en: 'Jln. Raya Srono, Desa Mangir, Rogojampi, East Java, Indonesia',
  },
  legalNumber: '[NIB / Nomor Legalitas CV]',
}

const PRODUCTS = [
  {
    id: 1,
    slug: 'pet-clear',
    plasticType: 'PET',
    nameId: 'Biji Plastik PET Bening',
    nameEn: 'Clear Recycled PET Pellets',
    descriptionId:
      'Biji plastik PET daur ulang berwarna bening, cocok untuk kebutuhan serat dan kemasan non-pangan.',
    descriptionEn:
      'Clear recycled PET pellets suitable for fiber spinning and non-food packaging applications.',
    colorId: 'Bening',
    colorEn: 'Clear',
    grade: 'Grade A',
    applicationId: 'Serat, kemasan non-pangan',
    applicationEn: 'Fiber, non-food packaging',
    bagWeightKg: 25,
    specs: [
      { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet silinder' },
      { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
    ],
  },
  {
    id: 2,
    slug: 'hdpe-mixed',
    plasticType: 'HDPE',
    nameId: 'Biji Plastik HDPE Campur',
    nameEn: 'Mixed Recycled HDPE Pellets',
    descriptionId:
      'Biji plastik HDPE hasil sortir dan peleburan terkontrol untuk produksi pipa dan wadah industri.',
    descriptionEn:
      'Controlled sorted and extruded recycled HDPE pellets for industrial pipes and containers.',
    colorId: 'Campur',
    colorEn: 'Mixed',
    grade: 'Industrial Grade',
    applicationId: 'Pipa, wadah industri',
    applicationEn: 'Pipes, industrial containers',
    bagWeightKg: 25,
    specs: [
      { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet seragam' },
      { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
    ],
  },
  {
    id: 3,
    slug: 'pp-black',
    plasticType: 'PP',
    nameId: 'Biji Plastik PP Hitam',
    nameEn: 'Black Recycled PP Pellets',
    descriptionId:
      'Biji plastik PP hitam dengan konsistensi warna stabil untuk injection molding perabot dan komponen.',
    descriptionEn:
      'Consistent black recycled PP pellets engineered for furniture and component injection molding.',
    colorId: 'Hitam',
    colorEn: 'Black',
    grade: 'Injection Grade',
    applicationId: 'Perabot, komponen',
    applicationEn: 'Furniture, molded parts',
    bagWeightKg: 25,
    specs: [
      { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet hitam' },
      { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
    ],
  },
]

const ACCEPTED_PLASTICS = [
  {
    id: 1,
    plasticType: 'PET',
    nameId: 'Botol & Kemasan PET Bekas',
    nameEn: 'Used PET Bottles & Packaging',
    conditionId: 'Bebas logam dan batu, tutup/label terpisah lebih diutamakan.',
    conditionEn: 'Free from metal and stones; separated caps and labels preferred.',
  },
  {
    id: 2,
    plasticType: 'HDPE',
    nameId: 'Jerigen, Tutup Galon & Pipa HDPE',
    nameEn: 'HDPE Jerrycans, Caps & Pipes',
    conditionId: 'Kondisi kering atau bilas awal, tidak terkontaminasi oli berat/bahan kimia B3.',
    conditionEn: 'Dry or pre-rinsed, free from heavy oil or hazardous chemical residue.',
  },
  {
    id: 3,
    plasticType: 'PP',
    nameId: 'Karung, Gelas & Komponen PP',
    nameEn: 'PP Sacks, Cups & Molded Scrap',
    conditionId: 'Sudah dipilah per jenis PP, bebas campuran karet atau PVC.',
    conditionEn: 'Pre-sorted by PP type, free from rubber or PVC contamination.',
  },
]

export default class PublicController {
  async sales({ inertia, request }: HttpContext) {
    const locale = resolveLocale(request.url())

    return inertia.render('home/home', {
      locale,
      settings: SITE_SETTINGS,
      products: PRODUCTS,
    })
  }

  async suppliers({ inertia, request }: HttpContext) {
    const locale = resolveLocale(request.url())

    return inertia.render('home/suppliers', {
      locale,
      settings: SITE_SETTINGS,
      acceptedPlastics: ACCEPTED_PLASTICS,
    })
  }

  async submitInquiry({ params, request, response, session }: HttpContext) {
    const locale: Locale = params.locale === 'en' ? 'en' : 'id'
    const payload = await request.validateUsing(createInquiryValidator)

    if (payload.website && payload.website.length > 0) {
      session.flash(
        'success',
        locale === 'en' ? 'We have received your request.' : 'Permintaan Anda sudah kami terima.'
      )
      return response.redirect().back()
    }

    if (!payload.email && !payload.whatsapp) {
      session.flash(
        'error',
        locale === 'en'
          ? 'Provide an email or WhatsApp number.'
          : 'Isi minimal satu dari email atau nomor WhatsApp.'
      )
      return response.redirect().back()
    }

    session.flash(
      'success',
      locale === 'en' ? 'We have received your request.' : 'Permintaan Anda sudah kami terima.'
    )
    return response.redirect().back()
  }
}
