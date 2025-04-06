'use client'

import Script from 'next/script'

const TawkMessenger = () => {
    return (
        <Script
            strategy="afterInteractive"
            src={`https://embed.tawk.to/${process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID}/${process.env.NEXT_PUBLIC_TAWK_WIDGET_ID}`}
            crossOrigin="anonymous"
        />
    )
}

export default TawkMessenger
