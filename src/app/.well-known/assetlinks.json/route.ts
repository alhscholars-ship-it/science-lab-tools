import { NextResponse } from "next/server";

export async function GET() {
  const assetLinks = [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "com.sciencecalchub.twa",
        sha256_cert_fingerprints: [
          "AD:4F:3B:39:C1:E1:16:88:19:41:10:EF:9C:07:FB:B2:BF:9E:40:09:CC:55:A4:56:4D:BB:A9:79:3C:59:BD:BE",
        ],
      },
    },
  ];

  return NextResponse.json(assetLinks, {
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
