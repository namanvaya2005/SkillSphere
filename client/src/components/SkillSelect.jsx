

import { useEffect, useState } from "react";
import { getSkills } from "../services/api";

function SkillSelect({ onSkillChange }) {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills().then((res) => setSkills(res.data));
  }, []);

  return (
    <div style={{ marginTop: "10px" }}>
      <select onChange={(e) => onSkillChange(e.target.value)}>
        <option value="">Select Skill</option>
        {skills.map((skill) => (
          <option key={skill._id} value={skill._id}>
            {skill.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SkillSelect;
