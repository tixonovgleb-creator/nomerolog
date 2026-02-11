
export enum Screen {
  WELCOME = 'welcome',
  ABOUT = 'about',
  INPUT = 'input',
  LOADING = 'loading',
  RESULT = 'result',
  CONSULTATION = 'consultation'
}

export interface Energies {
  day: number;
  month: number;
  year: number;
  lifePath: number;
  central: number;
}

export interface AnalysisData {
  energies: Energies;
  text: string;
}
