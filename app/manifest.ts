import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Laker Leslie Jordan — Nastylex',
    short_name: 'Nastylex',
    description: 'The portfolio of Laker Leslie Jordan, a Ugandan developer and technology enthusiast.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b0c',
    theme_color: '#0b0b0c',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
