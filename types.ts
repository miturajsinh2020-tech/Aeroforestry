import React from 'react';

export type ViewState = 'landing' | 'dashboard';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

export enum CropType {
  WHEAT = 'Wheat',
  CORN = 'Corn',
  SOY = 'Soy',
  TIMBER = 'Timber'
}