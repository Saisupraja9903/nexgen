import styles from "./project-banner-background.module.css";

/** Decorative track contours and light sweeps, scoped to the Projects banner. */
export function ProjectBannerBackground() {
  return (
    <div aria-hidden="true" className={styles.background}>
      <div className={styles.glow} />
      <svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" focusable="false" className={styles.contours}>
        <g fill="none" stroke="currentColor" strokeWidth="1">
          {[0, 1, 2, 3, 4].map((lane) => (
            <path key={lane} d={`M -200 ${720 + lane * 36} C 240 ${310 + lane * 36}, 650 ${1080 + lane * 36}, 1040 ${510 + lane * 36} S 1400 ${110 + lane * 36}, 1800 ${220 + lane * 36}`} />
          ))}
        </g>
        <path className={styles.highlight} d="M -200 792 C 240 382, 650 1152, 1040 582 S 1400 182, 1800 292" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}
