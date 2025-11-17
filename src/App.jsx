import React, { useState } from "react";
import Fuse from "fuse.js";

export default function App() {
  const [data, setData] = useState([]);
  const [q, setQ] = useState("");

  const fuse = new Fuse(data, {
    includeScore: true,
    threshold: 0.35,
    keys: ["name", "id", "address", "serial", "part"],
  });

  const results = q ? fuse.search(q).map(r => r.item) : data;

  function uploadJSON(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) {
          alert("JSON must be an array of voter objects");
          return;
        }
        setData(parsed);
      } catch (err) {
        alert("Invalid JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>Ambernath Voter Search</h1>

      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="Search name / serial / address"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ width: "60%", padding: 8 }}
        />
        <input
          type="file"
          accept="application/json"
          onChange={uploadJSON}
          style={{ marginLeft: 12 }}
        />
      </div>

      <div>Results: {results.length}</div>

      <div>
        {results.map((v, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginTop: 8,
              borderRadius: 6,
            }}
          >
            <div style={{ fontWeight: 700 }}>
              {v.name}{" "}
              <span style={{ fontWeight: 400, color: "#555" }}>
                (Sr: {v.serial} • Part: {v.part})
              </span>
            </div>
            <div>
              Age: {v.age ?? "—"} | Sex: {v.sex ?? "—"} | PS: {v.polling_station ?? "—"}
            </div>
            <div style={{ color: "#666", marginTop: 6 }}>{v.address}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
