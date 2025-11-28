import React from 'react';
import { TradingPageLayout } from '../../pages/spot/TradingPageLayout';

interface ContractPageProps {
}

export function ContractPage({}: ContractPageProps) {
  return (
    <TradingPageLayout 
      mode="contract"
    />
  );
}
