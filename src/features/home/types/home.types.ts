export interface HospitalUpdate {
  id: number;
  name: string;
  isActive: boolean | number;
  createdAt: string;
  updatedAt: string;
  healthcarenewscategoryId: number | null;
  categoryName: string | null;
}

export interface ClientLogo {
  id: number;
  fullName: string;
  hosLogo: string | null;
}