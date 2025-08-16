import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

export default function QRGenerator() {
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const formUrl = window.location.origin

  useEffect(() => {
    const generateQR = async () => {
      try {
        const qrDataUrl = await QRCode.toDataURL(formUrl, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        })
        setQrCodeUrl(qrDataUrl)
      } catch (error) {
        console.error('Error generating QR code:', error)
      }
    }

    generateQR()
  }, [formUrl])

  return (
    <div className="qr-section">
      <h3>Share this QR Code</h3>
      <p style={{ marginBottom: '15px', color: '#666' }}>
        Scan to access the registration form
      </p>
      {qrCodeUrl && (
        <div className="qr-code">
          <img src={qrCodeUrl} alt="QR Code for Registration Form" />
        </div>
      )}
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#888' }}>
        {formUrl}
      </p>
    </div>
  )
}
