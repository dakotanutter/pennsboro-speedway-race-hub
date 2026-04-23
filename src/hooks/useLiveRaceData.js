import { useEffect, useState } from 'react';
import { getTonightRace } from '../services/liveRaceApi';

function useLiveRaceData() {
  const [raceData, setRaceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchLiveRaceData() {
      try {
        const data = await getTonightRace();

        if (cancelled) {
          return;
        }

        setRaceData(data);
        setError('');
      } catch (fetchError) {
        if (cancelled) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : 'Unable to load live race data from Pennsboro Speedway sources.'
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchLiveRaceData();
    const interval = setInterval(fetchLiveRaceData, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { raceData, loading, error };
}

export default useLiveRaceData;
