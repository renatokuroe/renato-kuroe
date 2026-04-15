import { ImageResponse } from "next/og";

import { SITE_CONFIG } from "@/lib/constants";

export const runtime = "edge";

export async function GET() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#0a0a0a",
                    color: "#ededed",
                    padding: "70px 80px",
                    fontFamily: "Inter, sans-serif",
                }}
            >
                <div style={{ fontSize: 26, letterSpacing: "0.14em", opacity: 0.65 }}>
                    {SITE_CONFIG.name}
                </div>
                <div
                    style={{
                        fontSize: 70,
                        lineHeight: 1.05,
                        letterSpacing: "-0.04em",
                        maxWidth: "920px",
                    }}
                >
                    Senior Mobile &amp; Fullstack Engineer
                </div>
                <div style={{ fontSize: 30, opacity: 0.75, maxWidth: "920px" }}>
                    Reliable products. Scalable architecture. Technical leadership.
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        },
    );
}