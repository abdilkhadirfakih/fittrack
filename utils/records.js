import { enUzunSeri } from '../constants/badges.js';
import { sureFormatla, sayiFormatla } from './calculations.js';

export function kisiselRekorlar(activities) {
  const days = new Map();
  let duration = 0;
  let distance = 0;
  for (const item of activities) {
    duration = Math.max(duration, item.duration || 0);
    distance = Math.max(distance, item.distance || 0);
    if (item.date) days.set(item.date, (days.get(item.date) || 0) + (item.steps || 0));
  }
  return {
    duration,
    distance,
    dailySteps: Math.max(0, ...days.values()),
    streak: enUzunSeri(activities),
  };
}

export function aktivitePaylasimMetni(item) {
  return [
    'FitTrack • Aktivite özeti',
    item.type,
    `Süre: ${sureFormatla(item.duration || 0)}`,
    `Mesafe: ${Number(item.distance || 0).toFixed(2)} km`,
    `Adım: ${sayiFormatla(item.steps || 0)}`,
    `Tahmini kalori: ${item.calories || 0} kcal`,
  ].join('\n');
}
