import { Suspense } from 'react';
import LandingClient from './components/LandingClient';

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <LandingClient />
    </Suspense>
  );
}
