export interface Project {
  id: string;
  title: string;
  category: string;
  description: string | null;
  stack: string[];
  image_url: string | null;
  link: string | null;
  published: boolean;
  order: number;
  created_at: string;
}
