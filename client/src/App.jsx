import React, { useState } from 'react'
import CreatifyForm from './components/CreatifyForm.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'

export default function App() {
  const API_BASE = import.meta.env.VITE_API_BASE || ''
  const [productDescription, setProductDescription] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [platform, setPlatform] = useState('Instagram')
  const [goal, setGoal] = useState('Increase Sales')
  const [tone, setTone] = useState('Fun')
  const [brandColor, setBrandColor] = useState('#a65a5c')
  const [productImage, setProductImage] = useState(null) // data URL
  const [aspectRatio, setAspectRatio] = useState('1:1')
  const [brandName, setBrandName] = useState('')
  const [brandTagline, setBrandTagline] = useState('')
  const [brandLogo, setBrandLogo] = useState(null) // data URL
  const [brandNameSize, setBrandNameSize] = useState(28) // px
  const [brandTaglineSize, setBrandTaglineSize] = useState(18) // px
  const [overlayPosition, setOverlayPosition] = useState('above') // 'above' | 'overlay'
  const [overlayBgColor, setOverlayBgColor] = useState('#000000')
  const [overlayGradient, setOverlayGradient] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleGenerate = async () => {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch(`${API_BASE}/api/generate-ads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productDescription,
          targetAudience,
          platform,
          goal,
          tone,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Failed to generate ad creatives.')
      }

      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative bg-[#2b0b0b] min-h-screen p-6 flex flex-col overflow-hidden">
      {/* Animated gradient blobs (behind waves) */}
      <div className="bg-blobs">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
      </div>

      {/* Animated background layers */}
      <div className="animated-waves layer1"></div>
      <div className="animated-waves layer2"></div>

      <main className="relative z-10 bg-[#a3a0a0] text-[#2b0b0b] border border-white/20 shadow-xl rounded-2xl p-6 md:p-10 max-w-3xl mx-auto w-full">
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold text-[#2b0b0b]">créatïfy</h1>
          <p className="mt-2 text-[#2b0b0b]">Where creativity meets intelligence.</p>
          <p className="mt-4 text-[#2b0b0b]">“créatïfy helps you turn product ideas into scroll-stopping ad creatives — in seconds.”</p>
        </header>

        <CreatifyForm
          productDescription={productDescription}
          setProductDescription={setProductDescription}
          targetAudience={targetAudience}
          setTargetAudience={setTargetAudience}
          platform={platform}
          setPlatform={setPlatform}
          goal={goal}
          setGoal={setGoal}
          tone={tone}
          setTone={setTone}
          brandColor={brandColor}
          setBrandColor={setBrandColor}
          productImage={productImage}
          setProductImage={setProductImage}
          aspectRatio={aspectRatio}
          setAspectRatio={setAspectRatio}
          brandName={brandName}
          setBrandName={setBrandName}
          brandTagline={brandTagline}
          setBrandTagline={setBrandTagline}
          brandLogo={brandLogo}
          setBrandLogo={setBrandLogo}
          brandNameSize={brandNameSize}
          setBrandNameSize={setBrandNameSize}
          brandTaglineSize={brandTaglineSize}
          setBrandTaglineSize={setBrandTaglineSize}
          overlayPosition={overlayPosition}
          setOverlayPosition={setOverlayPosition}
          overlayBgColor={overlayBgColor}
          setOverlayBgColor={setOverlayBgColor}
          overlayGradient={overlayGradient}
          setOverlayGradient={setOverlayGradient}
          isLoading={isLoading}
          onGenerate={handleGenerate}
        />

        {isLoading && (
          <div className="mt-6 text-center text-[#2b0b0b]">Generating your ad creatives…</div>
        )}

        {error && (
          <div className="mt-6 p-3 rounded-md bg-[#f2dddd] text-[#2b0b0b] border border-[#2b0b0b]/20">{error}</div>
        )}

        {result && (
          <ResultsPanel
            result={result}
            productDescription={productDescription}
            platform={platform}
            tone={tone}
            brandColor={brandColor}
            productImage={productImage}
            aspectRatio={aspectRatio}
            brandName={brandName}
            brandTagline={brandTagline}
            brandLogo={brandLogo}
            brandNameSize={brandNameSize}
            brandTaglineSize={brandTaglineSize}
            overlayPosition={overlayPosition}
            overlayBgColor={overlayBgColor}
            overlayGradient={overlayGradient}
          />
        )}
      </main>

      <footer className="text-center text-[#f2dddd]/80 text-sm mt-6">
        Built with créatïfy — Where creativity meets intelligence.
      </footer>
    </div>
  )
}
