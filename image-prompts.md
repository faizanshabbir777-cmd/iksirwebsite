# IKSIR — Gemini (Nano Banana 2) Image Generation Brief

> **How to use this file:** Paste this entire document into Gemini (model: `gemini-2.5-flash-image`, the "Nano Banana 2" image model). Gemini will read the master brand brief at the top, then generate every image listed below. Save each output to the exact path shown. After all images are saved, drop the `public/brand/` folder back into the IKSIR repo and reload the homepage — every placeholder will hydrate into a real image.
>
> **Slot numbers** in this file match the placeholder cards rendered in the homepage (`#01`, `#11`, `#17`, etc.) so you can map prompts to slots visually.

---

## 1. Brand brief — read this first

You are art-directing imagery for **IKSIR**, a premium British supplement brand. Hero product: **IKSIR GlowSync™** — a cycle-aligned creatine + collagen beauty formula in an upright stand-up pouch with a HMC halal certification mark and an embossed Islamic geometric tessellation pattern. The brand benchmark is **ARMRA** ($120M+ rev) and **AG1** ($1.2B valuation): minimalist, editorial, clinical-yet-warm, generous whitespace, custom photography, never stock.

**Audience:** UK women 25–45. Premium wellness. Inclusive of Muslim women (hijabi and non-hijabi), South Asian, Black, Mediterranean and white. Modest, real, never glossy.

**Heritage layer:** The word "elixir" comes from the Arabic _al-iksir_. The geometric tessellation pattern on the pouch is a real 16-point Islamic star — the same family of geometry that decorates the Alhambra. It is the brand's visual signature and should appear on the pouch (embossed) and occasionally in the background as a subtle textile or carved detail.

### Master style guide

- **Palette:** Forest green `#0F2E1F` · Gold `#B8963E` · Parchment `#F5F3EE` · Charcoal `#3A3A3A` · accent Blush `#E8C4B8`
- **Lighting:** Soft natural window light, warm colour temperature (~3500K). Golden hour where outdoors. Never fluorescent. Never clinical-cold.
- **Camera:** 85mm equivalent, f/2.0–f/2.8, very gentle film grain. Shallow depth of field but never gimmicky bokeh balls.
- **Composition:** Rule of thirds, generous negative space, slightly off-centre. AG1 / ARMRA / Aesop / Le Labo references.
- **Surfaces:** Travertine, raw linen, bone paper, brushed brass, unpolished marble, light oak. Never plastic. Never glossy.
- **Mood:** Apothecary meets biotech. Quiet, considered, expensive. The viewer should feel it costs £350, not £35.

### Forbidden / negative prompts (apply to every image unless overridden)

- No text, no logos, no watermarks, no captions, no labels overlaid by you
- No plastic packaging, no shrink wrap, no garish gradients
- No oversaturation, no HDR look, no fake bokeh balls, no lens flare
- No stock-photo grins, no thumbs-up, no exaggerated poses
- No immodest framing
- No AI-art tells: extra fingers, melted hands, warped jewellery, distorted ears, garbled text on packaging
- No pure white clinical lab backgrounds (use warm parchment/travertine instead)
- No smoke, no glitter, no sparkles, no mystical "wellness" clichés

### Output rules

- File format: **JPG** at quality 88 unless the prompt explicitly says PNG with transparency
- Match the dimensions exactly. Save to the exact path under `public/brand/...`
- Generate sequentially. After each image, reply with the path you saved it to
- At the end, output a single checklist of all 14 saved file paths

---

## 2. Image slots

### Slot #01 — Hero pouch

```
Filename:    public/brand/hero-pouch.jpg
Aspect:      4:5
Dimensions:  1600 × 2000
```

**Prompt:** Editorial product still life. The IKSIR GlowSync™ stand-up pouch — matte parchment-coloured kraft material with a deep forest-green panel and a subtly embossed Islamic geometric tessellation pattern that catches the raking light — stands upright on an unpolished travertine kitchen counter. Beside it, a tall clear glass of strawberry-pink liquid (water mixed with the powder) and a small brushed-brass scoop. Soft early-morning window light from the left, warm 3500K, gentle film grain. Shallow depth of field. Generous negative space top-right. The pouch is hero. Composition feels like Aesop or Le Labo product photography. Camera 85mm f/2.0.

