import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Department } from "./department";
import { SITE_NAME } from "./site";

// Link previews and app icons. ImageResponse can't read CSS variables, so these
// repeat the tokens in globals.css.
const colors = {
  white: "#ffffff",
  navy: "#0a2540",
  muted: "#64748b",
  nabh: "#147a3a",
  nabhBg: "#e7f6ec",
  eye: { solid: "#1d6fe0", text: "#155bc0", tint: "#eaf2ff" },
  maternity: { solid: "#e2557a", text: "#b93a5a", tint: "#fdebf0" },
};

export const ogSize = { width: 1200, height: 630 };

const building = await readFile(
  join(process.cwd(), "public/images/hospital/building-exterior.jpg"),
  "base64",
);

function Cross({ size, color }: { size: number; color: string }) {
  const bar = size * 0.3;
  const offset = (size - bar) / 2;
  const radius = bar * 0.2;
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: size,
        height: size,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: offset,
          top: 0,
          width: bar,
          height: size,
          borderRadius: radius,
          background: color,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: offset,
          width: size,
          height: bar,
          borderRadius: radius,
          background: color,
        }}
      />
    </div>
  );
}

/** Link preview: a title beside the real building photo. */
export function ogImage(title: string, department: Department = "eye") {
  const accent = colors[department];
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: accent.tint,
        color: colors.navy,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 620,
          padding: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              background: accent.solid,
            }}
          >
            <Cross size={38} color={colors.white} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginLeft: 20,
              fontSize: 26,
            }}
          >
            <span style={{ fontSize: 34 }}>Manaktala</span>
            <span style={{ color: colors.muted }}>Eye & Maternity Home</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 999,
              background: colors.nabhBg,
              color: colors.nabh,
              fontSize: 26,
            }}
          >
            NABH Accredited Centre
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 26,
              color: accent.text,
            }}
          >
            Arya Nagar, Meerut · Since 2000
          </div>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image can't run here */}
      <img
        alt=""
        src={`data:image/jpeg;base64,${building}`}
        width={580}
        height={630}
        style={{ objectFit: "cover", objectPosition: "40% 35%" }}
      />
    </div>,
    ogSize,
  );
}

export const ogAlt = (title: string) =>
  `${title}: ${SITE_NAME}, Arya Nagar, Meerut`;

/**
 * App icon: the logo mark until the hospital sends its real logo. Full bleed
 * with the cross inside the safe zone, so it also works as a maskable icon.
 */
export function appIcon(size: number) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: `linear-gradient(135deg, ${colors.eye.solid}, #123a63)`,
      }}
    >
      <Cross size={Math.round(size * 0.5)} color={colors.white} />
    </div>,
    { width: size, height: size },
  );
}
