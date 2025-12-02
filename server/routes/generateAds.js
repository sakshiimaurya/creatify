import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

router.post('/generate-ads', async (req, res) => {
  try {
    const { productDescription, targetAudience, platform, goal, tone } = req.body || {};

    // Basic validation
    if (!productDescription || !targetAudience || !platform || !goal || !tone) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // Mock mode: allow demo without API key
    const noKey = !process.env.OPENAI_API_KEY;
    const mockMode = process.env.MOCK_MODE === 'true' || noKey;
    if (mockMode) {
      // Generate punchier mock content tailored to inputs
      const fun = tone.toLowerCase() === 'fun';
      const bold = tone.toLowerCase() === 'bold';
      const emoji = fun ? '✨' : bold ? '🚀' : '';
      const shortName = productDescription.length > 28 ? `${productDescription.slice(0, 25)}…` : productDescription;

      const mock = {
        ads: [
          {
            title: `${emoji} ${shortName}: Made for ${targetAudience}`.trim(),
            hook: `${emoji} Scroll-stopper: ${productDescription.slice(0, 64)}…`.trim(),
            body: `On ${platform}, lead with a catchy, ${tone.toLowerCase()} tagline. Spotlight 1 core benefit, a quick proof point, and a clean visual beat. Perfect for ${targetAudience} aiming to ${goal.toLowerCase()}.`,
            cta: 'Shop Now',
          },
          {
            title: `${emoji} Tagline That Sticks`.trim(),
            hook: `"${shortName} — built for your day, loved by ${targetAudience}."`,
            body: `Use fast cuts and dynamic captions. Start with the pain, flash the payoff, land a memorable line. Keep it platform-native for ${platform}.`,
            cta: 'Learn More',
          },
          {
            title: `${emoji} Meet Your New Go-To`.trim(),
            hook: `Stop the scroll with a bold opener for ${targetAudience}.`,
            body: `Show the product in-context. Layer a 3-beat story: Problem → Payoff → Proof. Wrap with urgency. Ideal for ${goal} on ${platform}.`,
            cta: 'Get Started',
          },
        ],
        visualConcepts: [
          'Snap-to-POV unboxing with punchy on-screen taglines',
          'Hero macro + animated benefit callouts (3 beats)',
          'UGC-style testimonial with captions and quick cuts',
        ],
        ctaSuggestions: [
          'Shop Now',
          'Get Started',
          'Learn More',
          'Try It Free',
          'Claim Your Offer',
        ],
        hashtags: [
          'adcreative',
          'marketing',
          'socialmedia',
          'digitalmarketing',
          'branding',
          'contentmarketing',
          'onlinemarketing',
          'growth',
          'startup',
          'creatify',
        ],
      };
      return res.json(mock);
    }

    const systemMessage =
      'You are Creatify, an AI that generates fun, creative, high-converting social ad concepts. Craft catchy, memorable taglines and vivid hooks tailored to the product, audience, platform, goal, and tone. Use platform-native style (e.g., short punchy lines for TikTok/Instagram, more polished for LinkedIn). Respond ONLY with valid JSON following the exact required schema. No explanations.';

    const userMessage = `Generate ad creatives using the following:\n\nProduct: ${productDescription}\nTarget Audience: ${targetAudience}\nPlatform: ${platform}\nGoal: ${goal}\nTone: ${tone}\n\nReturn a JSON object matching exactly this interface:\n\ninterface CreatifyResponse {\n  ads: {\n    title: string;\n    hook: string;\n    body: string;\n    cta: string;\n  }[];\n  visualConcepts: string[];\n  ctaSuggestions: string[];\n  hashtags: string[];\n}\n\nCreative guidance:\n- Make the title a tagline-forward line users remember.\n- Use a strong, scroll-stopping hook (can be a short sentence or quoted line).\n- Keep the body punchy, benefit-led, and platform-native.\n- Align tone precisely with the requested tone.\n- Avoid generic fluff; be specific to the product and audience.\n\nRules:\n- Return exactly 3 ads.\n- Return exactly 3 visualConcepts.\n- Return exactly 5 ctaSuggestions.\n- Return exactly 10 hashtags.\n- Respond with ONLY raw JSON. No markdown. No comments.`;

    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.7,
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userMessage }
      ]
    });

    const content = completion?.choices?.[0]?.message?.content?.trim() || '';

    try {
      const parsed = JSON.parse(content);
      return res.json(parsed);
    } catch (err) {
      console.error('JSON parse error from OpenAI response:', err, content);
      return res.status(500).json({ error: 'Failed to parse AI response as JSON.' });
    }
  } catch (error) {
    console.error('Error in /api/generate-ads:', error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
