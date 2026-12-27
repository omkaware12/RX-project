import axios from "axios";

const MOCK_API_BASE_URL =
  "https://6b2bcd41834721165eb5882b.mockapi.io";

  const vacancyApi = axios.create({
  baseURL: "https://6b2bdeca834721165eb59627.mockapi.io/",
});


const mockApi = axios.create({
  baseURL: MOCK_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getClientLogos = async () => {
  const response = await mockApi.get("/clients");
  return response.data;
};

export const getHospitalUpdates = async () => {
  const response = await mockApi.get("/hospital-updates");
  return response.data;
};

export const getJobsOfTheDay = async () => {
  const response = await vacancyApi.get("/vacancies");
  return response.data;
};