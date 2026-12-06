import React from 'react';
import { notFound } from 'next/navigation';
import { CHAPTERS, CHAPTER_BY_SLUG } from '@/data/chapters';
import { ChapterDetailClient } from '@/components/ChapterDetailClient';

export function generateStaticParams() {
  return CHAPTERS.map((chapter) => ({
    slug: chapter.slug,
  }));
}

export default async function ChapterDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = CHAPTER_BY_SLUG[slug];

  if (!chapter) {
    notFound();
  }

  return <ChapterDetailClient chapter={chapter} />;
}
