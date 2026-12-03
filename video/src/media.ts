// Registry of real media. Stock clips come from Pexels (see stock.json) and are downloaded with "npm run stock"
// into public/stock/raw (git-ignored). Shots starting with "M-" are motion mock-ups (src/Mocks.tsx).
// Files you add yourself (platform captures, etc.) go in public/captures and are declared here too.
export type Media = { kind: "video" | "image"; file: string };

export const media: Record<string, Media> = {
  A1: { kind: "video", file: "stock/raw/A1.mp4" },
  A2: { kind: "video", file: "stock/raw/A2.mp4" },
  B1: { kind: "video", file: "stock/raw/B1.mp4" },
  B2: { kind: "video", file: "stock/raw/B2.mp4" },
  B3: { kind: "video", file: "stock/raw/B3.mp4" },
  C1: { kind: "video", file: "stock/raw/C1.mp4" },
  C2: { kind: "video", file: "stock/raw/C2.mp4" },
  C3: { kind: "video", file: "stock/raw/C3.mp4" },
  C4: { kind: "video", file: "stock/raw/C4.mp4" },
  D1: { kind: "video", file: "stock/raw/D1.mp4" },
  D2: { kind: "video", file: "stock/raw/D2.mp4" },
  E1: { kind: "video", file: "stock/raw/E1.mp4" },
  E2: { kind: "video", file: "stock/raw/E2.mp4" },
  F1: { kind: "video", file: "stock/raw/F1.mp4" },
  F3: { kind: "video", file: "stock/raw/F3.mp4" },
};

export const shotLabels: Record<string, string> = {};
