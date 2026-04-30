import { importLibrary, setOptions } from '@googlemaps/js-api-loader';

type GoogleWithMaps = typeof google;

let googlePromise: Promise<GoogleWithMaps> | null = null;

export const loadGoogleMaps = () => {
  if (googlePromise) return googlePromise;

  const apiKey = import.meta.env.PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error('Missing PUBLIC_GOOGLE_MAPS_API_KEY'));
  }

  setOptions({
    key: apiKey,
  });

  googlePromise = Promise.all([importLibrary('maps'), importLibrary('places')]).then(
    () => window.google as GoogleWithMaps
  );
  return googlePromise;
};
