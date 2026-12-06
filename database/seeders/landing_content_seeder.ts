import AcceptedPlastic from '#models/accepted_plastic'
import Product from '#models/product'
import SiteSetting from '#models/site_setting'

export default class LandingContentSeeder {
  async run() {
    await SiteSetting.firstOrCreate({}, {
      companyName: 'CV. Lautan Plastik',
      capacityPerMonthId: '[X] ton / bulan',
      capacityPerMonthEn: '[X] tons / month',
      minimumOrderId: '[X] ton',
      minimumOrderEn: '[X] tons',
      bagWeight: '25 kg',
      shippingAreaId: 'Wilayah Indonesia & Ekspor',
      shippingAreaEn: 'Indonesia & Export Regions',
      whatsappNumber: '6281200000000',
      email: 'sales@lautanplastik.example',
      addressId: 'Jln. Raya Srono, Desa Mangir, Rogojampi, Jawa Timur, Indonesia',
      addressEn: 'Jln. Raya Srono, Desa Mangir, Rogojampi, East Java, Indonesia',
      legalNumber: '[NIB / Nomor Legalitas CV]',
    })

    await Product.firstOrCreate({ slug: 'pet-clear' }, {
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
      bagWeightKg: '25',
      specs: [
        { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet silinder' },
        { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
      ],
      imagePath: null,
      sortOrder: 1,
      isPublished: true,
    })

    await Product.firstOrCreate({ slug: 'hdpe-mixed' }, {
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
      bagWeightKg: '25',
      specs: [
        { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet seragam' },
        { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
      ],
      imagePath: null,
      sortOrder: 2,
      isPublished: true,
    })

    await Product.firstOrCreate({ slug: 'pp-black' }, {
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
      bagWeightKg: '25',
      specs: [
        { labelId: 'Bentuk', labelEn: 'Form', value: 'Pellet hitam' },
        { labelId: 'Kemasan', labelEn: 'Packaging', value: 'Karung 25 kg' },
      ],
      imagePath: null,
      sortOrder: 3,
      isPublished: true,
    })

    await AcceptedPlastic.firstOrCreate({ plasticType: 'PET' }, {
      plasticType: 'PET',
      nameId: 'Botol & Kemasan PET Bekas',
      nameEn: 'Used PET Bottles & Packaging',
      conditionId: 'Bebas logam dan batu, tutup/label terpisah lebih diutamakan.',
      conditionEn: 'Free from metal and stones; separated caps and labels preferred.',
      imagePath: null,
      sortOrder: 1,
      isPublished: true,
    })

    await AcceptedPlastic.firstOrCreate({ plasticType: 'HDPE' }, {
      plasticType: 'HDPE',
      nameId: 'Jerigen, Tutup Galon & Pipa HDPE',
      nameEn: 'HDPE Jerrycans, Caps & Pipes',
      conditionId:
        'Kondisi kering atau bilas awal, tidak terkontaminasi oli berat/bahan kimia B3.',
      conditionEn: 'Dry or pre-rinsed, free from heavy oil or hazardous chemical residue.',
      imagePath: null,
      sortOrder: 2,
      isPublished: true,
    })

    await AcceptedPlastic.firstOrCreate({ plasticType: 'PP' }, {
      plasticType: 'PP',
      nameId: 'Karung, Gelas & Komponen PP',
      nameEn: 'PP Sacks, Cups & Molded Scrap',
      conditionId: 'Sudah dipilah per jenis PP, bebas campuran karet atau PVC.',
      conditionEn: 'Pre-sorted by PP type, free from rubber or PVC contamination.',
      imagePath: null,
      sortOrder: 3,
      isPublished: true,
    })
  }
}
