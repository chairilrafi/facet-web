interface Props {
  /** warna section sebelumnya (atas) */
  from?: string;
  /** warna section berikutnya (bawah) */
  to?: string;
  /** warna section berikutnya (bawah) */
  flip?: boolean;
}

/**
 * CrystalDivider — pemisah antar-section bersudut facet.
 * Menggantikan garis datar. DESIGN.md §5.
 */
export default function CrystalDivider({ from = "#ffffff", to = "#f8fafc", flip = false }: Props) {
  return (
    <div
      aria-hidden="true"
      className="relative h-14 w-full md:h-20"
      style={{ background: to }}
    >
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className={"absolute inset-0 h-full w-full " + (flip ? "rotate-180" : "")}
      >
        <polygon points="0,0 1200,0 1200,34 600,80 0,34" fill={from} />
        <polyline points="0,34 600,80 1200,34" fill="none" stroke="#dfe5ee" strokeWidth="1" />
      </svg>
    </div>
  );
}
