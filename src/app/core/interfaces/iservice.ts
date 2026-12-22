export interface IService {
  id: number;
  name: string;
  englishName: string;
  treatment: string;
  benefits: string;
  sideEffects: string;
  medicalInfo: string;
}

export interface IServiceCategory {
  id: number;
  name: string;
  englishName: string;
  icon: string;
  services: IService[];
}