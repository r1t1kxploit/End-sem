import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchISSPosition, fetchPeopleInSpace } from '../services/issService';
import { reverseGeocode } from '../services/geocodeService';
import { calculateSpeed } from '../utils/haversine';

const MAX_POSITIONS = 15;
const MAX_SPEEDS    = 30;
const POLL_INTERVAL = 15_000; // 15 seconds

export function useISSData() {
  const [position, setPosition]         = useState(null);
  const [positions, setPositions]       = useState([]); // last 15
  const [speed, setSpeed]               = useState(null);
  const [speedHistory, setSpeedHistory] = useState([]); // last 30
  const [locationName, setLocationName] = useState('');
  const [people, setPeople]             = useState(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [lastUpdated, setLastUpdated]   = useState(null);

  const prevPosRef  = useRef(null);
  const intervalRef = useRef(null);

  const fetchPeople = useCallback(async () => {
    try {
      const data = await fetchPeopleInSpace();
      setPeople(data);
    } catch {
      // Non-fatal — ISS position still shows
    }
  }, []);

  const fetchPosition = useCallback(async () => {
    try {
      const pos = await fetchISSPosition();
      setError(null);

      // Compute speed from previous position using custom Haversine logic
      if (prevPosRef.current) {
        const timeDiffSeconds = Math.abs(pos.timestamp - prevPosRef.current.timestamp) / 1000;
        const spd = calculateSpeed(prevPosRef.current, pos, timeDiffSeconds);
        
        setSpeed(spd);
        setSpeedHistory((prev) => {
          const updated = [
            ...prev,
            { speed: spd, time: pos.timestamp },
          ];
          return updated.slice(-MAX_SPEEDS);
        });
      }
      prevPosRef.current = pos;

      setPosition(pos);
      setPositions((prev) => [...prev, pos].slice(-MAX_POSITIONS));
      setLastUpdated(new Date());

      // Reverse geocode asynchronously (don't await to avoid blocking)
      reverseGeocode(pos.latitude, pos.longitude).then(setLocationName);
    } catch (err) {
      setError(err.message || 'Failed to fetch ISS position');
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    await fetchPosition();
  }, [fetchPosition]);

  useEffect(() => {
    fetchPosition();
    fetchPeople();

    intervalRef.current = setInterval(fetchPosition, POLL_INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [fetchPosition, fetchPeople]);

  return {
    position,
    positions,
    speed,
    speedHistory,
    locationName,
    people,
    loading,
    error,
    lastUpdated,
    positionCount: positions.length,
    refresh,
  };
}
