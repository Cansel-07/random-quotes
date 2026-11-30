import { handleLogin, handleLogout, handleCallback, handleProfile } from '@auth0/nextjs-auth0';
import { NextRequest, NextResponse } from 'next/server';

/* eslint-disable @typescript-eslint/no-explicit-any */

export async function GET(request: NextRequest, context: any) {
  const params = await context.params;
  const authCtx = { params };

  try {
    if (params.auth0 === 'login') return await handleLogin(request, authCtx);
    if (params.auth0 === 'logout') return await handleLogout(request, authCtx);
    if (params.auth0 === 'callback') return await handleCallback(request, authCtx);
    if (params.auth0 === 'me') return await handleProfile(request, authCtx);
    
    return new Response('Not Found', { status: 404 });
  } catch (error: any) {
    if (error?.message?.includes('access_denied') || error?.message?.includes('User did not authorize')) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    console.error("Auth GET Error:", error);
    return new Response(error.message || "Auth Error", { status: 500 });
  }
}

export async function POST(request: NextRequest, context: any) {
  const params = await context.params;
  const authCtx = { params };

  try {
    if (params.auth0 === 'callback') return await handleCallback(request, authCtx);
    return new Response('Not Found', { status: 404 });
  } catch (error: any) {
    console.error("Auth POST Error:", error);
    return new Response(error.message || "Auth Error", { status: 500 });
  }
}