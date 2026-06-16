const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  console.warn(
    '[env] EXPO_PUBLIC_API_URL nao definido. Usando fallback local http://localhost:5182/api.'
  );
}

export const env = {
  apiUrl: apiUrl ?? 'http://localhost:5182/api',
};