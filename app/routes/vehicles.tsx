import type { Route } from "./+types/vehicles";

export async function loader() {
  const base = process.env.API_BASE_URL ?? "http://10.0.2.9:3000";
  const res = await fetch(`${base}/api/vehicles`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Response("Failed to load vehicles", { status: res.status });
  }
  const vehicles: Array<{
    id: number;
    make: string;
    model: string;
    year: number;
    veh_listing_type: "Used" | "New";
  }> = await res.json();

  return { vehicles };
}

export default function Vehicles({ loaderData }: Route.ComponentProps) {
  const { vehicles } = loaderData;

  return (
    <main style={{ padding: 24 }}>
      <h1>Vehicles</h1>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["ID", "Make", "Model", "Year", "Listing Type"].map((h) => (
                <th
                  key={h}
                  style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "8px" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id}>
                <td style={{ padding: "8px", borderBottom: "1px solid #f0f0f0" }}>{v.id}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #f0f0f0" }}>{v.make}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #f0f0f0" }}>{v.model}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #f0f0f0" }}>{v.year}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #f0f0f0" }}>
                  {v.veh_listing_type}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
