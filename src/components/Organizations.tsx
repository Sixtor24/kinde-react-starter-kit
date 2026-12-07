import { useState } from "react";
import { useKindeAuth } from "@kinde-oss/kinde-auth-react";

type Organization = {
  code: string;
  name: string;
  is_default?: boolean;
};

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; organizations: Organization[]; raw: unknown };

// Calls our Express backend, which calls the Kinde Management API.
export default function Organizations() {
  const { getAccessToken } = useKindeAuth();
  const [state, setState] = useState<State>({ status: "idle" });

  const load = async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/organizations", {
        headers: { Authorization: `Bearer ${await getAccessToken()}` },
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error ?? body.message ?? `Request failed (${res.status})`);
      }
      setState({
        status: "success",
        organizations: body.organizations ?? [],
        raw: body,
      });
    } catch (err) {
      setState({
        status: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    }
  };

  return (
    <section className="orgs" aria-labelledby="orgs-title">
      <div className="orgs-header">
        <div>
          <h2 id="orgs-title" className="text-heading-1">
            Organizations
          </h2>
          <p className="text-body-3 orgs-intro">
            Our backend verifies your session, then calls{" "}
            <code>GET /api/v1/organizations</code> on the Kinde Management API.
          </p>
        </div>
        <button
          className="btn btn-dark"
          type="button"
          onClick={load}
          disabled={state.status === "loading"}
        >
          {state.status === "loading" ? "Loading..." : "Load organizations"}
        </button>
      </div>

      <div aria-live="polite">
        {state.status === "error" && (
          <p className="orgs-error" role="alert">
            Could not load organizations: {state.message}
          </p>
        )}

        {state.status === "success" && (
          <>
            <div className="orgs-table-wrap">
              <table className="orgs-table">
                <caption className="text-subtle">
                  {state.organizations.length} organizations returned
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Code</th>
                  </tr>
                </thead>
                <tbody>
                  {state.organizations.map((org) => (
                    <tr key={org.code}>
                      <td>
                        {org.name}
                        {org.is_default && <span className="orgs-badge">Default</span>}
                      </td>
                      <td>
                        <code>{org.code}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-heading-2 orgs-raw-title">Raw API response</h3>
            <pre className="api-result">{JSON.stringify(state.raw, null, 2)}</pre>
          </>
        )}
      </div>
    </section>
  );
}
