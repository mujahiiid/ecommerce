import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || '/catalog';

const httpClient = axios.create({
  baseURL,
  timeout: 10000,
});

export default httpClient;