**Negative:** plastic finish, glossy reflections, glitter, fake bokeh balls, lens flare, garbled text on the pouch, oversaturation, harsh shadows, white seamless lab background.

---

### Slot #11 — Testimonial avatar 1

```
Filename:    public/brand/testimonial-1.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 29-year-old British Muslim woman wearing a quiet beige hijab. Slight smile, looking just past the camera, calm and self-assured. Warm parchment background. Window light from camera-left. Editorial portrait quality, like a Stylist magazine feature. 85mm equivalent, shallow depth of field, gentle grain.

**Negative:** harsh studio light, exaggerated smile, fake teeth whitening, jewellery distortion, garbled earring shapes, oversaturation.

---

### Slot #12 — Testimonial avatar 2

```
Filename:    public/brand/testimonial-2.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 34-year-old South Asian British woman, long dark hair pulled back, simple linen shirt. Calm, composed, professional. Looking towards the camera with a small, real smile. Warm parchment background. Window light from camera-right. Editorial quality.

**Negative:** glossy retouching, plastic skin, exaggerated pose, garbled jewellery.

---

### Slot #13 — Testimonial avatar 3

```
Filename:    public/brand/testimonial-3.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 41-year-old Black British woman, short natural hair, cream silk blouse. Warm honest expression, slight off-camera glance. Soft golden window light. Editorial portrait, magazine quality.

**Negative:** stock photo poses, exaggerated grin, harsh shadow under chin, oversaturation.

---

### Slot #14 — Testimonial avatar 4

```
Filename:    public/brand/testimonial-4.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 36-year-old Mediterranean British woman, olive skin, dark brown hair, soft natural makeup. Quiet smile, looking just past camera. Warm parchment wall background. Window light from camera-left.

**Negative:** plastic skin, harsh studio light, fake teeth, distorted earrings.

---

### Slot #15 — Testimonial avatar 5

