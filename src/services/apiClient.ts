import axios from 'axios';
import { API } from '../app/constants';

export const apiClient = axios.create({
  baseURL: API.BASE_URL,
  timeout: API.TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});
