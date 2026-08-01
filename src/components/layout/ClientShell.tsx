'use client';
import dynamic from 'next/dynamic';

const LoadingScreen = dynamic(() => import('@/components/ui/LoadingScreen'), { ssr: false });
const CustomCursor  = dynamic(() => import('@/components/ui/CustomCursor'),  { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/ui/ScrollProgress'), { ssr: false });
const BackToTop     = dynamic(() => import('@/components/ui/BackToTop'),     { ssr: false });

export default function ClientShell() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
    </>
  );
}
