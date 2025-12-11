import React from 'react';

export interface ProstheticItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}