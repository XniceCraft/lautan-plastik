import { useRef, useState } from 'react'

import { useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { localize, PUBLIC_COPY, type PublicLocale, type PublicProduct } from '@/lib/public-copy'
import { createInquirySchema, type InquiryFormValues } from '@/lib/schema/inquiry'

export function useQuoteForm({
  locale,
  products,
}: {
  locale: PublicLocale
  products: PublicProduct[]
}) {
  const router = useRouter()
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(createInquirySchema(locale)),
    defaultValues: {
      name: '',
      company: '',
      country: 'Indonesia',
      product: products[0]?.slug ?? 'other',
      quantity: '',
      email: '',
      whatsapp: '',
      wantsSample: false,
      message: '',
    },
  })

  function focus(options?: { product?: string; sample?: boolean }) {
    if (options?.product) {
      form.setValue('product', options.product)
    }
    if (options?.sample) {
      form.setValue('wantsSample', true)
    }
    setSubmitted(false)
    sectionRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  function submit({ product, ...values }: InquiryFormValues) {
    const selected = products.find((item) => item.slug === product)
    const productLabel = selected
      ? localize(locale, selected.nameId, selected.nameEn)
      : PUBLIC_COPY[locale].form.otherProduct

    router.visit(
      { route: 'public.inquiries.store', routeParams: { locale } },
      {
        method: 'post',
        data: { ...values, productLabel },
        preserveScroll: true,
        onSuccess: () => {
          setSubmitted(true)
          toast.success('Data berhasil disimpan')
          form.reset()
        },
        onError: (errors) => {
          for (const [key, message] of Object.entries(errors)) {
            const field = key === 'productLabel' ? 'product' : key
            form.setError(field in form.getValues() ? (field as keyof InquiryFormValues) : 'root', {
              message,
            })
          }
        },
      }
    )
  }

  return { form, sectionRef, submitted, focus, submit, reset: () => setSubmitted(false) }
}
