import { handleLogin, handleLogout, handleCallback, handleProfile } from '@auth0/nextjs-auth0';

/* eslint-disable @typescript-eslint/no-explicit-any */
export const GET = async (request: Request, context: { params: Promise<{ auth0: string }> }) => {
  const { auth0 } = await context.params;
  const req = request as any;

  switch (auth0) {
    case 'login':
      return handleLogin(req);
    case 'logout':
      return handleLogout(req);
    case 'callback':
      return handleCallback(req);
    case 'me':
      return handleProfile(req);
    default:
      return new Response('Not Found', { status: 404 });
  }
};