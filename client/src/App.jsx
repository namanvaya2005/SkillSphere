import { useState } from "react";
import Navbar from "./components/Navbar";
import SkillSelect from "./components/SkillSelect";
import ProviderList from "./components/ProviderList";
import ProviderForm from "./components/ProviderForm";
import { getProviders } from "./services/api";
import "./App.css";

function App() {
  const [skill, setSkill] = useState("");
  const [location, setLocation] = useState("");
  const [providers, setProviders] = useState([]);

  const searchProviders = () => {
    getProviders({ skill, location })
      .then((res) => setProviders(res.data))
      .catch((err) => console.error(err));
  };

  return (
    <>
      {/* TOP NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="app">
        <h1 className="title">SkillSphere</h1>

        <div className="container">
          {/* LEFT CARD – ADD PROVIDER */}
          <div className="card">
            <ProviderForm onProviderAdded={searchProviders} />
          </div>

          {/* RIGHT CARD – SEARCH PROVIDERS */}
          <div className="card">
            <h3>Search Providers</h3>

            <SkillSelect onSkillChange={setSkill} />

            <input
              className="input"
              placeholder="Enter location (e.g. Delhi)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <button className="btn" onClick={searchProviders}>
              Search
            </button>

            <ProviderList providers={providers} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

