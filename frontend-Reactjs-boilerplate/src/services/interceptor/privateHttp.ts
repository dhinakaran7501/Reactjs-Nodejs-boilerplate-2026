import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { store } from '../../store';
import { baseURL, credentials } from '../../config/envConfig';
import { loadFromLocalStorage, removeFromLocalStorage, setCookie } from '../../utils/helpers';
import { hideLoader, showLoader } from '../../store/reducers/common/loader.reducer';

// ---- timezone helper -------------------------------------------------------
const getLocalTimeZone = (): string => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return typeof tz === 'string' && tz.trim() ? tz : 'UTC';
  } catch {
    return 'UTC';
  }
};

// Loader request counter
let activeRequests = 0;
const startLoader = () => {
  if (activeRequests === 0) store.dispatch(showLoader());
  activeRequests++;
};
const stopLoader = () => {
  activeRequests = Math.max(activeRequests - 1, 0);
  if (activeRequests === 0) store.dispatch(hideLoader());
};

// Axios instance
const privateHttp = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

privateHttp.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    startLoader();

    // attach timezone header on every request
    const tz = getLocalTimeZone();
    // you can also add a short alias if your backend accepts it
    config.headers['x-timezone'] = tz;
    // config.headers["x-tz"] = tz;

    const tokenData: { accessToken: string } | null = loadFromLocalStorage(credentials, true);

    if (tokenData?.accessToken) {
      config.headers.Authorization = `Bearer ${tokenData.accessToken}`;
    }

    // if (tenantData) {
    //   const { tenant_id } = JSON.parse(tenantData);
    //   if (tenant_id) config.headers['x-tenant_id'] = tenant_id;
    // }

    return config;
  },
  (error) => {
    stopLoader();
    return Promise.reject(error);
  },
);

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else if (token) prom.resolve(token);
  });
  failedQueue = [];
};

privateHttp.interceptors.response.use(
  (response) => {
    stopLoader();
    return response;
  },
  async (error: AxiosError & { config: any }) => {
    stopLoader();
    const originalRequest = error.config;

    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        // Queue request until refresh finishes
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              // keep timezone on retried request
              originalRequest.headers['x-timezone'] = getLocalTimeZone();
              resolve(privateHttp(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const cookie: { refreshToken: string } | null = loadFromLocalStorage(credentials, true);
        if (!cookie?.refreshToken) {
          removeFromLocalStorage(credentials);
          window.location.href = '/';
          return Promise.reject(new Error('No refresh token'));
        }

        // include timezone header on refresh call too
        const response = await axios.post(
          `${baseURL}/auth/refresh-token`,
          //   {
          //     id: cookie.id,
          //     email: cookie.email,
          //     firstName: cookie.firstName,
          //     refreshToken: cookie.refreshToken,
          //   },
          {
            headers: { 'x-timezone': getLocalTimeZone() },
          },
        );

        const data = response.data.data;

        // save new token
        setCookie(credentials, data, 1);

        processQueue(null, data.accessToken);

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        // preserve timezone on the original request after refresh
        originalRequest.headers['x-timezone'] = getLocalTimeZone();

        isRefreshing = false;
        return privateHttp(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        removeFromLocalStorage(credentials);
        window.location.href = '/';
        isRefreshing = false;
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default privateHttp;
