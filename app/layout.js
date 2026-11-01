import './globals.css'

export const metadata = {
  title: 'Habitly — Daily habits',
  description: 'A simple habit tracker for your everyday rituals.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
