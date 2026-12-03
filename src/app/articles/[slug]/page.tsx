import { redirect } from "next/navigation";

export interface ArticleDetailProps {
  params: { slug: string };
}

export default function ArticleDetailPage({ params }: ArticleDetailProps) {
  redirect(`/blog/${params.slug}`);
}
