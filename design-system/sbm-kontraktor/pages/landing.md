# SBM Kontraktor — Landing Page Design Override

> Overrides `design-system/sbm-kontraktor/MASTER.md` with locked official brand tokens and architectural editorial layout rules for **CV. Singo Bangun Mandiri (SBM Kontraktor)**.

## Locked Brand Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-sbm-red` | `#E11D2E` | Primary CTAs, accent rules, index markers, active filters (<= 10% visual area) |
| `--color-sbm-red-hover` | `#DC2626` | Primary button hover state |
| `--color-sbm-dark` | `#111827` | Primary headings, top preview bar, dark contrast section, footer, secondary solid buttons |
| `--color-sbm-dark-elevated` | `#1F2937` | Elevated cards/hover states on dark sections (`border: rgba(255,255,255,0.10)`) |
| `--color-sbm-white` | `#FFFFFF` | Primary light canvas & crisp surfaces |
| `--color-sbm-surface` | `#F9FAFB` | Alternating section backgrounds & subtle panels |
| `--color-sbm-border` | `#E5E7EB` | Architectural hairline borders & grid dividers |
| `--color-sbm-text-secondary` | `#4B5563` | Primary body copy (7.56:1 on `#FFFFFF`) |
| `--color-sbm-text-muted` | `#6B7280` | Metadata & micro-labels (4.83:1 on `#FFFFFF`) |
| `--color-sbm-wa` | `#25D366` | Floating WhatsApp button (`hover: #1EBE5D`) |

> Dark-surface contrast rule: Never place small `#E11D2E` text directly on `#111827`. Use `#F87171` (6.9:1) or `#FFFFFF` on `#E11D2E` pills/bars for dark sections.

## Locked Typography

- **Headings (`h1`–`h6`)**: `Plus Jakarta Sans` (`600`, `700`, `800`), tight tracking, `text-wrap: balance`
- **Body & UI**: `Inter` (`400`, `500`, `600`, `700`), `15px–16px`, `leading-relaxed`

## Anti–AI Slop Visual Direction (Modern Swiss Architectural Editorial)

1. Zero decorative glowing orbs, neon blur blobs, rainbow gradients, or gimmicky bounce motion.
2. Varied section composition rhythm across all 9 mandatory sections:
   - Hero: Asymmetric editorial split with unobstructed architectural photo + integrated bottom legality monograph plate + full-width 3-cell Swiss trust bar.
   - Layanan (`#layanan`): Joined Swiss hairline 3-column architectural specification grid (`01`–`03`).
   - Kenapa Pilih SBM? (`#111827`): Sticky 4-col editorial intro + 8-col 2x2 hairline specification matrix (`gap-px bg-white/10`).
   - Portofolio (`#portofolio`): Curated studio gallery with segmented tabs, unboxed editorial captions, and 2-column architectural Lightbox modal with keyboard focus management.
   - Alur Kerja (`#alur-kerja`): Precision horizontal/vertical construction stage timeline (`01`–`04`) without repetitive boxed cards.
   - FAQ (`#faq`): 2-column sticky intro + hairline-divided accordion (first open by default) + compact dark CTA banner directly below.
   - Lokasi & Footer (`#lokasi`): Unified split card (office info + social links + Google Maps CTA | edge-to-edge Maps iframe), clean dark architectural footer with bottom clearance for Floating WA.
