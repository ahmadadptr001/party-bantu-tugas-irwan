'use client';
import EventFestival from '@/components/EventFestival';
import Hero from '@/components/Hero';
import HighlightStrip from '@/components/HighlightStrip';
import RekomendasiKota from '@/components/RekomendasiKota';
import Tags from '@/components/Tags';

export default function Home() {
  return (
    <>
      <Hero />
      <Tags />
      <RekomendasiKota />
      <EventFestival />
    </>
  );
}
