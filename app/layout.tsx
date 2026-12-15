import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import SiteHeader from '@/components/SiteHeader'
import MigrationNotice from '@/components/MigrationNotice'

export const metadata: Metadata = {
  title: 'JP Conference History Map',
  description: '日本全国のIT技術カンファレンスの開催履歴を地図上で確認できます',
  icons: {
    icon: '/image.png',
    apple: '/image.png',
  },
  openGraph: {
    title: 'JP Conference History Map',
    description: '日本全国のIT技術カンファレンスの開催履歴を地図上で確認できます',
    images: ['/image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JP Conference History Map',
    description: '日本全国のIT技術カンファレンスの開催履歴を地図上で確認できます',
    images: ['/image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="google-site-verification" content="QqtdGae7SaV1n13C5vidRUNvLsGumL6I10SN6zvBlqY" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WS4G4KHP');
            `,
          }}
        />
      </head>
      <body className="pt-10 antialiased bg-gray-50 dark:bg-gray-900 transition-colors">
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-WS4G4KHP"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        ></iframe>
        <MigrationNotice />
        <ThemeProvider>
          <SiteHeader />
          <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-6">
            {children}
          </main>
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator && typeof window !== 'undefined') {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}
