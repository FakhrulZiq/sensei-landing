import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import "./phone.css";
import homeScreenshot from "../public/tour/ios-home.webp";

const paths = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  plan: "M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",
  plus: "M12 5v14 M5 12h14",
  chart: "M4 19h16 M7 15v-4 M12 15V5 M17 15V8",
  person:
    "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
  receipt: "M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h8 M8 16h4",
  check: "m5 12 4 4L19 6",
  checkCircle: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7 12l4 4 6-7",
  chevron: "m9 18 6-6-6-6",
  down: "M12 4v15m-5-5 5 5 5-5",
  wallet: "M3 6h16v14H3z M3 6l13-3v3 M19 10h-6v6h6 M16 13h.01",
  lock: "M6 10h12v11H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
  phone:
    "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M10 18h4",
  laptop: "M4 4h16v12H4z M2 20h20",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export type MobileScreen =
  | "home"
  | "add"
  | "review"
  | "alerts"
  | "insights"
  | "budget"
  | "records"
  | "commitments"
  | "transaction-kopi"
  | "transaction-pasar"
  | "transaction-transit";

// Coordinates are percentages of the handset width, including its depth.
const bodyHeight = (150 / 71.9) * 100;
const cornerRadius = 15;
const railPoints = [
  [100 - cornerRadius, cornerRadius, -90],
  [100 - cornerRadius, bodyHeight - cornerRadius, 0],
  [cornerRadius, bodyHeight - cornerRadius, 90],
  [cornerRadius, cornerRadius, 180],
].flatMap(([cx, cy, start]) =>
  Array.from({ length: 9 }, (_, step) => {
    const angle = ((start + (90 * step) / 8) * Math.PI) / 180;
    return [cx + cornerRadius * Math.cos(angle), cy + cornerRadius * Math.sin(angle)];
  }),
);

const rail = railPoints.map(([x, y], index) => {
  const [nextX, nextY] = railPoints[(index + 1) % railPoints.length];
  const dx = nextX - x;
  const dy = nextY - y;
  const angle = Math.atan2(dy, dx);
  const light = Math.round(65 + 28 * Math.cos(angle + 0.7));
  // CSS custom properties preserve the rail values through browser parsing and React hydration.
  const style = {
    "--rail-left": `${((x + nextX) / 2).toFixed(6)}%`,
    "--rail-top": `${(((y + nextY) * 50) / bodyHeight).toFixed(6)}%`,
    "--rail-width": `${(Math.hypot(dx, dy) + 0.12).toFixed(6)}%`,
    "--rail-color": `rgb(${light} ${light + 14} ${light + 32})`,
    "--rail-angle": `${angle.toFixed(6)}rad`,
  } as CSSProperties;
  return (
    <i key={index} className="handset-rail" style={style} />
  );
});

export function MobileScreenshot({
  screen,
  alt = "",
  loading,
  children,
}: {
  screen: MobileScreen;
  alt?: string;
  loading?: "eager" | "lazy";
  children?: ReactNode;
}) {
  const source =
    screen === "home" ? homeScreenshot : `/tour/ios-${screen}.webp`;
  return (
    <div className="phone">
      <div className="handset">
        <div className="handset-back" aria-hidden="true"><i /></div>
        {rail}
        <i className="handset-key handset-action" aria-hidden="true" />
        <i className="handset-key handset-volume-up" aria-hidden="true" />
        <i className="handset-key handset-volume-down" aria-hidden="true" />
        <i className="handset-key handset-power" aria-hidden="true" />
        <i className="handset-key handset-camera-control" aria-hidden="true" />
        <div className="handset-glass">
          <div className="handset-display">
            <Image
              src={source}
              alt={alt}
              width={1206}
              height={2622}
              loading={loading}
              unoptimized
            />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebScreenshot({ screen }: { screen: "home" | "forecast" }) {
  return (
    <div className="sync-browser">
      <Image
        src={`/tour/web-${screen}.webp`}
        alt=""
        width={1680}
        height={1050}
        unoptimized
      />
    </div>
  );
}
