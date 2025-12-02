import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

router.post('/generate-visual', async (req, res) => {
  try {
    const { concept, platform, tone, productDescription, brandColor, productImage, aspectRatio, brandName, brandTagline, brandLogo, brandNameSize, brandTaglineSize, overlayPosition, overlayBgColor, overlayGradient } = req.body || {};
    if (!concept || !platform || !tone || !productDescription) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // Validate brand color (#RRGGBB) or default
    const hex = typeof brandColor === 'string' && /^#?[0-9a-fA-F]{6}$/.test(brandColor)
      ? (brandColor.startsWith('#') ? brandColor : `#${brandColor}`)
      : '#a65a5c';

    // Validate overlay background color
    const overlayHex = typeof overlayBgColor === 'string' && /^#?[0-9a-fA-F]{6}$/.test(overlayBgColor)
      ? (overlayBgColor.startsWith('#') ? overlayBgColor : `#${overlayBgColor}`)
      : '#000000';

    // Aspect ratio mapping
    const ar = typeof aspectRatio === 'string' ? aspectRatio : '1:1';
    let canvasWidth = 1024, canvasHeight = 1024, openaiSize = '1024x1024';
    if (ar === '4:5') {
      canvasWidth = 1024; canvasHeight = 1280; // SVG
      openaiSize = '1024x1024'; // closest supported size
    } else if (ar === '9:16') {
      canvasWidth = 1024; canvasHeight = 1792; // SVG
      openaiSize = '1024x1792';
    }

    const noKey = !process.env.OPENAI_API_KEY;
    const mockMode = process.env.MOCK_MODE === 'true' || noKey;

    // If in mock mode OR a product image was provided, compose an SVG with the image embedded
    if (mockMode || productImage) {
      const safeConcept = String(concept).replace(/&/g, '&amp;');
      const safeBrand = (brandName ? String(brandName) : '').replace(/&/g, '&amp;');
      const safeTagline = (brandTagline ? String(brandTagline) : '').replace(/&/g, '&amp;');
      const leftW = Math.round(canvasWidth * 0.48);
      const imgBoxSize = Math.round(Math.min(canvasWidth * 0.42, canvasHeight * 0.35));
      const imgX = canvasWidth - imgBoxSize - Math.round(canvasWidth * 0.06);
      const imgY = Math.round(canvasHeight * 0.32);
      const headerY = 96;
      const infoY = 160;
      const chipY = 176;
      const textBoxY = 240;
      const textBoxH = Math.round(canvasHeight * 0.52);
      const bnSize = Number(brandNameSize) || 28;
      const btSize = Number(brandTaglineSize) || 18;
      const isOverlay = overlayPosition === 'overlay';
      const brandY = isOverlay ? imgY + 20 : imgY - 64;
      const taglineY = isOverlay ? brandY + btSize + 8 : imgY - 28;
      const logoSize = 40;
      const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns='http://www.w3.org/2000/svg' width='${canvasWidth}' height='${canvasHeight}'>
  <defs>
    <style><![CDATA[
      .t{font: 700 38px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; fill:#111827;}
      .s{font: 500 22px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; fill:#374151;}
      .b{fill:#F9FAFB;stroke:${hex};stroke-width:6;rx:32;ry:32;}
      .chip{fill:${hex}; rx:14; ry:14;}
      .chipText{font:600 18px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; fill:#fff;}
      .bn{font: 800 ${bnSize}px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; fill:${isOverlay ? '#ffffff' : '#111827'};}
      .bt{font: 600 ${btSize}px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; fill:${isOverlay ? '#f3f4f6' : '#374151'};}
    ]]></style>
    <clipPath id='r'><rect x='${imgX}' y='${imgY}' width='${imgBoxSize}' height='${imgBoxSize}' rx='28' ry='28'/></clipPath>
    <clipPath id='logoR'><rect x='0' y='0' width='40' height='40' rx='10' ry='10'/></clipPath>
    ${overlayGradient ? `<linearGradient id='gradOverlay' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='${overlayHex}' stop-opacity='0.9'/>
      <stop offset='100%' stop-color='${overlayHex}' stop-opacity='0.2'/>
    </linearGradient>` : ''}
  </defs>
  <rect class='b' x='12' y='12' width='${canvasWidth - 24}' height='${canvasHeight - 24}' />
  <text class='t' x='48' y='${headerY}'>créatïfy Visual</text>
  <text class='s' x='48' y='${infoY}'>Tone: ${tone} • Platform: ${platform} • AR: ${ar}</text>
  <rect class='chip' x='48' y='${chipY}' width='280' height='34'/>
  <text class='chipText' x='62' y='${chipY + 23}'>Brand Color ${hex}</text>
  <rect x='48' y='${textBoxY}' width='${leftW}' height='${textBoxH}' rx='24' ry='24' fill='#ffffff' stroke='${hex}' stroke-width='4'/>
  <foreignObject x='64' y='${textBoxY + 20}' width='${leftW - 32}' height='${textBoxH - 40}'>
    <div xmlns='http://www.w3.org/1999/xhtml' style='font: 600 28px system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color:#111827; line-height:1.4; white-space:pre-wrap;'>${safeConcept}</div>
  </foreignObject>
  ${isOverlay ? `<rect x='${imgX}' y='${imgY}' width='${imgBoxSize}' height='${Math.max(logoSize + bnSize + btSize + 40, 120)}' rx='28' ry='28' ${overlayGradient ? "fill='url(#gradOverlay)'" : `fill='${overlayHex}' fill-opacity='0.85'`}/>` : ''}
  ${brandLogo ? `<image x='${isOverlay ? imgX + 16 : 48}' y='${(isOverlay ? brandY : brandY) - 6}' width='${logoSize}' height='${logoSize}' href='${brandLogo}' clip-path='url(#logoR)' preserveAspectRatio='xMidYMid slice'/>` : ''}
  ${brandLogo ? `<rect x='${(isOverlay ? imgX + 16 : 48) - 2}' y='${(isOverlay ? brandY : brandY) - 8}' width='${logoSize + 4}' height='${logoSize + 4}' rx='10' ry='10' fill='none' stroke='${isOverlay ? '#ffffff' : hex}' stroke-width='2'/>` : ''}
  <text class='bn' x='${brandLogo ? (isOverlay ? imgX + 16 + logoSize + 12 : 48 + logoSize + 12) : (isOverlay ? imgX + 16 : 48)}' y='${brandY}'>${safeBrand}</text>
  <text class='bt' x='${brandLogo ? (isOverlay ? imgX + 16 + logoSize + 12 : 48 + logoSize + 12) : (isOverlay ? imgX + 16 : 48)}' y='${taglineY}'>${safeTagline}</text>
  ${productImage ? `<image x='${imgX}' y='${imgY}' width='${imgBoxSize}' height='${imgBoxSize}' href='${productImage}' clip-path='url(#r)' preserveAspectRatio='xMidYMid slice'/>` : ''}
  <rect x='${imgX - 16}' y='${imgY - 16}' width='${imgBoxSize + 32}' height='${imgBoxSize + 32}' rx='36' ry='36' fill='none' stroke='${hex}' stroke-width='4'/>
</svg>`;
      const dataUrl = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
      return res.json({ imageUrl: dataUrl });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `Design a single social ad concept image for: "${productDescription}"
Platform: ${platform}
Tone: ${tone}
Concept: ${concept}
Style: modern, clean, soft shadows, rounded corners, high contrast focal point, brand accent color ${hex}.
Output: photoreal or high-quality illustration suitable for social media, aspect ratio ${ar}.`;

    const response = await openai.images.generate({
      model: 'gpt-image-1',
      prompt,
      size: openaiSize,
      quality: 'high',
    });

    const b64 = response?.data?.[0]?.b64_json;
    if (!b64) {
      return res.status(500).json({ error: 'Failed to generate image.' });
    }

    const dataUrl = `data:image/png;base64,${b64}`;
    return res.json({ imageUrl: dataUrl });
  } catch (error) {
    console.error('Error in /api/generate-visual:', error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
