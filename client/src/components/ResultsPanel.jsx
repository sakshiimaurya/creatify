import React, { useEffect, useMemo, useState } from 'react'
import JSZip from 'jszip'

function copy(text) {
  if (!text) return
  navigator.clipboard.writeText(text)
}

async function downloadAllImagesZip(images, selected) {
  const zip = new JSZip()
  let count = 0
  for (let i = 0; i < images.length; i++) {
    if (selected && !selected[i]) continue
    const img = images[i]
    if (!img) continue
    // Convert data URL to Blob
    const res = await fetch(img)
    const blob = await res.blob()
    const ext = blob.type.includes('svg') ? 'svg' : 'png'
    zip.file(`creatify-visual-${i + 1}.${ext}`, blob)
    count++
  }
  if (count === 0) return
  const content = await zip.generateAsync({ type: 'blob' })
  const url = URL.createObjectURL(content)
  const a = document.createElement('a')
  a.href = url
  a.download = 'creatify-visuals.zip'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

async function downloadImage(dataUrl, filename = 'creatify-visual.png') {
  try {
    // Create image element and wait until it loads
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const loadPromise = new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
    })
    img.src = dataUrl
    await loadPromise

    // Draw to canvas at natural dimensions
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth || img.width
    canvas.height = img.naturalHeight || img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    }, 'image/png')
  } catch (e) {
    console.error('Failed to download image', e)
  }
}

