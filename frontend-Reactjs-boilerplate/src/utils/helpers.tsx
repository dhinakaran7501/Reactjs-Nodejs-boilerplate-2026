import { Suspense } from 'react';
import type { ComponentType, LazyExoticComponent, ReactNode } from 'react';
import Loader from '../components/common/Loader';

export function withLazy<T extends object>(
  Component: LazyExoticComponent<ComponentType<T>>,
  fallback: ReactNode = <Loader isVisible />,
) {
  const Wrapped = (props: T) => (
    <Suspense fallback={fallback}>
      <Component {...props} />
    </Suspense>
  );

  Wrapped.displayName = `withLazy(${Component.name || 'LazyComponent'})`;
  return Wrapped;
}

export function saveToLocalStorage<T>(key: string, value: T, encode = false) {
  try {
    const stringified = JSON.stringify(value);
    const data = encode ? btoa(stringified) : stringified;
    localStorage.setItem(key, data);
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

export function loadFromLocalStorage<T>(key: string, encoded = false): T | null {
  try {
    const data = localStorage.getItem(key);
    if (!data) return null;

    const decoded = encoded ? atob(data) : data;
    return JSON.parse(decoded) as T;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
}

export function removeFromLocalStorage(key: string) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
}

export function clearLocalStorage() {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
}

export function setCookie(cname: string, cvalue: string | null, exdays: number = 30): void {
  const storedValue = typeof cvalue === 'string' ? cvalue : JSON.stringify(cvalue);
  const encodedValue = btoa(storedValue);
  const d: Date = new Date();
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
  const expires: string = 'expires=' + d.toUTCString();
  document.cookie = `${cname}=${encodedValue};${expires};path=/`;
}

export const getStoredData = (data: string) => {
  try {
    const decodedValue = atob(data);
    return JSON.parse(decodedValue);
  } catch (error) {
    console.warn('Corrupted cookie value:', error);
    return null;
  }
};

export function getCookie(cname: string) {
  const name: string = `${cname}=`;
  const ca: string[] = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    const c: string = ca[i].trim();
    if (c.indexOf(name) === 0) {
      return getStoredData(c.substring(name.length, c.length));
    }
  }
  return null;
}

export function deleteCookie(name: string) {
  setCookie(name, '', -1);
}
