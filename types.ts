
export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface GannaFact {
  title: string;
  description: string;
  amharic: string;
}

export enum AppState {
  COUNTDOWN = 'COUNTDOWN',
  HOLIDAY = 'HOLIDAY'
}
