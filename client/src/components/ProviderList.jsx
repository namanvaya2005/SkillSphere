function ProviderList({ providers }) {
  if (!providers || providers.length === 0) {
    return (
      <p className="no-providers">
        No providers found
      </p>
    );
  }

  return (
    <div className="provider-list">
      {providers.map((p) => (
        <div key={p._id} className="provider-card">
          <h4 className="provider-name">{p.name}</h4>

          <p>
            <span className="label">Skill:</span>
            {p.skill?.name}
          </p>

          <p>
            <span className="label">Location:</span>
            {p.location}
          </p>

          <p>
            <span className="label">Phone:</span>
            {p.phone}
          </p>

          <p className="rating">
            ⭐ {p.rating}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProviderList;
