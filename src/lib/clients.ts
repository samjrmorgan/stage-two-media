export type ClientLogo = {
  name: string;
  logo: string;
  /** Native aspect ratio (width / height) of the trimmed artwork. */
  aspect: number;
  /** Display height in px on wide screens, tuned so every logo carries similar visual weight. */
  height: number;
};

export const clientLogos: ClientLogo[] = [
  { name: "World Vision", logo: "/brand/clients/world-vision.png", aspect: 800 / 165, height: 32 },
  { name: "Google", logo: "/brand/clients/google.png", aspect: 800 / 263, height: 38 },
  { name: "Visa", logo: "/brand/clients/visa.png", aspect: 677 / 208, height: 32 },
  { name: "Kiwibank", logo: "/brand/clients/kiwibank.png", aspect: 1, height: 58 },
  { name: "2degrees", logo: "/brand/clients/2degrees.png", aspect: 800 / 1044, height: 60 },
  { name: "Topham Guerin", logo: "/brand/clients/topham-guerin.png", aspect: 800 / 195, height: 34 },
  { name: "International Democratic Union", logo: "/brand/clients/idu.png", aspect: 800 / 300, height: 42 },
  { name: "Wallaroos", logo: "/brand/clients/wallaroos.png", aspect: 800 / 190, height: 34 },
  { name: "Launchpad Digital", logo: "/brand/clients/launchpad.png", aspect: 800 / 220, height: 36 },
  { name: "Pead PR", logo: "/brand/clients/pead-pr.png", aspect: 789 / 325, height: 48 },
  { name: "Sir Peter Blake Foundation", logo: "/brand/clients/blake-foundation.png", aspect: 1135 / 368, height: 46 },
  { name: "Thrive Health", logo: "/brand/clients/thrive-health-trimmed.png", aspect: 1911 / 630, height: 38 },
  { name: "Mission Without Borders", logo: "/brand/clients/mission-without-borders.png", aspect: 800 / 526, height: 76 },
];
