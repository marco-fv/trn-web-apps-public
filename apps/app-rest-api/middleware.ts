import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const url = request.nextUrl.clone();
	url.pathname = "/api" + url.pathname;

	return NextResponse.rewrite(url);
}

export const config = {
	matcher: ["/v:version/:path*"],
};
