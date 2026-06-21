import { useEffect, useState } from "react";
import { fetchDestinations } from "@/lib/api.ts";
import seedData from "@/data/seed-data.json";
import type { Destination } from "@/lib/types.ts";

export default function useDestinationsFallback() {
  const [destinations, setDestinations] = useState<Destination[] | undefined>(undefined);

  useEffect(() => {
    fetchDestinations()
      .then((result) => {
        if (result.length === 0) {
          setDestinations(seedData.destinations || []);
        } else {
          setDestinations(result);
        }
      })
      .catch(() => setDestinations(seedData.destinations || []));
  }, []);

  return destinations;
}
