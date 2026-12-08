const range = (count: number) => Array.from({ length: count }, (_, i) => i);

const stop = (token: string) => ({ stopColor: `var(--color-${token})` });

/** Flat hospital building. Fills its container, cropping like object-cover. */
export function HospitalIllustration({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Illustration of Manaktala Eye & Maternity Home"
      viewBox="0 0 634 560"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <linearGradient id="scene-sky" x2="0" y2="1">
          <stop style={stop("scene-sky-top")} />
          <stop offset="1" style={stop("scene-sky-bottom")} />
        </linearGradient>
        <linearGradient id="scene-wall" x2="0" y2="1">
          <stop style={stop("white")} />
          <stop offset="1" style={stop("scene-wall-shade")} />
        </linearGradient>
        <linearGradient id="scene-glass" x2="1" y2="1">
          <stop style={stop("scene-glass-light")} />
          <stop offset="1" style={stop("scene-glass-dark")} />
        </linearGradient>
        <linearGradient id="scene-window" x2="0" y2="1">
          <stop style={stop("scene-window-light")} />
          <stop offset="1" style={stop("scene-window-dark")} />
        </linearGradient>
      </defs>

      {/* Sky and sun */}
      <rect width="634" height="480" fill="url(#scene-sky)" />
      <circle cx="527" cy="90" r="46" className="fill-white/35" />

      {/* Trees behind the left wing */}
      <path d="M11 424h6v56h-6z" className="fill-scene-trunk" />
      <circle cx="14" cy="424" r="24" className="fill-scene-leaf" />
      <circle cx="31" cy="436" r="18" className="fill-scene-leaf-light" />

      {/* Side wings */}
      <path d="M37 250h160v226H37z" fill="url(#scene-wall)" />
      {range(3).map((row) =>
        [55, 105, 155].map((x) => (
          <rect
            key={`${row}-${x}`}
            x={x}
            y={272 + row * 60}
            width={x === 155 ? 36 : 40}
            height="44"
            rx="3"
            fill="url(#scene-window)"
          />
        )),
      )}
      <path d="M527 232h107v244H527z" fill="url(#scene-wall)" />
      {range(4).map((row) => (
        <rect
          key={row}
          x="543"
          y={254 + row * 56}
          width="78"
          height="40"
          rx="3"
          fill="url(#scene-window)"
        />
      ))}

      {/* Tower */}
      <path d="M197 144h330v332H197z" fill="url(#scene-wall)" />
      <path d="M229 166h266v250H229z" fill="url(#scene-glass)" />
      <path d="M229 166h59l-59 170z" className="fill-white/25" />
      <path d="M347 166h39.5l-59 250h-40z" className="fill-white/20" />
      {range(4).map((i) => (
        <path
          key={i}
          d={`M${280 + i * 53} 166h4v250h-4zM229 ${214 + i * 50}h266v4H229z`}
          className="fill-white"
        />
      ))}

      {/* Roof and sign */}
      <path
        d="M197 130h70v-26q0-8 8-8h174q8 0 8 8v26h70v14H197z"
        className="fill-navy-900"
      />
      <rect
        x="279"
        y="106"
        width="24"
        height="24"
        rx="5"
        className="fill-blue-500"
      />
      <path
        d="M291 111v14M284 118h14"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-white"
      />
      <text
        x="313.5"
        y="124"
        textLength="113"
        className="fill-white font-heading text-[17.5px] font-bold"
      >
        MANAKTALA
      </text>

      {/* Entrance */}
      <path d="M287 426h150v50H287z" className="fill-navy-900/90" />
      <path
        d="M317 436h40v40h-40zM367 436h40v40h-40z"
        className="fill-scene-window-light"
      />
      <rect
        x="267"
        y="414"
        width="190"
        height="12"
        rx="4"
        className="fill-blue-500"
      />

      {/* Ground */}
      <path d="M0 476h634v8H0z" className="fill-scene-pavement" />
      <path d="M0 484h634v76H0z" className="fill-scene-road" />
      <path d="M307 484h110l70 76H237z" className="fill-scene-path" />
      {[27, 117, 527].map((x) => (
        <rect
          key={x}
          x={x}
          y="512"
          width="60"
          height="6"
          rx="3"
          className="fill-white"
        />
      ))}

      {/* Trees in front */}
      <path
        d="M217 450h6v30h-6zM492 450h6v30h-6z"
        className="fill-scene-trunk"
      />
      <circle cx="220" cy="432" r="22" className="fill-scene-leaf-light" />
      <circle cx="495" cy="430" r="24" className="fill-scene-leaf" />
      <circle cx="648" cy="420" r="28" className="fill-scene-leaf-light" />
    </svg>
  );
}