export default function ResultsPanel({ result, productDescription, platform, tone, brandColor, productImage, aspectRatio, brandName, brandTagline, brandLogo }) {
  const API_BASE = import.meta.env.VITE_API_BASE || ''
  const { ads = [], visualConcepts = [], ctaSuggestions = [], hashtags = [] } = result || {}
  const [visuals, setVisuals] = useState(Array(visualConcepts.length).fill(null))
  const [visualLoading, setVisualLoading] = useState(false)
  const [itemLoading, setItemLoading] = useState(Array(visualConcepts.length).fill(false))
  const [visualError, setVisualError] = useState('')
  const [selected, setSelected] = useState(Array(visualConcepts.length).fill(true))

  const anyVisuals = useMemo(() => visuals.filter(Boolean).length > 0, [visuals])

  useEffect(() => {
    // Sync selection length with current concepts; default to true so users can quickly download all
    setSelected(Array(visualConcepts.length).fill(true))
    setItemLoading(Array(visualConcepts.length).fill(false))
    setVisuals(Array(visualConcepts.length).fill(null))
  }, [visualConcepts.length])

  const generateVisuals = async () => {
    setVisualLoading(true)
    setVisualError('')
    try {
      const newImages = [...visuals]
      for (let i = 0; i < visualConcepts.length; i++) {
        const res = await fetch(`${API_BASE}/api/generate-visual`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            concept: visualConcepts[i],
            platform,
            tone,
            productDescription,
            brandColor,
            productImage,
            aspectRatio,
            brandName,
            brandTagline,
            brandLogo,
          }),
        })
        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          throw new Error(data.error || 'Failed to generate visual')
        }
        const data = await res.json()
        newImages[i] = data.imageUrl
        setVisuals([...newImages])
      }
    } catch (e) {
      setVisualError(e.message || 'Failed to generate visuals')
    } finally {
      setVisualLoading(false)
    }
  }

  const generateOne = async (i) => {
    setVisualError('')
    const loadingArr = [...itemLoading]
    loadingArr[i] = true
    setItemLoading(loadingArr)
    try {
      const res = await fetch(`${API_BASE}/api/generate-visual`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: visualConcepts[i],
          platform,
          tone,
          productDescription,
          brandColor,
          productImage,
          aspectRatio,
          brandName,
          brandTagline,
          brandLogo,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Failed to generate visual')
      }
      const data = await res.json()
      const newImages = [...visuals]
      newImages[i] = data.imageUrl
      setVisuals(newImages)
    } catch (e) {
      setVisualError(e.message || 'Failed to generate visual')
    } finally {
      const doneArr = [...itemLoading]
      doneArr[i] = false
      setItemLoading(doneArr)
    }
  }

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold mb-3">Ad Variations</h2>
      <div className="grid gap-4">
        {ads.map((ad, idx) => (
          <div key={idx} className="border border-gray-200 rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold text-[#111827]">{ad.title}</h3>
            <p className="text-sm text-gray-700 mt-1"><span className="font-medium">Hook:</span> {ad.hook}</p>
            <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">{ad.body}</p>
            <p className="text-sm text-gray-800 mt-1"><span className="font-medium">CTA:</span> {ad.cta}</p>
            <div className="mt-2">
              <button
                className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md"
                onClick={() => copy(`${ad.title}\n\n${ad.hook}\n\n${ad.body}\n\nCTA: ${ad.cta}`)}
              >
                Copy Ad
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8">
        <h2 className="text-xl font-semibold mb-3">Visual Concepts</h2>
        <button
          className="bg-[#a65a5c] text-white font-semibold py-2 px-4 rounded-lg hover:opacity-90 disabled:opacity-60"
          onClick={generateVisuals}
          disabled={visualLoading || visualConcepts.length === 0}
        >
          {visualLoading ? 'Generating Visuals…' : 'Generate Visuals'}
        </button>
      </div>

      {visualError && (
        <div className="mt-2 p-3 rounded-md bg-red-100 text-red-700 border border-red-200">{visualError}</div>
      )}

      <ul className="list-disc pl-5 text-gray-800 space-y-4">
        {visualConcepts.map((v, i) => (
          <li key={i}>
            <div className="text-gray-900 mb-2">{v}</div>
            <div className="mb-2">
              <button
                className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md"
                onClick={() => generateOne(i)}
                disabled={itemLoading[i]}
              >
                {itemLoading[i] ? 'Regenerating…' : 'Regenerate Visual'}
              </button>
            </div>
            {visuals[i] && (
              <img
                src={visuals[i]}
                alt={`Generated visual ${i + 1}`}
                className="rounded-xl shadow-md border border-gray-200 w-full max-w-xl"
              />
            )}
          </li>
        ))}
      </ul>

      {anyVisuals && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Gallery</h3>
            <button
              className="bg-[#a65a5c] text-white text-sm px-3 py-1 rounded-md hover:opacity-90"
              onClick={() => downloadAllImagesZip(visuals, selected)}
            >
              Download Selected (ZIP)
            </button>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <button
              className="bg-gray-200 hover:bg-gray-300 text-xs px-2 py-1 rounded-md"
              onClick={() => setSelected(selected.map((_, i) => Boolean(visuals[i])))}
            >
              Select All
            </button>
            <button
              className="bg-gray-200 hover:bg-gray-300 text-xs px-2 py-1 rounded-md"
              onClick={() => setSelected(selected.map(() => false))}
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visuals.map((img, i) => (
              img ? (
                <div key={i} className="border border-gray-200 rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <label className="inline-flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={!!selected[i]}
                        onChange={(e) => {
                          const next = [...selected]
                          next[i] = e.target.checked
                          setSelected(next)
                        }}
                      />
                      <span>Select</span>
                    </label>
                  </div>
                  <img src={img} alt={`Visual ${i + 1}`} className="rounded-lg w-full" />
                  <div className="mt-2 flex gap-2">
                    <button
                      className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md"
                      onClick={() => copy(img)}
                    >
                      Copy Image URL
                    </button>
                    <button
                      className="bg-[#a65a5c] text-white text-sm px-3 py-1 rounded-md hover:opacity-90"
                      onClick={() => downloadImage(img, `creatify-visual-${i + 1}.png`)}
                    >
                      Download PNG
                    </button>
                  </div>
                </div>
              ) : null
            ))}
          </div>
        </div>
      )}

      <h2 className="text-xl font-semibold mt-8 mb-3">CTA Suggestions</h2>
      <ul className="list-disc pl-5 text-gray-800 space-y-1">
        {ctaSuggestions.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-3">Hashtags</h2>
      <div className="flex items-start justify-between gap-3">
        <div className="text-gray-800 break-words">
          {hashtags.map((h, i) => `#${h.replace(/^#/, '')}`).join(' ')}
        </div>
        <button
          className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md shrink-0"
          onClick={() => copy(hashtags.map((h) => `#${h.replace(/^#/, '')}`).join(' '))}
        >
          Copy Hashtags
        </button>
      </div>
    </section>
  )
}
