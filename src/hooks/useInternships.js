import { useEffect, useState } from 'react';
import axios from 'axios';
import friendData from '../data/friendData.json';

function normalizeResponse(payload) {
  if (!payload) return [];

  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload.internship_ids && payload.internships_meta) {
    return payload.internship_ids
      .map((id) => payload.internships_meta[id])
      .filter(Boolean);
  }

  return [];
}

export default function useInternships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const apiUrl = import.meta.env.VITE_API_BASE_URL || 'https://internshala.com/hiring/search';

    const fetchInternships = async () => {
      try {
        setLoading(true);
        const response = await axios.get(apiUrl, { timeout: 8000 });
        const internshipsList = normalizeResponse(response.data);

        if (isMounted) {
          setInternships(internshipsList.length > 0 ? internshipsList : normalizeResponse(friendData));
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setInternships(normalizeResponse(friendData));
          setError(null);
        }
      } finally {
        if (isMounted) {
          setTimeout(() => setLoading(false), 500);
        }
      }
    };

    fetchInternships();

    return () => {
      isMounted = false;
    };
  }, []);

  return { internships, loading, error };
}
