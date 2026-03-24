import axios from 'axios';
import { baseURL } from '../../config/envConfig';

const publicHttp = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': true,
  },
});

export default publicHttp;
