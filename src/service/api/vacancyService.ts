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
  data?: string | Record<string, unknown>;
  masterData?: string | Record<string, unknown>;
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

const parseMasterData = (record?: MasterDataRecord): HomepageMasterData => {
  if (!record) return emptyMasterData;

  const raw = record.data ?? record.masterData;
  if (raw == null || raw === "") return emptyMasterData;

  try {
    const parsed: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return emptyMasterData;
    }

    const value = parsed as Record<string, unknown>;
    const strings = (key: string) =>
      Array.isArray(value[key])
        ? (value[key] as unknown[]).filter(
            (item): item is string => typeof item === "string" && item.trim().length > 0
          )
        : [];

    return {
      categories: strings("categories"),
      departments: strings("departments"),
      locations: strings("locations"),
      salaryTypes: strings("salaryTypes"),
      workTypes: strings("workTypes"),
    };
  } catch (error) {
    console.error("Unable to parse master-data record. Check the MockAPI data field.", error);
    return emptyMasterData;
  }
};

export const getVacancyHomepageData = async () => {
  const [masterRecords, vacancies] = await Promise.all([
    getList<MasterDataRecord>("master-data"),
    getList<Vacancy>("vacancies"),
  ]);

  const masterData = parseMasterData(masterRecords[0]);
  const publishedVacancies = vacancies.filter(
    (vacancy) =>
      vacancy.status?.toUpperCase() === "PUBLISHED" && vacancy.isActive !== false
  );

  // If master-data is empty, still show categories represented by published vacancies.
  const categories =
    masterData.categories.length > 0
      ? masterData.categories
      : [...new Set(publishedVacancies.map((vacancy) => vacancy.category).filter(Boolean))];

  return { ...masterData, categories, vacancies };
};
