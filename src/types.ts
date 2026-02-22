export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  publishedAt: string;
  url: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
