export interface Testimonial {
  id: number;
  name: string;
  property_name?: string | null;
  designation: string | null;
  photo: string | null;
  photo_url?: string | null;
  message: string;
  rating: number;
  sort_order?: number | null;
  status?: boolean;
}

export interface TestimonialsResponse {
  data: Testimonial[];
  success?: boolean;
  message?: string;
}
