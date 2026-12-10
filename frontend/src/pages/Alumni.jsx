import React, { useEffect, useState } from "react";
import { getAlumni } from "../lib/pb";
import { FALLBACK_ALUMNI } from "../lib/fallbackData";
import RosterView from "../components/RosterView";

export default function Alumni() {
  const [batches, setBatches] = useState(FALLBACK_ALUMNI);

  useEffect(() => {
    getAlumni()
      .then((data) => Object.keys(data).length && setBatches(data))
      .catch(() => {});
  }, []);

  return (
    <RosterView
      eyebrow="03 // LEGACY NETWORK"
      title="Alumni"
      subtitle="Graduating batches of ARES Labs & CSD Robocon NITK, promoted seamlessly each year via CMS."
      groups={batches}
      groupLabelPrefix="Batch "
    />
  );
}

