import type { Metadata } from 'next'

// The poem learner is its own app on the home screen: own name, icon and manifest.
export const metadata: Metadata = {
  title: 'Verstanuló',
  description: 'Verstanulás soronként: a vers sorai egymás után, a saját tempódban.',
  manifest: '/vers-manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Verstanuló' },
  icons: { icon: '/vers-icon-192.png', apple: '/vers-icon-180.png' },
}

export default function VersLayout({ children }: { children: React.ReactNode }) {
  return children
}
