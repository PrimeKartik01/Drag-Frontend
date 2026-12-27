export interface Blog {
  id: number;
  title: string;
  slug: string;
  author: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  mobile_image: string | null;
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
}

export interface BlogPaginationLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

export interface BlogPageResponse {
  data: Blog[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    links: BlogPaginationLink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
  };
  success: boolean;
  message: string;
}
