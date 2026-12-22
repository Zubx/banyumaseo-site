// Pembuat JSON-LD. Data halaman (FAQ, breadcrumb, paket) dipakai sekali untuk HTML dan schema.
import { SITE, waPlaceholder } from '../config';

const abs = (path: string) => new URL(path, SITE.url).href;
export const ORG_ID = abs('/#organisasi');

export function organisasi() {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE.nama,
    url: SITE.url,
    description: 'Jasa pembuatan website dan SEO bulanan untuk UMKM di Purwokerto dan Banyumas.',
    email: SITE.email,
    ...(waPlaceholder ? {} : { telephone: '+' + SITE.wa }),
    priceRange: SITE.priceRange,
    areaServed: [
      { '@type': 'City', name: 'Purwokerto' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Banyumas' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SITE.openingHours.days,
      opens: SITE.openingHours.opens,
      closes: SITE.openingHours.closes,
    },
    founder: { '@id': abs('/tentang/#orang') },
  };
}

export function faq(items: { t: string; j: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.t, acceptedAnswer: { '@type': 'Answer', text: i.j } })),
  };
}

export function breadcrumb(items: { href: string; label: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: abs(it.href) })),
  };
}

export function layanan(nama: string, jenis: string, path: string, offers: { nama: string; harga: number; perBulan?: boolean }[]) {
  return {
    '@type': 'Service',
    name: nama,
    serviceType: jenis,
    url: abs(path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'AdministrativeArea', name: 'Kabupaten Banyumas' },
    offers: offers.map((o) => ({
      '@type': 'Offer',
      name: o.nama,
      priceCurrency: 'IDR',
      priceSpecification: {
        '@type': o.perBulan ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice: o.harga,
        priceCurrency: 'IDR',
        ...(o.perBulan ? { unitText: 'bulan' } : {}),
      },
    })),
  };
}

export function orang() {
  return {
    '@type': 'Person',
    '@id': abs('/tentang/#orang'),
    name: SITE.pemilik.nama,
    jobTitle: 'SEO Specialist dan Web Developer',
    homeLocation: { '@type': 'City', name: 'Purwokerto' },
    sameAs: [SITE.pemilik.linkedin, SITE.pemilik.cv],
    worksFor: { '@id': ORG_ID },
  };
}
