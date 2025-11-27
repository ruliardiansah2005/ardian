// src/types.ts
import type { GeoJSON } from 'geojson';
import type * as L from 'leaflet';

export type Page = 'landing' | 'login' | 'dashboard' | 'eia' | 'satellite' | 'onemap' | 'admin' | 'landuse' | 'ndvi' | 'imagery' | 'news' | 'feedback' | 'help' | 'contact';
export type UserRole = 'admin' | 'user' | null;

export interface MiningPermit {
  id: string;
  name: string;
  company: string;
  location: [number, number];
  area: number;
  status: 'active' | 'pending' | 'expired' | 'revoked'; // <--- PASTIKAN 'revoked' ADA DI SINI
  permitNumber: string;
  issueDate: string;
  expiryDate: string;
}

export interface EIAReport {
  id: string;
  permitId: string;
  permitName: string;
  assessmentDate: string;
  airQuality: number;
  waterQuality: number;
  noiseLevel: number;
  soilCondition: number;
  overallScore: number;
  status: 'good' | 'warning' | 'critical';
  notes: string;
}

export interface SatelliteData {
  id: string;
  permitId: string;
  location: string;
  captureDate: string;
  landCover: {
    vegetation: number;
    bareLand: number;
    water: number;
    urban: number;
  };
  changeDetection: number;
  alerts: string[];
}

export interface CustomPolygonData {
  id: string;
  name: string;
  geojson: GeoJSON.GeoJSON;
  style?: L.PathOptions;
}