/**
 * skills-matrix.js — Seamless Dual-Track Logo Marquee & Title Scan
 * Clones each marquee group once for a seamless -50% CSS loop (no fake loading, no idle timers).
 */

export function initSkillsMatrix() {
  const tracks = document.querySelectorAll('#s3 .skill-marquee__track');
  tracks.forEach((track) => {
    const firstGroup = track.querySelector('.skill-marquee__group');
    if (!firstGroup || track.children.length > 1) return;

    const clone = firstGroup.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
}

export function onSkillsSectionActivate() {
  const titleScan = document.getElementById('skills-title-scan');
  if (!titleScan) return;

  titleScan.classList.remove('scanning');
  void titleScan.offsetWidth;
  titleScan.classList.add('scanning');
}
