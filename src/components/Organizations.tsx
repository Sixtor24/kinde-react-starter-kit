import { useState } from "react";
import { useKindeAuth } from "@kinde-oss/kinde-auth-react";

// Calls our Express backend, which calls the Kinde Management API.
export default function Organizations() {
  const { getAccessToken } = useKindeAuth();
  const [result, setResult] = useState("");

  const load = async () => {
    setResult("Loading...");
    try {
      const res = await fetch("/api/organizations", {
        headers: { Authorization: `Bearer ${await getAccessToken()}` },
      });
      setResult(JSON.stringify(await res.json(), null, 2));
    } catch (err) {
      setResult(String(err));
    }
  };

  return (
    <section className="next-steps-section">
      <h2 className="text-heading-1">Organizations</h2>
      <p className="text-body-3">
        <code>GET /api/organizations</code> on our backend, which calls{" "}
        <code>GET /api/v1/organizations</code> on the Kinde Management API.
      </p>
      <button className="btn btn-dark" type="button" onClick={load}>
        Load organizations
      </button>
      {result && <pre className="api-result">{result}</pre>}
    </section>
  );
}
