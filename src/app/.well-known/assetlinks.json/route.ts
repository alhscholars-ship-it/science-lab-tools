import { NextResponse } from "next/server";

export const dynamic = "force-static";

const assetLinks = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.sciencecalchub.twa",
      sha256_cert_fingerprints: [
        "12:14:91:2B:0F:F4:14:51:AF:DE:1A:05:9B:4E:D3:08:5E:3A:E1:CB:E2:73:47:D1:8E:E9:3B:90:55:00:E6:9F",
      ],
    },
  },
];

export function GET() {
  return NextResponse.json(assetLinks, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
