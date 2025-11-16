import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [qrValue, setQrValue] = useState('')

  const handleGenerate = () => {
    if (url.trim()) {
      setQrValue(url)
    }
  }

  const handleDownload = () => {
    const svg = document.getElementById('qr-code')
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL('image/png')
      
      const downloadLink = document.createElement('a')
      downloadLink.download = 'qr-code.png'
      downloadLink.href = pngFile
      downloadLink.click()
    }
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
  }

  const handleClear = () => {
    setQrValue('')
    setUrl('')
  }

  return (
    <div className="app-container">
      <h1>Generador de Códigos QR</h1>
      
      <div className="input-section">
        <input
          type="text"
          placeholder="Ingresa tu URL o texto"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        />
        <button onClick={handleGenerate}>Generar QR</button>
      </div>

      <div className="qr-section">
        {qrValue && (
          <QRCodeSVG 
            id="qr-code"
            value={qrValue} 
            size={256}
            level="H"
            marginSize={4}
          />
        )}
      </div>

      <div className="action-buttons">
        <button onClick={handleDownload} className="download-btn" disabled={!qrValue}>
          Descargar QR
        </button>
        <button onClick={handleClear} className="clear-btn" disabled={!qrValue}>
          Limpiar QR
        </button>
      </div>
    </div>
  )
}

export default App