```
Filename:    public/brand/testimonial-5.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 27-year-old British Muslim woman wearing a soft cream hijab, modest cream knit jumper. Looking thoughtfully off-camera, half-smile. Warm window light, parchment background. Editorial quality, like a Vogue beauty feature.

**Negative:** harsh light, exaggerated smile, distorted hands or jewellery.

---

### Slot #16 — Testimonial avatar 6

```
Filename:    public/brand/testimonial-6.jpg
Aspect:      1:1
Dimensions:  600 × 600
```

**Prompt:** Soft natural-light portrait of a 38-year-old white British woman, shoulder-length blonde hair, no makeup, faint natural freckles. Calm, real expression, small genuine smile. Soft window light from camera-right, warm parchment background.

**Negative:** retouched plastic skin, exaggerated grin, glossy lips, harsh studio shadows.

---

### Slot #17 — Halal QR-to-certificate flow

```
Filename:    public/brand/halal-qr-flow.jpg
Aspect:      5:6
Dimensions:  1500 × 1800
```

**Prompt:** A woman's hand holds the IKSIR GlowSync™ stand-up pouch upright on a travertine surface. An iPhone is held in her other hand, mid-scan, pointing at a small QR code on the back of the pouch. The phone screen is clearly visible and shows a clean, minimal certificate page (just shapes — no readable text) with a subtle green check mark and a small geometric pattern at the top, suggesting a halal certificate. Soft warm window light, generous negative space, editorial composition. Documentary product photography quality.

**Negative:** garbled text on phone screen, distorted fingers, plastic-looking pouch, harsh fluorescent light, AI-generated phone interface tells.

---

### Slot #18 — Edhi ambulance

```
Filename:    public/brand/edhi-ambulance.jpg
Aspect:      4:5
Dimensions:  1200 × 1500
```

**Prompt:** Documentary photograph of a single white Edhi Foundation ambulance parked on a quiet Karachi side street at dawn. Warm soft daylight catching the metalwork. The ambulance is the subject, framed slightly off-centre with negative space above. Realistic, dignified, photojournalistic — National Geographic quality. No people. No text overlays.

**Negative:** dramatic action shot, motion blur, oversaturation, cinematic colour grading, garbled signage on the vehicle.

---

### Slot #19 — Edhi women's shelter

```
Filename:    public/brand/edhi-shelter.jpg
Aspect:      4:5
Dimensions:  1200 × 1500
```

**Prompt:** Documentary photograph of a quiet courtyard inside an Edhi Foundation women's shelter. A pair of hands kneading dough on a wooden table in soft afternoon light. We see the hands and dough only — no faces. Warm earth tones, realistic, dignified. Natural daylight. Photojournalistic style.

**Negative:** poverty cliché, dramatic lighting, sentimental staging, oversaturation, faces.

---

### Slot #20 — Edhi orphanage classroom

```
Filename:    public/brand/edhi-orphanage.jpg
Aspect:      4:5
Dimensions:  1200 × 1500
```

**Prompt:** Documentary photograph from the back of an Edhi Foundation orphanage classroom. We see the back of children's heads at low wooden desks, the back of a teacher in soft daylight at the front, a window pouring warm light across the room, books on the desks. Dignified, realistic, never sentimental. Photojournalistic National Geographic style.

**Negative:** front-facing close-ups of children, identifiable faces, sad framing, dramatic shadows, oversaturation.

---

### Slot #21 — Edhi volunteers

```
Filename:    public/brand/edhi-volunteers.jpg
Aspect:      4:5
Dimensions:  1200 × 1500
```

**Prompt:** Documentary photograph of two Edhi Foundation volunteers in plain white shirts loading cardboard supply boxes into the back of a vehicle, at golden hour. Captured from behind/side so faces are obscured or out of focus. Quiet competence. Realistic, dignified, photojournalistic. Soft warm light.

**Negative:** posed group shot, smiling at camera, cinematic action, oversaturation.

---

### Slot #22 — Final CTA product hero

```
Filename:    public/brand/product-glowsync-detail.jpg
Aspect:      4:5
Dimensions:  1600 × 2000
```

**Prompt:** Premium product still life. The IKSIR GlowSync™ stand-up pouch front-and-centre on a travertine surface, the embossed geometric tessellation pattern catching raking light from the upper left. A small brushed-brass scoop tipped beside it with a tiny mound of fine pale-pink powder. A tall clear glass of strawberry-pink liquid behind. A single dried saffron stigma resting on the travertine for accent. Soft warm window light, generous negative space top, very shallow depth of field. Aesop / Le Labo / ARMRA quality. Camera 85mm f/2.0.

**Negative:** plastic packaging, glossy reflections, garbled text on the pouch, harsh shadow, lens flare, oversaturation, glitter, sparkles.

---

### Slot #23 — Open Graph cover (social share card)

```
Filename:    public/brand/og-cover.jpg
Aspect:      1.91:1
Dimensions:  1200 × 630
```

**Prompt:** Editorial wide composition. The IKSIR GlowSync™ pouch stands on the right third of the frame on travertine, in soft warm window light. The left two-thirds is generous negative space — slightly textured warm parchment wall — for the brand wordmark to be overlaid by the developer in code. A subtle hint of the geometric tessellation pattern fades in at the very edge. Premium, quiet, expensive.

**Negative:** centred composition, busy background, harsh shadow, oversaturation, garbled text.

---

## 3. Closing instructions for Gemini

After generating all 14 images:

1. Confirm each was saved to its exact `public/brand/...` path.
2. Confirm dimensions match exactly (you may need to crop, never stretch).
3. Reply with a single markdown checklist of all 14 paths so the user can verify before committing.

If any image cannot match the brief on the first attempt (e.g. AI-art tells, garbled hands, distorted geometry), regenerate it before moving on. Quality bar: **a customer should look at the homepage and assume the brand spent £50,000+ on the photography**.
