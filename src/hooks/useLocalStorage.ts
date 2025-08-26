export default function useLocalStorage(key: string) {
  const get = (): string | null => {
    return window.localStorage.getItem(key);
  };

  const set = (value: string): void => {
    window.localStorage.setItem(key, value);
  };

  const remove = (): void => {
    window.localStorage.removeItem(key);
  };

  return { get, set, remove };
}
