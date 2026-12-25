import type { CSSProperties } from "react";

export type StateIllustrationVariant =
  | "empty"
  | "full"
  | "404"
  | "500"
  | "detail"
  | "expired"
  | "offline"
  | "loading"
  | "limit"
  | "single"
  | "notice";

export type StateIllustrationSize = "sm" | "md" | "lg";

export interface StateIllustrationProps {
  variant: StateIllustrationVariant;
  size?: StateIllustrationSize;
  /** Optional label override for chips/mono codes (e.g. "Memuat slot", "3 / 3 aktif"). */
  label?: string;
  /** Optional secondary mono label override (e.g. "GET · 503" for offline variant). */
  sublabel?: string;
  /** Render the subtle tinted card backdrop behind the field. */
  framed?: boolean;
  /** Use the larger 520×300 hero proportions for full-page 404 / 500 views. */
  hero?: boolean;
  className?: string;
  /** Accessible title; when omitted the graphic is marked aria-hidden. */
  title?: string;
}

const SIZE_CLASSES: Record<StateIllustrationSize, string> = {
  sm: "w-[96px] h-[72px]",
  md: "w-[160px] h-[120px]",
  lg: "w-[312px] h-[200px]",
};

const HERO_SIZE_CLASS = "w-full max-w-[520px] aspect-[520/300]";

const PRIMARY = "var(--brand-primary, #2F5FE0)";
const INK = "var(--brand-ink, #0A1533)";
const SURFACE = "var(--brand-surface, #FFFFFF)";
const TINT = "var(--brand-tint, #F1F4F9)";
const BORDER = "var(--brand-border, #DFE5EE)";
const FONT_BODY = "var(--brand-font, Inter, system-ui, sans-serif)";
const FONT_MONO =
  "var(--brand-font-mono, 'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace)";
const AMBER = "var(--bk-amber, #C08A3E)";
const AMBER_SOFT = "var(--bk-amber-soft, #F6ECD9)";
const AMBER_INK = "var(--bk-amber-ink, #7A5418)";

const TICK_XS = [72, 103, 134, 165, 196, 227] as const;

function TicksGrid({
  topY = 58,
  bottomY = 112,
  renderTick,
}: {
  topY?: number;
  bottomY?: number;
  renderTick: (x: number, y: number, row: "top" | "bottom", col: number) => React.ReactNode;
}) {
  return (
    <>
      {TICK_XS.map((x, col) => renderTick(x, topY, "top", col))}
      {TICK_XS.map((x, col) => renderTick(x, bottomY, "bottom", col))}
    </>
  );
}

function NetLine({
  x = 64,
  y = 99,
  width = 184,
  stroke = INK,
  opacity = 1,
  dashed = false,
  className,
  showPosts = true,
}: {
  x?: number;
  y?: number;
  width?: number;
  stroke?: string;
  opacity?: number;
  dashed?: boolean;
  className?: string;
  showPosts?: boolean;
}) {
  return (
    <g opacity={opacity} className={className}>
      {showPosts ? (
        <>
          <rect x={x - 4} y={y - 4} width="4" height="10" rx="2" fill={stroke} />
          <rect x={x + width} y={y - 4} width="4" height="10" rx="2" fill={stroke} />
        </>
      ) : null}
      <rect
        x={x}
        y={y}
        width={width}
        height="2"
        rx="1"
        fill={dashed ? "none" : stroke}
        stroke={dashed ? stroke : "none"}
        strokeWidth={dashed ? 2 : 0}
        strokeDasharray={dashed ? "6 4" : undefined}
      />
    </g>
  );
}

