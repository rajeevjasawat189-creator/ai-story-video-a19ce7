# KP Story to Video AI — Plan

1. **Brand, theme & homepage** — DONE. Dark purple/blue theme, logo, header/footer, Hindi/English toggle, full homepage with AI-generated style artwork.
2. **Story Studio foundations** — PARTLY DONE. Done: on-device story analysis and scene splitting (`src/lib/story-analysis.ts`), TXT/DOCX import (`src/lib/story-files.ts`), local drafts (`src/lib/drafts.ts`), catalog of styles/durations/qualities/voices/plans (`src/lib/catalog.ts`), story editor component (`src/components/studio/story-editor.tsx`). Remaining: `/create` route assembling editor + scene list + style/duration/quality + voice pickers + "AI setup status" panel.
3. **Pages** — TODO: `/projects`, `/pricing`, `/login` routes (header already links to them).
4. **Accounts** — TODO: Netlify Identity signup/login/logout, dashboard, free credits.
5. **Data** — TODO: Netlify Database for projects, renders, credits, payments, download history; Netlify Blobs for images, audio, MP4s.
6. **AI pipeline** — TODO: scene direction (AI Gateway), key-frame images (Gemini image), video clips & voice (external providers, server-side keys; show setup instructions when missing), FFmpeg assembly in background functions with status tracking and retry.
7. **Editor** — TODO: preview, per-scene edits, swap media, voice/music/subtitle edits, MP4 download.
8. **Monetization** — TODO: Razorpay (UPI) subscriptions monthly/yearly and credit packs with webhook verification.
9. **Admin dashboard** — TODO: users, subscriptions, credits, generations, payments, AI usage, analytics.
