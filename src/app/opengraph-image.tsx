import { ImageResponse } from "next/og";

export const alt = "Catetan Duit - Personal Finance with Envelope Budgeting & Daily Pacing";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#18181B",
              border: "1px solid #27272A",
              fontSize: "18px",
              color: "#38BDF8",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "5px",
                backgroundColor: "#10B981",
              }}
            />
            <span>Catetan Duit - Engineering Showcase</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#A1A1AA",
            }}
          >
            React Native | NestJS | Prisma | Neon PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#FAFAFA",
            }}
          >
            Catat Cepat. Atur Per Amplop.
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#38BDF8",
            }}
          >
            Kendalikan Ritme Harian.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#A1A1AA",
              maxWidth: "900px",
              marginTop: "8px",
            }}
          >
            Envelope Budgeting, Daily Spending Pacing, Atomic $transaction, and Date-Scoped Composite Indexing (-97.3% Payload).
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#10B981",
          }}
        >
          <span>[PASS] 17/17 Vitest Tests</span>
          <span>|</span>
          <span>[CLEAN] tsc --noEmit</span>
          <span>|</span>
          <span>[FAST] 11ms Indexed Query</span>
          <span>|</span>
          <span>[PURE] Cashflow Isolation</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
