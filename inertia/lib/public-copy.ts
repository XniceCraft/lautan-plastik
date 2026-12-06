export type PublicLocale = 'id' | 'en'

export type PublicSettings = {
  companyName: string
  capacityPerMonth: Record<PublicLocale, string>
  minimumOrder: Record<PublicLocale, string>
  bagWeight: string
  shippingArea: Record<PublicLocale, string>
  whatsappNumber: string
  email: string
  address: Record<PublicLocale, string>
  legalNumber: string
}

export type PublicProduct = {
  id: number
  slug: string
  plasticType: string
  nameId: string
  nameEn: string
  descriptionId: string
  descriptionEn: string
  colorId: string
  colorEn: string
  grade: string
  applicationId: string
  applicationEn: string
  bagWeightKg: number
  specs: Array<{
    labelId: string
    labelEn: string
    value: string
  }>
  imagePath: string | null
}

export function localize<T>(locale: PublicLocale, id: T, en: T): T {
  return locale === 'en' ? en : id
}

export type AcceptedPlasticItem = {
  id: number
  plasticType: string
  nameId: string
  nameEn: string
  conditionId: string
  conditionEn: string
  imagePath: string | null
}

export const PUBLIC_COPY = {
  id: {
    meta: {
      salesTitle: 'Pemasok Biji Plastik Daur Ulang B2B',
      suppliersTitle: 'Jual Plastik Bekas ke Pabrik Kami',
    },
    nav: {
      products: 'Produk',
      process: 'Proses',
      about: 'Tentang',
      suppliers: 'Pemasok',
      cta: 'Minta Penawaran',
    },
    hero: {
      headline: 'Pemasok Biji Plastik Daur Ulang untuk Pabrik dan Trader',
      subheadline: 'Biji plastik per karung untuk kebutuhan produksi dan perdagangan Anda.',
      primaryCta: 'Minta Penawaran',
    },
    metrics: {
      capacity: 'Kapasitas / Bulan',
      moq: 'Minimum Order',
      bagWeight: 'Berat / Karung',
      shipping: 'Area Kirim',
    },
    catalog: {
      title: 'Produk Kami',
      subtitle: 'Pilihan biji plastik daur ulang siap kirim dalam kemasan karung 25 kg.',
      colorLabel: 'Warna',
      gradeLabel: 'Grade',
      applicationLabel: 'Aplikasi',
      selectCta: 'Minta Penawaran Produk Ini',
    },
    process: {
      title: 'Dari Plastik Bekas Menjadi Biji Plastik',
      subtitle: 'Tahapan pengolahan terstruktur untuk menjaga kebersihan dan konsistensi hasil.',
      steps: [
        { title: 'Terima', detail: 'Penerimaan bahan plastik bekas dari jaringan pemasok.' },
        { title: 'Sortir', detail: 'Pemilahan berdasarkan jenis polimer dan warna.' },
        { title: 'Cuci', detail: 'Pencucian untuk menghilangkan kotoran dan residu.' },
        { title: 'Lebur', detail: 'Ekstrusi dan peleburan pada suhu terkontrol.' },
        { title: 'Jadi Biji', detail: 'Pemotongan menjadi pellet seragam siap pakai.' },
        { title: 'Karung', detail: 'Penimbangan dan pengemasan standar 25 kg per karung.' },
      ],
    },
    about: {
      title: 'Tentang Kami',
      body: 'CV. Lautan Plastik mengolah plastik daur ulang menjadi biji plastik untuk kebutuhan industri manufaktur dan trader di dalam maupun luar negeri.',
      gallery: [
        {
          image: '/images/hero.webp',
          label: 'Area Sortir & Pencucian',
        },
        {
          image: '/images/hero.webp',
          label: 'Lini Ekstrusi Biji Plastik',
        },
        {
          image: '/images/hero.webp',
          label: 'Gudang Stok Karung',
        },
      ],
    },
    legality: {
      title: 'Legalitas Perusahaan',
      entityLabel: 'Badan Usaha',
      numberLabel: 'Nomor Legalitas',
      locationLabel: 'Lokasi Pabrik',
    },
    faq: {
      title: 'Pertanyaan Umum Pembeli',
      items: [
        {
          q: 'Berapa minimum order (MOQ) untuk pemesanan biji plastik?',
          a: 'Minimum order standar mengikuti kapasitas pengiriman kami. Hubungi tim kami melalui formulir penawaran untuk penyesuaian volume awal.',
        },
        {
          q: 'Apakah tersedia sampel sebelum pemesanan jumlah besar?',
          a: 'Ya, Anda dapat mengajukan permintaan sampel melalui formulir di bawah agar tim kami dapat menyiapkan pengiriman uji coba.',
        },
        {
          q: 'Ke wilayah mana saja pengiriman dilayani?',
          a: 'Kami melayani pengiriman domestik Indonesia serta koordinasi ekspor sesuai kebutuhan dokumen dan volume pesanan.',
        },
        {
          q: 'Bagaimana metode pembayaran yang berlaku?',
          a: 'Skema pembayaran disepakati pada penawaran resmi sesuai volume dan status kerja sama.',
        },
        {
          q: 'Berapa lama waktu proses dan pengiriman?',
          a: 'Waktu penyiapan bergantung pada ketersediaan stok dan jumlah karung yang dipesan. Estimasi pasti tercantum pada penawaran.',
        },
      ],
    },
    form: {
      title: 'Ceritakan kebutuhan Anda',
      subtitle: 'Isi rincian di bawah untuk mendapatkan penawaran harga atau permintaan sampel.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Nama Anda',
      companyLabel: 'Perusahaan (Opsional)',
      companyPlaceholder: 'Nama pabrik atau perusahaan trading',
      countryLabel: 'Negara',
      countryPlaceholder: 'Indonesia',
      emailLabel: 'Email',
      emailPlaceholder: 'nama@perusahaan.com',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '+62 812 xxxx xxxx',
      contactHint: 'Wajib isi minimal satu: Email atau WhatsApp.',
      productLabel: 'Jenis Produk',
      otherProduct: 'Lainnya',
      quantityLabel: 'Perkiraan Jumlah',
      quantityPlaceholder: 'Contoh: 5 ton / 200 karung',
      messageLabel: 'Catatan Tambahan (Opsional)',
      messagePlaceholder: 'Kebutuhan spesifikasi, jadwal kirim, atau pertanyaan lain',
      submitCta: 'Kirim Permintaan',
      submittingCta: 'Mengirim...',
      sampleLabel: 'Saya juga ingin meminta sampel',
      sendAnother: 'Kirim permintaan lain',
      whatsappCta: 'Chat via WhatsApp',
      successTitle: 'Permintaan Anda sudah kami terima.',
      successBody:
        'Tim kami akan meninjau kebutuhan Anda dan menghubungi melalui kontak yang diberikan.',
    },
    footer: {
      addressLabel: 'Alamat',
      contactLabel: 'Kontak',
    },
    supplierPage: {
      eyebrow: 'Kemitraan Pemasok Bahan Baku',
      headline: 'Punya Plastik Bekas? Jual kepada Kami',
      subheadline:
        'Kami menerima pasokan plastik terpilah dari pengepul, industri, dan mitra usaha.',
      cta: 'Hubungi via WhatsApp',
      acceptedTitle: 'Jenis Plastik yang Diterima',
      acceptedSubtitle: 'Pastikan barang memenuhi syarat kondisi dasar sebelum pengiriman.',
      conditionLabel: 'Syarat Kondisi',
      flowTitle: 'Alur Penjualan ke Kami',
      flowSteps: [
        { title: 'Hubungi', detail: 'Kirim pesan via WhatsApp untuk mulai koordinasi.' },
        {
          title: 'Kirim Foto & Berat',
          detail: 'Sertakan foto kondisi barang dan perkiraan tonase.',
        },
        { title: 'Kesepakatan', detail: 'Konfirmasi penerimaan jenis, harga, dan jadwal.' },
        { title: 'Pengiriman', detail: 'Pengiriman ke lokasi pabrik untuk penimbangan akhir.' },
      ],
      faqTitle: 'Pertanyaan Umum Pemasok',
      faqs: [
        {
          q: 'Jenis plastik apa saja yang diterima?',
          a: 'Saat ini kami berfokus pada PET, HDPE, dan PP sesuai syarat kondisi yang tercantum.',
        },
        {
          q: 'Bagaimana syarat kondisi barang yang diharapkan?',
          a: 'Barang bebas dari kontaminasi logam, batu, oli berat, atau bahan berbahaya.',
        },
        {
          q: 'Apakah ada jumlah minimum pengiriman?',
          a: 'Silakan diskusikan perkiraan berat yang Anda miliki melalui WhatsApp untuk konfirmasi penerimaan.',
        },
        {
          q: 'Apakah tersedia layanan penjemputan?',
          a: 'Opsi penjemputan atau pengantaran langsung ditentukan berdasarkan lokasi dan volume.',
        },
        {
          q: 'Bagaimana sistem pembayarannya?',
          a: 'Pembayaran diproses setelah penimbangan dan pemeriksaan fisik di lokasi selesai disepakati.',
        },
      ],
      bottomTitle: 'Siap mengirim pasokan plastik bekas?',
      bottomBody: 'Kirimkan foto barang dan perkiraan berat langsung ke tim penerima kami.',
    },
  },
  en: {
    meta: {
      salesTitle: 'B2B Recycled Plastic Pellet Supplier',
      suppliersTitle: 'Sell Used Plastic to Our Facility',
    },
    nav: {
      products: 'Products',
      process: 'Process',
      about: 'About',
      suppliers: 'Suppliers',
      cta: 'Request a Quote',
    },
    hero: {
      eyebrow: 'B2B Recycled Plastic Pellets • 25 kg Bags',
      headline: 'Recycled Plastic Pellet Supplier for Manufacturers and Traders',
      subheadline: 'Bagged plastic pellets for your production and trading needs.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'Request a Sample',
    },
    metrics: {
      capacity: 'Monthly Capacity',
      moq: 'Minimum Order',
      bagWeight: 'Bag Weight',
      shipping: 'Shipping Area',
    },
    catalog: {
      title: 'Our Products',
      subtitle: 'Recycled plastic pellets packed in standardized 25 kg woven sacks.',
      colorLabel: 'Color',
      gradeLabel: 'Grade',
      applicationLabel: 'Application',
      selectCta: 'Request Quote for This Product',
    },
    process: {
      title: 'From Used Plastic to Pellets',
      subtitle: 'Structured processing stages to maintain cleanliness and batch consistency.',
      steps: [
        { title: 'Receive', detail: 'Intake of sorted scrap plastic from supplier networks.' },
        { title: 'Sort', detail: 'Separation by polymer type and color grade.' },
        { title: 'Wash', detail: 'Washing line to remove dirt and surface residues.' },
        { title: 'Melt', detail: 'Controlled extrusion and melt filtration.' },
        { title: 'Pelletize', detail: 'Cutting into uniform, production-ready pellets.' },
        { title: 'Bagging', detail: 'Weighing and packing into 25 kg sacks.' },
      ],
    },
    about: {
      title: 'About Us',
      body: 'CV. Lautan Plastik processes recycled plastic into pellets for manufacturing plants and trading partners domestically and abroad.',
      gallery: [
        {
          image: '/images/hero.webp',
          label: 'Sorting & Washing Area',
        },
        {
          image: '/images/hero.webp',
          label: 'Pellet Extrusion Line',
        },
        {
          image: '/images/hero.webp',
          label: 'Warehouse',
        },
      ],
    },
    legality: {
      title: 'Company Legal Information',
      entityLabel: 'Legal Entity',
      numberLabel: 'Registration Number',
      locationLabel: 'Facility Location',
    },
    faq: {
      title: 'Buyer FAQ',
      items: [
        {
          q: 'What is the minimum order quantity (MOQ)?',
          a: 'Standard MOQ aligns with our dispatch capacity. Submit your volume requirement in the quote form for confirmation.',
        },
        {
          q: 'Are samples available before a large order?',
          a: 'Yes. Tick the sample option in the form below and our team will arrange a trial shipment.',
        },
        {
          q: 'Which regions do you ship to?',
          a: 'We serve domestic Indonesian deliveries and coordinate export shipments subject to order volume and documentation.',
        },
        {
          q: 'What payment methods are accepted?',
          a: 'Payment terms are detailed in the formal quotation based on order volume and partnership terms.',
        },
        {
          q: 'What is the typical lead time?',
          a: 'Processing time depends on current stock and bag quantity. Confirmed lead times are stated in each quote.',
        },
      ],
    },
    form: {
      title: 'Tell us what you need',
      subtitle: 'Share your requirements below to receive a price quotation or sample.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      companyLabel: 'Company (Optional)',
      companyPlaceholder: 'Factory or trading company name',
      countryLabel: 'Country',
      countryPlaceholder: 'Indonesia',
      emailLabel: 'Email',
      emailPlaceholder: 'name@company.com',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '+62 812 xxxx xxxx',
      contactHint: 'Provide at least one: Email or WhatsApp.',
      productLabel: 'Product Type',
      otherProduct: 'Other',
      quantityLabel: 'Estimated Quantity',
      quantityPlaceholder: 'Example: 5 tons / 200 bags',
      messageLabel: 'Additional Notes (Optional)',
      messagePlaceholder: 'Specification requirements, target delivery date, or questions',
      submitCta: 'Submit Request',
      submittingCta: 'Submitting...',
      sampleLabel: 'I would also like to request a sample',
      sendAnother: 'Send another request',
      whatsappCta: 'Chat on WhatsApp',
      successTitle: 'We have received your request.',
      successBody:
        'Our team will review your requirements and follow up via your provided contact.',
    },
    footer: {
      addressLabel: 'Address',
      contactLabel: 'Contact',
    },
    supplierPage: {
      eyebrow: 'Raw Material Supplier Partnership',
      headline: 'Have Used Plastic? Sell It to Us',
      subheadline: 'We accept sorted plastic scrap from collectors, factories, and trade partners.',
      cta: 'Contact Us on WhatsApp',
      acceptedTitle: 'Accepted Plastic Types',
      acceptedSubtitle: 'Ensure materials meet basic condition requirements prior to delivery.',
      conditionLabel: 'Condition Requirements',
      flowTitle: 'Supplier Process',
      flowSteps: [
        { title: 'Contact', detail: 'Reach out via WhatsApp to start coordination.' },
        {
          title: 'Send Photos & Weight',
          detail: 'Share clear material photos and estimated tonnage.',
        },
        { title: 'Agreement', detail: 'Confirm accepted grade, pricing, and schedule.' },
        { title: 'Delivery', detail: 'Deliver to our facility for final weighing and inspection.' },
      ],
      faqTitle: 'Supplier FAQ',
      faqs: [
        {
          q: 'Which plastic types do you accept?',
          a: 'We currently focus on PET, HDPE, and PP scrap meeting the stated condition guidelines.',
        },
        {
          q: 'What material conditions are required?',
          a: 'Materials must be free from metal, stones, heavy oil, or hazardous contamination.',
        },
        {
          q: 'Is there a minimum delivery weight?',
          a: 'Share your estimated volume on WhatsApp so our intake team can confirm.',
        },
        {
          q: 'Do you offer pickup service?',
          a: 'Pickup or direct drop-off is arranged depending on distance and volume.',
        },
        {
          q: 'How is payment handled?',
          a: 'Payment is settled after physical inspection and weighing at our facility.',
        },
      ],
      bottomTitle: 'Ready to supply used plastic?',
      bottomBody: 'Send material photos and estimated weight directly to our intake team.',
    },
  },
} as const
