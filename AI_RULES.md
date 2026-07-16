# AI Rules

Jangan menggunakan framework.

Gunakan HTML, CSS, dan JavaScript murni.

Utamakan clean code.

Gunakan semantic HTML.

Seluruh komponen harus reusable.

Pisahkan setiap fitur ke file yang sesuai.

Pastikan website responsive.

Optimalkan performa.

Gunakan animasi yang halus.

Inspirasi visual berasal dari halaman Wallpaper Punishing Gray Raven.

Jangan menyalin aset, gambar, ikon, maupun kode dari website tersebut.

Fokus pada nuansa futuristic premium.

Setiap perubahan harus mempertahankan konsistensi desain.

Jika membuat komponen baru, sesuaikan dengan design system.

Selalu gunakan CSS Variables.

Selalu dokumentasikan file baru.

Pastikan kode mudah dipahami dan mudah dikembangkan.

All sections must reuse existing components whenever possible.

Do not duplicate UI.

Create reusable components.

Section Header must be reusable.
## Interaction Rules

Do not add animations unless explicitly required.

Every animation must have a purpose.

If an animation does not improve usability, remove it.

Prioritize:

- Layout
- Composition
- Spacing
- Typography

over visual effects.

Desktop is the primary experience.

Mobile must preserve the same interaction philosophy with reduced rendering cost.

## Documentation Authority

PGR_DESIGN_LANGUAGE.md defines the design philosophy. Read it before making visual decisions.

DESIGN_SYSTEM.md defines all tokens and component specifications. Use only values from this document.

INTERACTION_SYSTEM.md defines all interaction behavior. No interaction is implemented without a rule in this document.

If a decision is not covered by any document, choose the most minimal and purposeful option.

Do not imitate visual effects from the reference website. Imitate its discipline and restraint.

Do not add scroll-triggered animations. Content must be visible on arrival.

Do not add looping, pulsing, or unsolicited motion of any kind.

## Golden Rule

Never redesign an existing interaction unless explicitly requested.

Never remove an existing feature to implement a new one.

Improve incrementally.

Preserve the current architecture.

Modify only the requested feature.

The project must evolve through small refinements instead of large redesigns.