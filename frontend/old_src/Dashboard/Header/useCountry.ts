import { useState, useEffect } from 'react';
import { iso1A2Code } from '@ideditor/country-coder';

type PositionError = {
  PERMISSION_DENIED: number,
  POSITION_UNAVAILABLE: number,
  TIMEOUT: number,
  code: number,
  message: string
}

type CountryData = {
  name: string,
  code: string
}

export function useCountry() {
  const [country, setCountry] = useState<CountryData | null>(null);
  const [error, setError] = useState<PositionError | null>(null);
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const code = iso1A2Code([pos.coords.longitude, pos.coords.latitude]);
      if (!code) {
        return;
      }
      const regionNames = new Intl.DisplayNames(['ru'], { type: 'region' });
      const countryName = regionNames.of(code);
      if (!countryName) {
        return;
      }
      setCountry({ name: countryName, code });
    }, (err) => {
      setError(err);
    });
  }, []);
  return { country, error };
}
