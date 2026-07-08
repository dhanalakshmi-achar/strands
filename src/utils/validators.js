/**
 * Secures safe syntax validation schemas
 */
export function validateEmail(email) {
  const schema = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return schema.test(email);
}

export function validatePassword(password) {
  return password.length >= 8;
}
