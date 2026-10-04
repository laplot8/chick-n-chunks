export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export const isValidPakistanPhone = (value: string) => /^(?:\+92|0)?3\d{9}$/.test(value.replace(/[\s-]/g, ''));
