import React, { useEffect, useState } from "react";
import { getActiveTeam } from "../lib/pb";
import { FALLBACK_TEAM } from "../lib/fallbackData";
import RosterView from "../components/RosterView";

export default function Team() {
  const [groups, setGroups] = useState(FALLBACK_TEAM);

  useEffect(() => {
    getActiveTeam()
      .then((data) => Object.keys(data).length && setGroups(data))
      .catch(() => {});
  }, []);

  return (
    <RosterView
      eyebrow="02 // PERSONNEL"
      title="Active Team"
      subtitle="Hover any member to preview portrait; click to inspect role, batch, and contact links."
      groups={groups}
    />
  );
}

