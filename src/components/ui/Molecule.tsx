import styles from "./Molecule.module.scss";

/** Motivo molecular (rede de nós) — assinatura científica da marca. aria-hidden. */
export function Molecule({ className }: { className?: string }) {
  return (
    <svg
      className={[styles.molecule, className].filter(Boolean).join(" ")}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.5">
        <path d="M80 120 L200 80 L300 150 L260 270 L130 300 L80 120 M200 80 L260 270 M80 120 L260 270 M300 150 L130 300" />
      </g>
      <g fill="currentColor">
        <circle cx="80" cy="120" r="8" />
        <circle cx="200" cy="80" r="11" />
        <circle cx="300" cy="150" r="7" />
        <circle cx="260" cy="270" r="9" />
        <circle cx="130" cy="300" r="6" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.7">
        <circle cx="200" cy="80" r="20" />
        <circle cx="260" cy="270" r="16" />
      </g>
    </svg>
  );
}
