import axios from "axios";

const vacancyApi = axios.create({
  baseURL:
    import.meta.env.VITE_VACANCY_API_BASE_URL ||
    "https://6b2bdeca834721165eb59627.mockapi.io",
  headers: { "Content-Type": "application/json" },
});

export interface Vacancy {
  id: string;
  jobTitle: string;
  hospitalName: string;
  recruiterName?: string;
  category: string;
  department?: string;
  location?: string;
  salary?: string;
  salaryType?: string;
  qualification?: string;
  experience?: string;
  jobType?: string;
  gender?: string;
  hospitalLogo?: string;
  status: string;
  isActive?: boolean;
  createdAt?: string;
}

interface MasterDataRecord {
  id: string;
  data: string | Record<string, unknown>;
}

export interface HomepageMasterData {
  categories: string[];
  departments: string[];
  locations: string[];
  salaryTypes: string[];
  workTypes: string[];
}

const getList = async <T,>(resource: string): Promise<T[]> => {
  const response = await vacancyApi.get<T[]>(`/${resource}`);
  return Array.isArray(response.data) ? response.data : [];
};

const emptyMasterData: HomepageMasterData = {
  categories: [],
  departments: [],
  locations: [],
  salaryTypes: [],
  workTypes: [],
};

export const getVacancyHomepageData = async () => {
  const [masterRecords, vacancies] = await Promise.all([
    getList<MasterDataRecord>("master-data"),
    getList<Vacancy>("vacancies"),
  ]);

  let masterData = emptyMasterData;
  if (masterRecords.length > 0) {
    const raw = masterRecords[0].data;
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    masterData = {
      categories: Array.isArray(parsed.categories) ? parsed.categories : [],
      departments: Array.isArray(parsed.departments) ? parsed.departments : [],
      locations: Array.isArray(parsed.locations) ? parsed.locations : [],
      salaryTypes: Array.isArray(parsed.salaryTypes) ? parsed.salaryTypes : [],
      workTypes: Array.isArray(parsed.workTypes) ? parsed.workTypes : [],
    };
  }

  return { ...masterData, vacancies };
};
