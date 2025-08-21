type Listener = (loading: boolean) => void;

class LoadingStore {
  private loading: boolean = false;
  private listeners: Set<Listener> = new Set();

  constructor() {
    if (typeof window !== "undefined") {
      // Set initial loading state
      this.loading = true;
      // Auto hide after initial load
      setTimeout(() => this.setLoading(false), 500);
    }
  }

  setLoading(value: boolean) {
    this.loading = value;
    this.notify();
  }

  getLoading(): boolean {
    return this.loading;
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    listener(this.loading); // Notify immediately with current state
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((listener) => listener(this.loading));
  }
}

export const loadingStore = new LoadingStore();
