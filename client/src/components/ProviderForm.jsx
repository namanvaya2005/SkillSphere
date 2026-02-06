import { useEffect, useState } from "react";
import { getSkills, createProvider } from "../services/api";

function ProviderForm({ onProviderAdded }) {
  const [name, setName] = useState("");
  const [skill, setSkill] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills().then((res) => setSkills(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createProvider({
      name,
      skill,
      location,
      phone,
    });

    setName("");
    setSkill("");
    setLocation("");
    setPhone("");

    onProviderAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Add Provider</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <br /><br />

      <select
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
        required
      >
        <option value="">Select Skill</option>
        {skills.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />

      <br /><br />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">Add Provider</button>
    </form>
  );
}

export default ProviderForm;
