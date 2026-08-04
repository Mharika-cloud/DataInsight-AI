import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const uploadDataset = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_URL}/data/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const cleanDataset = async (datasetId: number) => {
  const response = await axios.post(`${API_URL}/data/clean`, { dataset_id: datasetId });
  return response.data;
};

export const getDataset = async (datasetId: number) => {
  const response = await axios.get(`${API_URL}/data/${datasetId}`);
  return response.data;
};

export const getDatasetData = async (datasetId: number, rows = 100) => {
  const response = await axios.get(`${API_URL}/data/${datasetId}/data?rows=${rows}`);
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_URL}/data/history`);
  return response.data;
};
