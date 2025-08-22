export const isEmail = (email) => /\S+@\S+\.\S+/.test(email);
export const isPasswordStrong = (pwd) => typeof pwd === 'string' && pwd.length >= 6;
export const isUsernameValid = (u) => typeof u === 'string' && /^[a-zA-Z0-9_]{3,30}$/.test(u);