import axios from "axios";

const vacancyApi = axios.create({
  baseURL:
    import.meta.env.VITE_VACANCY_API_BASE_URL ||
    "https://6b2bdeca834721165eb59627.mockapi.io",
  headers: { "Content-Type": "application/json" },
});

export interface MasterOption {
  id: string;
  name: string;
  isActive?: boolean;
  displayOrder?: number;
  icon?: string;
}

export interface Vacancy {
  id: string;
  jobTitle: string;
  hospitalName: string;
  recruiterName?: string;
  categoryId: string;
  departmentId?: string;
  locationId?: string;
  salaryTypeId?: string;
  workTypeId?: string;
  location?: string;
  salary?: string;
  salaryRange?: string;
  qualification?: string;
  experience?: string;
  gender?: string;
  hospitalLogo?: string;
  status: string;
  isActive?: boolean;
  createdAt?: string;
  postedAt?: string;
}

const getList = async <T,>(resource: string): Promise<T[]> => {
  const response = await vacancyApi.get<T[]>(`/${resource}`);
  return Array.isArray(response.data) ? response.data : [];
};

export const getVacancyHomepageData = async () => {
  const [categories, departments, locations, salaryTypes, workTypes, vacancies] =
    await Promise.all([
      getList<MasterOption>("categories"),
      getList<MasterOption>("departments"),
      getList<MasterOption>("locations"),
      getList<MasterOption>("salary-types"),
      getList<MasterOption>("work-types"),
      getList<Vacancy>("vacancies"),
    ]);

  return { categories, departments, locations, salaryTypes, workTypes, vacancies };
};
