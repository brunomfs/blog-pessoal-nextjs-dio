import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.SUPABASE_URL + '/rest/v1',
  headers: {
    apikey: process.env.SUPABASE_PUBLISHABLE_KEY,
  },
});
