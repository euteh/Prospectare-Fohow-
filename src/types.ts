import { ReactNode } from 'react';

export interface Prospect {
  id?: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  status: 'new' | 'sent' | 'called' | 'callback' | 'interested' | 'refused';
  hasFohow: boolean;
  caenCode: string;
  location: string;
  notes: string;
  uid: string;
  strengths?: string;
  weaknesses?: string;
  websiteUrl?: string;
  lastCallDate?: string;
  callDuration?: string;
  callSummary?: string;
  lastInteraction?: any;
  researchSummary?: string;
  signals?: string[];
  hasAds?: boolean;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  nextFollowUpDate?: string;
  nextFollowUpType?: 'call' | 'meeting' | 'task';
}

export interface Interaction {
  id?: string;
  prospectId: string;
  type: 'call' | 'email';
  status: string;
  notes: string;
  duration?: string;
  timestamp: any;
  uid: string;
}

export interface ErrorBoundaryProps {
  children: ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: any;
}
