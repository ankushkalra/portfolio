export interface Experience {
  id: number;
  role: string;
  duration: string;
  stats: { value: string; label: string }[];
  tags: string[];
  title: string;
  image: null;
  description: string;
  short_description: string;
  bullet_points: string[];
}
