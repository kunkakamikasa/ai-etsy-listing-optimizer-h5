# AI Etsy Listing Optimizer H5 MVP

Mobile-first landing page for AI Etsy Listing Optimizer.

## Direction
- **direction_slug**: `ai_etsy_listing_optimizer`
- **visual_asset_manifest**: `/Users/yaphie/myfiles/内容方向素材库/ai_etsy_listing_optimizer/metadata/landing_visual/h5_mvp_visual_asset_manifest_v0.1.json`
- **manifest status**: `asset_pending=true` - Final visual assets are pending approval from nf-storefront-design

## Status
**skeleton_ready_visual_blocked** - Engineering skeleton complete, awaiting approved visual assets for:
- `h5_hero_mobile_before_after_listing_card`
- `h5_proof_card_four_fields`
- Account avatar and other final imagery

## Tech Stack
- Next.js 14+ (App Router)
- React + TypeScript
- Tailwind CSS
- GA4 Analytics

## Features
- 3-step flow: paste listing → choose product type → get checklist + rewrite preview
- Mobile-first hero (390x844 acceptance viewport)
- Before/After proof card (4 fields: title/tags/photo order/description)
- GA4 tracking with UTM parameter support
- Structural placeholders for final visual assets

## UTM Schema
- `platform`
- `published_asset_id`
- `base_video_id`
- `cta_module_id`
- `product_type`
- `hook_type`

## Copy Strategy (locked)
- **Hero**: "Turn one Etsy listing into a clearer title, tags, and buyer-friendly description."
- **Trust disclaimer**: "Not affiliated with Etsy. Suggestions only — no sales guarantee. Review before publishing."
- **CTA**: "Run a listing check"

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
npm run build
npm run lint
npx tsc --noEmit
```

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Deployment
- **Suggested subdomain**: `listingcheck.wouldbetterai.com`
- **Vercel project**: `ai-etsy-listing-optimizer-h5`

## Visual Asset Notes
Current implementation uses structural placeholders only. No generic SaaS dashboards, real Etsy UI screenshots, fake reviews, or fake revenue charts are used. Final visual assets must come from approved manifest.
