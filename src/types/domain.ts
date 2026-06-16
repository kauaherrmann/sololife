export type MissionCategory =
  | 'Saude'
  | 'Estudos'
  | 'Produtividade'
  | 'DesenvolvimentoPessoal';

export type MissionStatus = 'Pendente' | 'Concluida';

export interface Mission {
  id: string;
  title: string;
  description: string;
  category: MissionCategory;
  xp: number;
  status: MissionStatus;
  frequency: 'Diaria' | 'Semanal';
}

export interface UserProgress {
  level: number;
  totalXp: number;
  nextLevelXp: number;
  streak: number;
}

export interface UserProfile {
  id: string;
  name: string;
  lifeGoals: string[];
  mainClass?: 'Monge' | 'Atleta' | 'Construtor';
}