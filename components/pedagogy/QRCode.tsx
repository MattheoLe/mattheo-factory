import { qrPath } from "@/lib/qr";

type QRCodeProps = {
  url?: string;
  /** Path on this site (e.g. "/guides/ia-au-quotidien"), prefixed with NEXT_PUBLIC_SITE_URL */
  path?: string;
  label?: string;
};

/** Public address of the site; phones cannot open localhost, so set it once deployed. */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** QR code rendered as SVG paths. Always drawn on a light card so phones can scan it in both themes. */
export function QRCode({ url: absolute, path: sitePath, label }: QRCodeProps) {
  const url = absolute ?? (sitePath ? `${SITE_URL}${sitePath}` : undefined);
  if (!url) {
    return (
      <div className="qr qr-missing">
        <p className="s-small">Lien à configurer</p>
      </div>
    );
  }

  const { path, size } = qrPath(url);

  return (
    <figure className="qr" data-theme="light">
      <svg viewBox={`-2 -2 ${size + 4} ${size + 4}`} role="img" aria-label={label ?? `QR code vers ${url}`}>
        <path d={path} style={{ fill: "var(--text)" }} />
      </svg>
      {label && <figcaption className="s-small">{label}</figcaption>}
      {sitePath && <figcaption className="s-small">{url.replace(/^https?:\/\//, "")}</figcaption>}
    </figure>
  );
}
