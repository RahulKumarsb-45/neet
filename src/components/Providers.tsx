'use client';

import React from 'react';
import { LearningProvider } from '@/context/LearningContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return <LearningProvider>{children}</LearningProvider>;
}