export default function StateIllustration({
  variant,
  size = "md",
  label,
  sublabel,
  framed,
  hero = false,
  className,
  title,
}: StateIllustrationProps) {
  const isHero = hero && (variant === "404" || variant === "500");
  const showFrame = framed ?? !isHero;
  const viewBox = isHero ? "0 0 520 300" : "0 0 312 200";
  const dimensions = className ?? (isHero ? HERO_SIZE_CLASS : SIZE_CLASSES[size]);

  const frameStyle: CSSProperties | undefined = showFrame
    ? {
        background: TINT,
        borderRadius: "var(--brand-radius, 16px)",
      }
    : undefined;

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`block shrink-0 overflow-visible ${dimensions}`}
      style={frameStyle}
    >
      {title ? <title>{title}</title> : null}

      {variant === "empty" ? (
        <g>
          <rect
            x="51"
            y="38"
            width="210"
            height="124"
            rx="10"
            stroke={INK}
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <NetLine opacity={0.18} />
          <TicksGrid
            renderTick={(x, y, row, col) => (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="14"
                height="26"
                rx="4"
                stroke={INK}
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
            )}
          />
          <text
            x="156"
            y="181"
            textAnchor="middle"
            fill={INK}
            fillOpacity="0.45"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.4"
            style={{ fontFamily: FONT_BODY }}
          >
            {label ?? "0 slot tersedia"}
          </text>
        </g>
      ) : null}

      {variant === "full" ? (
        <g>
          <rect x="51" y="38" width="210" height="124" rx="10" stroke={INK} strokeWidth="2" />
          <NetLine />
          <TicksGrid
            renderTick={(x, y, row, col) => (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="14"
                height="26"
                rx="4"
                fill={PRIMARY}
              />
            )}
          />
          <circle cx="255" cy="41" r="17" fill={INK} />
          <g transform="translate(247.5, 33.5)">
            <rect
              x="2.25"
              y="6.75"
              width="10.5"
              height="6.75"
              rx="1.8"
              stroke={SURFACE}
              strokeWidth="1.5"
            />
            <path
              d="M4.5 6.75V4.75a3 3 0 0 1 6 0v2"
              stroke={SURFACE}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      ) : null}

      {variant === "404" && isHero ? (
        <g>
          <path
            d="M110 30 H358 L410 82 V220 H110 Z"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="118" y="133" width="5" height="14" rx="2" fill={INK} />
          <rect x="397" y="133" width="5" height="14" rx="2" fill={INK} />
          <rect x="124" y="138" width="272" height="2.5" rx="1.25" fill={INK} />
          {[132, 177, 222, 267, 312, 357].map((x, idx) => (
            <rect
              key={`t-${idx}`}
              x={x}
              y="62"
              width="24"
              height="44"
              rx="8"
              fill={PRIMARY}
            />
          ))}
          {[132, 177].map((x, idx) => (
            <rect
              key={`bf-${idx}`}
              x={x}
              y="158"
              width="24"
              height="44"
              rx="8"
              fill={PRIMARY}
            />
          ))}
          {[
            { x: 222, opacity: 0.76 },
            { x: 267, opacity: 0.64 },
            { x: 312, opacity: 0.52 },
            { x: 357, opacity: 0.4 },
          ].map(({ x, opacity }, idx) => (
            <rect
              key={`bm-${idx}`}
              x={x}
              y="158"
              width="24"
              height="44"
              rx="8"
              stroke={INK}
              strokeOpacity="0.3"
              strokeWidth="2"
              strokeDasharray="5 4"
              opacity={opacity}
            />
          ))}
          <text
            x="374"
            y="24"
            fill={INK}
            fontSize="16"
            fontWeight="700"
            letterSpacing="1.5"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "404"}
          </text>
        </g>
      ) : null}

      {variant === "404" && !isHero ? (
        <g>
          <path
            d="M87 38 H225 L261 74 V162 H51 V38 Z"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <NetLine />
          {TICK_XS.map((x, idx) => (
            <rect key={`t-${idx}`} x={x} y="58" width="14" height="26" rx="4" fill={INK} />
          ))}
          {[
            { x: 134, y: 108, opacity: 0.25 },
            { x: 165, y: 104, opacity: 0.2 },
            { x: 196, y: 100, opacity: 0.15 },
            { x: 227, y: 96, opacity: 0.1 },
          ].map(({ x, y, opacity }, idx) => (
            <rect
              key={`m-${idx}`}
              x={x}
              y={y}
              width="14"
              height="26"
              rx="4"
              fill={INK}
              opacity={opacity}
            />
          ))}
          <text
            x="232"
            y="27"
            fill={INK}
            fontSize="13"
            fontWeight="700"
            letterSpacing="1"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "404"}
          </text>
        </g>
      ) : null}

      {variant === "500" && isHero ? (
        <g>
          <path
            d="M110 30 H232 L242 92 L230 122 L244 156 L234 220 H110 Z"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M286 30 H410 V220 H282 L274 158 L285 124 L272 90 Z"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="124" y="136" width="96" height="2.5" rx="1.25" fill={INK} />
          <rect x="292" y="150" width="104" height="2.5" rx="1.25" fill={INK} />
          <rect x="212" y="136" width="2.5" height="16" fill={INK} />
          <rect x="284" y="150" width="2.5" height="14" fill={INK} />
          {[126, 164].map((x, idx) => (
            <g key={`l-${idx}`}>
              <rect x={x} y="64" width="26" height="46" rx="8" fill={PRIMARY} />
              <rect x={x} y="156" width="26" height="46" rx="8" fill={PRIMARY} />
            </g>
          ))}
          {[286, 326].map((x, idx) => (
            <g key={`r-${idx}`}>
              <rect x={x} y="80" width="26" height="46" rx="8" fill={PRIMARY} />
              <rect
                x={x}
                y="164"
                width="26"
                height="23"
                rx="8"
                fill={PRIMARY}
                fillOpacity="0.3"
              />
            </g>
          ))}
          <rect x="242" y="112" width="66" height="32" rx="8" fill={INK} />
          <text
            x="275"
            y="133"
            textAnchor="middle"
            fill={SURFACE}
            fontSize="14"
            fontWeight="700"
            letterSpacing="1"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "500"}
          </text>
        </g>
      ) : null}

      {variant === "500" && !isHero ? (
        <g>
          <rect
            x="51"
            y="38"
            width="210"
            height="124"
            rx="10"
            stroke={INK}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <path
            d="M64 100 H112 L126 84 L142 116 L158 92 L174 100 H250"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {TICK_XS.map((x, idx) => (
            <rect key={`t-${idx}`} x={x} y="58" width="14" height="26" rx="4" fill={INK} />
          ))}
          {TICK_XS.map((x, idx) => {
            const broken = idx === 2 || idx === 3;
            return (
              <rect
                key={`b-${idx}`}
                x={x}
                y={broken ? 116 : 112}
                width="14"
                height={broken ? 12 : 26}
                rx="3"
                fill={INK}
                fillOpacity={broken ? 0.3 : 1}
              />
            );
          })}
          <text
            x="232"
            y="27"
            fill={INK}
            fontSize="13"
            fontWeight="700"
            letterSpacing="1"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "500"}
          </text>
        </g>
      ) : null}

      {variant === "detail" ? (
        <g>
          <rect
            x="54"
            y="38"
            width="105"
            height="124"
            rx="10"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2"
          />
          <rect
            x="165"
            y="46"
            width="99"
            height="108"
            rx="10"
            fill={INK}
            fillOpacity="0.05"
            stroke={INK}
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <rect x="64" y="99" width="85" height="2" rx="1" fill={INK} />
          <text
            x="148"
            y="108"
            fill={INK}
            fillOpacity="0.32"
            fontSize="26"
            fontWeight="700"
            letterSpacing="2"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "?—/"}
          </text>
        </g>
      ) : null}

      {variant === "expired" ? (
        <g>
          <rect
            x="51"
            y="38"
            width="210"
            height="124"
            rx="10"
            stroke={INK}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <NetLine showPosts={false} />
          {TICK_XS.map((x, idx) => (
            <rect
              key={`t-${idx}`}
              x={x}
              y="54"
              width="14"
              height="26"
              rx="4"
              stroke={INK}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          ))}
          {[72, 103].map((x, idx) => (
            <rect
              key={`b-${idx}`}
              x={x}
              y="112"
              width="14"
              height="26"
              rx="4"
              fill={PRIMARY}
              fillOpacity="0.3"
            />
          ))}
          <g transform="translate(193, 18)">
            <rect width="74" height="24" rx="12" fill={INK} />
            <g transform="translate(10, 5.5)">
              <circle cx="6.5" cy="7" r="4.5" stroke={SURFACE} strokeWidth="1.25" />
              <path
                d="M2 2 L11 11 M5 1.5 H8"
                stroke={SURFACE}
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </g>
            <text
              x="29"
              y="16"
              fill={SURFACE}
              fontSize="11"
              fontWeight="700"
              style={{ fontFamily: FONT_MONO }}
            >
              {label ?? "00:00"}
            </text>
          </g>
        </g>
      ) : null}

      {variant === "offline" ? (
        <g>
          <g fill={INK} fillOpacity="0.5">
            <rect x="42" y="22" width="30" height="2" rx="1" />
            <rect x="42" y="22" width="2" height="30" rx="1" />
            <rect x="240" y="22" width="30" height="2" rx="1" />
            <rect x="268" y="22" width="2" height="30" rx="1" />
            <rect x="240" y="176" width="30" height="2" rx="1" />
            <rect x="268" y="148" width="2" height="30" rx="1" />
            <rect x="42" y="176" width="30" height="2" rx="1" />
            <rect x="42" y="148" width="2" height="30" rx="1" />
          </g>
          <rect
            x="67"
            y="46"
            width="178"
            height="108"
            rx="10"
            stroke={INK}
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <text
            x="156"
            y={sublabel ? "95" : "104"}
            textAnchor="middle"
            fill={INK}
            fillOpacity="0.58"
            fontSize="13"
            fontWeight="700"
            letterSpacing="1.2"
            style={{ fontFamily: FONT_MONO }}
          >
            {label ?? "ERR_FETCH"}
          </text>
          {sublabel ? (
            <text
              x="156"
              y="116"
              textAnchor="middle"
              fill={INK}
              fillOpacity="0.42"
              fontSize="11"
              style={{ fontFamily: FONT_MONO }}
            >
              {sublabel}
            </text>
          ) : null}
        </g>
      ) : null}

      {variant === "loading" ? (
        <g>
          <rect
            x="51"
            y="32"
            width="210"
            height="120"
            rx="10"
            fill={INK}
            fillOpacity="0.06"
            stroke={INK}
            strokeOpacity="0.16"
            strokeWidth="2"
          />
          <rect
            x="64"
            y="91"
            width="184"
            height="2.5"
            rx="1.25"
            fill={PRIMARY}
            className="bk-pulse-net"
          />
          <TicksGrid
            topY={50}
            bottomY={104}
            renderTick={(x, y, row, col) => (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="14"
                height="26"
                rx="4"
                fill={INK}
                fillOpacity="0.09"
              />
            )}
          />
          <g transform="translate(103, 164)">
            <rect width="106" height="22" rx="11" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
            <text
              x="53"
              y="14.5"
              textAnchor="middle"
              fill={INK}
              fillOpacity="0.58"
              fontSize="10.5"
              fontWeight="600"
              style={{ fontFamily: FONT_BODY }}
            >
              {label ?? "Memuat slot"}
            </text>
          </g>
        </g>
      ) : null}

      {variant === "limit" ? (
        <g>
          <rect x="51" y="42" width="210" height="118" rx="10" stroke={INK} strokeWidth="2" />
          <NetLine y={100} showPosts={false} />
          <TicksGrid
            topY={60}
            bottomY={114}
            renderTick={(x, y, row, col) => {
              const isLast = col === 5;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="14"
                  height="26"
                  rx="4"
                  fill={PRIMARY}
                  fillOpacity={isLast ? 0.12 : 1}
                  stroke={isLast ? PRIMARY : "none"}
                  strokeOpacity={isLast ? 0.35 : 0}
                  strokeWidth={isLast ? 1.5 : 0}
                />
              );
            }}
          />
          <g transform="translate(194, 24)">
            <rect width="80" height="24" rx="12" fill={INK} />
            <text
              x="40"
              y="15.5"
              textAnchor="middle"
              fill={SURFACE}
              fontSize="10.5"
              fontWeight="700"
              style={{ fontFamily: FONT_MONO }}
            >
              {label ?? "2 / 3 aktif"}
            </text>
          </g>
        </g>
      ) : null}

      {variant === "single" ? (
        <g>
          <rect
            x="51"
            y="38"
            width="210"
            height="118"
            rx="16"
            fill={INK}
            fillOpacity="0.03"
            stroke={INK}
            strokeWidth="2"
          />
          <circle cx="156" cy="97" r="22" stroke={PRIMARY} strokeWidth="2" />
          <circle cx="156" cy="97" r="7" fill={PRIMARY} />
          <rect x="68" y="56" width="14" height="24" rx="4" fill={PRIMARY} fillOpacity="0.2" />
          <rect x="230" y="56" width="14" height="24" rx="4" fill={PRIMARY} fillOpacity="0.2" />
          <rect x="68" y="114" width="14" height="24" rx="4" fill={PRIMARY} fillOpacity="0.2" />
          <rect x="230" y="114" width="14" height="24" rx="4" fill={PRIMARY} fillOpacity="0.2" />
          <g transform="translate(76, 162)">
            <rect width="160" height="24" rx="12" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
            <text
              x="80"
              y="15.5"
              textAnchor="middle"
              fill={INK}
              fontSize="10.5"
              fontWeight="600"
              style={{ fontFamily: FONT_BODY }}
            >
              {label ?? "1 studio · langsung jadwal"}
            </text>
          </g>
        </g>
      ) : null}

      {variant === "notice" ? (
        <g>
          <rect
            x="51"
            y="34"
            width="210"
            height="118"
            rx="10"
            fill={SURFACE}
            stroke={INK}
            strokeWidth="2"
          />
          <NetLine
            y={92}
            stroke={PRIMARY}
            showPosts={false}
            className="bk-pulse-net"
          />
          <TicksGrid
            topY={52}
            bottomY={106}
            renderTick={(x, y, row, col) => (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="14"
                height="26"
                rx="4"
                fill={PRIMARY}
                fillOpacity={col < 4 ? 0.65 : 0.14}
              />
            )}
          />
          <g transform="translate(62, 160)">
            <rect
              width="188"
              height="26"
              rx="13"
              fill={AMBER_SOFT}
              stroke={AMBER}
              strokeWidth="1"
            />
            <g transform="translate(12, 7)">
              <path
                d="M2 1h8M2 11h8M3 1v2.2a2.5 2.5 0 0 0 .73 1.77L6 7.2l2.27-2.23A2.5 2.5 0 0 0 9 3.2V1M9 11V8.8a2.5 2.5 0 0 0-.73-1.77L6 4.8 3.73 7.03A2.5 2.5 0 0 0 3 8.8V11"
                stroke={AMBER_INK}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <text
              x="29"
              y="16.5"
              fill={AMBER_INK}
              fontSize="10.5"
              fontWeight="700"
              style={{ fontFamily: FONT_BODY }}
            >
              {label ?? "Menunggu verifikasi admin"}
            </text>
          </g>
        </g>
      ) : null}
    </svg>
  );
}
