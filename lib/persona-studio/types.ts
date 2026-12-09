export type Block = { title: string; body: string; points?: string[] };
export type Photo = { file: string; alt: string; caption?: string };
export type Story = {
  slug: string;
  title: string;
  lead: string;
  cover: Photo;
  photo?: Photo;
  photoAfter?: number;
  category?: string;
  facts?: [string, string][];
  blocks: Block[];
  sources?: { title: string; href: string }[];
  related?: string;
};
export type Studio = {
  id: string;
  brand: string;
  person: string;
  role: string;
  headline: string[];
  pitch: string;
  cover: Photo;
  servicePage: string;
  labels: [services: string, works: string];
  profile: Block[];
  credentials: Block[];
  process: Block[];
  essentials: Block[];
  services: Story[];
  works: Story[];
  articles: Story[];
};

export const block = (title: string, body: string, points?: string[]): Block => ({ title, body, points });
export const photo = (file: string, alt: string, caption?: string): Photo => ({ file, alt, caption });
