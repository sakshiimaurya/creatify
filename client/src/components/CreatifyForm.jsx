import React from 'react'

const platforms = ['Instagram', 'TikTok', 'Facebook', 'LinkedIn']
const goals = ['Increase Sales', 'Generate Leads', 'Website Traffic', 'Brand Awareness']
const tones = ['Fun', 'Emotional', 'Professional', 'Luxury', 'Bold']

export default function CreatifyForm({
  productDescription,
  setProductDescription,
  targetAudience,
  setTargetAudience,
  platform,
  setPlatform,
  goal,
  setGoal,
  tone,
  setTone,
  brandColor,
  setBrandColor,
  productImage,
  setProductImage,
  aspectRatio,
  setAspectRatio,
  brandName,
  setBrandName,
  brandTagline,
  setBrandTagline,
  brandLogo,
  setBrandLogo,
  brandNameSize,
  setBrandNameSize,
  brandTaglineSize,
  setBrandTaglineSize,
  overlayPosition,
  setOverlayPosition,
  overlayBgColor,
  setOverlayBgColor,
  overlayGradient,
  setOverlayGradient,
  isLoading,
  onGenerate,
}) {
  return (
    <section>
      <h2 className="text-xl font-semibold mt-8 mb-3 text-[#2b0b0b]">Enter Campaign Details</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Product / Service Description</label>
          <textarea
            className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
            rows={4}
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            placeholder="Describe your product or service..."
          />
        </div>

        {overlayPosition === 'overlay' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Overlay Background</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={overlayBgColor}
                  onChange={(e) => setOverlayBgColor(e.target.value)}
                  className="h-10 w-10 rounded-md border border-gray-300"
                  aria-label="Overlay background color"
                />
                <input
                  type="text"
                  value={overlayBgColor}
                  onChange={(e) => setOverlayBgColor(e.target.value)}
                  placeholder="#000000"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-52 text-sm focus:ring-2 focus:ring-[#a65a5c]"
                />
              </div>
            </div>
            <div className="flex items-end">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={overlayGradient}
                  onChange={(e) => setOverlayGradient(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-sm text-[#2b0b0b]">Use gradient overlay</span>
              </label>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Target Audience</label>
          <textarea
            className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
            rows={3}
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            placeholder="Who are you targeting?"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Brand Name</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g., Creatify Co."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Brand Tagline</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={brandTagline}
              onChange={(e) => setBrandTagline(e.target.value)}
              placeholder="e.g., Where creativity meets intelligence."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Brand Name Size</label>
            <input
              type="number"
              min={16}
              max={64}
              step={1}
              value={brandNameSize}
              onChange={(e) => setBrandNameSize(Number(e.target.value) || 28)}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Tagline Size</label>
            <input
              type="number"
              min={12}
              max={36}
              step={1}
              value={brandTaglineSize}
              onChange={(e) => setBrandTaglineSize(Number(e.target.value) || 18)}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Overlay Position</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={overlayPosition}
              onChange={(e) => setOverlayPosition(e.target.value)}
            >
              <option value="above">Above Product</option>
              <option value="overlay">Overlay on Image</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Brand Logo (optional)</label>
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept="image/*"
              className="text-sm"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const reader = new FileReader()
                reader.onload = (ev) => {
                  const dataUrl = ev.target?.result
                  if (typeof dataUrl === 'string') setBrandLogo(dataUrl)
                }
                reader.readAsDataURL(file)
              }}
            />
            {brandLogo && (
              <>
                <img src={brandLogo} alt="Brand logo preview" className="h-12 w-12 object-cover rounded-md border" />
                <button
                  type="button"
                  onClick={() => setBrandLogo(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md"
                >
                  Clear
                </button>
              </>
            )}
          </div>
          <p className="text-xs text-[#2b0b0b]/70 mt-1">Logo will be placed above or near the product image in the visual.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Product Image (optional)</label>
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept="image/*"
              className="text-sm"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const reader = new FileReader()
                reader.onload = (ev) => {
                  const dataUrl = ev.target?.result
                  if (typeof dataUrl === 'string') setProductImage(dataUrl)
                }
                reader.readAsDataURL(file)
              }}
            />
            {productImage && (
              <>
                <img src={productImage} alt="Product preview" className="h-16 w-16 object-cover rounded-md border" />
                <button
                  type="button"
                  onClick={() => setProductImage(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded-md"
                >
                  Clear
                </button>
              </>
            )}
          </div>
          <p className="text-xs text-[#2b0b0b]/70 mt-1">We’ll use this to compose a visual mock with your brand color.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Platform</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              {platforms.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Campaign Goal</label>
            <select
              className="border border-[#2b0b0b] rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            >
              {goals.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Tone</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              {tones.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Aspect Ratio</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 w-full text-sm focus:ring-2 focus:ring-[#a65a5c]"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
            >
              <option value="1:1">1:1 (Square)</option>
              <option value="4:5">4:5 (Portrait)</option>
              <option value="9:16">9:16 (Vertical)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2b0b0b] mb-1">Brand Color</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={brandColor}
              onChange={(e) => setBrandColor(e.target.value)}
              className="h-10 w-10 rounded-md border border-gray-300"
              aria-label="Brand color picker"
            />
            <input
              type="text"
              value={brandColor}
              onChange={(e) => setBrandColor(e.target.value)}
              placeholder="#a65a5c"
              className="border border-gray-300 rounded-lg px-3 py-2 w-52 text-sm focus:ring-2 focus:ring-[#a65a5c]"
            />
            <span className="text-xs text-[#2b0b0b]/70">Use a hex color like #a65a5c</span>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={isLoading || !productDescription || !targetAudience}
          className="bg-[#f0e1e1] text-[#a65a5c] font-semibold py-2.5 px-4 rounded-lg hover:opacity-90 disabled:opacity-60 w-full"
        >
          {isLoading ? 'Generating...' : 'Generate Ad Creatives'}
        </button>
      </div>
    </section>
  )
}
