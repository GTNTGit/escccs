import React from 'react';
import { TradingPageLayout } from './spot/TradingPageLayout';

interface SpotPageProps {
}

export function SpotPage({}: SpotPageProps) {
  return (
    <TradingPageLayout 
      mode="spot"
    />
  );
}
