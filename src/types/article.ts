export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  imageUrl?: string;
  primary_test_name: string;
  primary_test_url: string;
  scientific_model: string;
}

export default Article;