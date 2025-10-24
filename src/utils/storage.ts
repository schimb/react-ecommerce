export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const savedCart = localStorage.getItem(key);
    console.log(`Got ${key} from localStorage`);
    return savedCart ? JSON.parse(savedCart) : defaultValue;
  } catch (error) {
    console.error(`Failed to load ${key} from localStorage: ${error}`);
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    console.log(`Saved ${key} to localStorage`);
  } catch (error) {
    console.error(`Failed to save ${key} to localStorage: ${error}`);
  }
}
