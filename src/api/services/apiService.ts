import { apiClient } from "../client/apiClient";
import type { Patient } from "../../types/patient";

export const getPatients = async (): Promise<Patient[]> => {
  const response = await apiClient.get<Patient[]>("/");
  return response.data;
};