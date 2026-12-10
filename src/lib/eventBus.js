const listeners = {};
export const eventBus = {
  subscribe(eventName, callback) {
    if (!listeners[eventName]) {
      listeners[eventName] = new Set();
    }
    listeners[eventName].add(callback);
    return () => {
      listeners[eventName].delete(callback);
    };
  },
  emit(eventName, data) {
    if (!listeners[eventName]) return;
    listeners[eventName].forEach((callback) => {
      callback(data);
    });
  },
};