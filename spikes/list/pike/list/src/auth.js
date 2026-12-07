import { InteractionRequiredAuthError, PublicClientApplication } from '@azure/msal-browser';

const clientId = import.meta.env.VITE_ENTRA_CLIENT_ID?.trim();
const graphScopes = ['Files.ReadWrite.AppFolder'];
const redirectUri = new URL(import.meta.env.VITE_ENTRA_REDIRECT_URI, window.location.origin).toString();

const msal = new PublicClientApplication({
  auth: {
    clientId: clientId || '00000000-0000-0000-0000-000000000000',
    authority: 'https://login.microsoftonline.com/consumers',
    redirectUri,
  },
  cache: {
    cacheLocation: 'sessionStorage',
  },
});

let activeAccount;

export const isAuthConfigured = Boolean(clientId);

export async function initializeAuth() {
  await msal.initialize();
  await msal.handleRedirectPromise();
  activeAccount = msal.getActiveAccount() ?? msal.getAllAccounts()[0];
  if (activeAccount) msal.setActiveAccount(activeAccount);
  return activeAccount;
}

export async function signIn() {
  if (!isAuthConfigured) {
    throw new Error('Set VITE_ENTRA_CLIENT_ID in .env.local locally or as a GitHub Actions repository variable for Pages.');
  }
  const result = await msal.loginPopup({ scopes: graphScopes });
  activeAccount = result.account;
  msal.setActiveAccount(activeAccount);
  return activeAccount;
}

export async function signOut() {
  const account = activeAccount;
  await msal.logoutPopup({ account, postLogoutRedirectUri: redirectUri });
  activeAccount = undefined;
}

export async function graphRequest(path, options = {}) {
  if (!activeAccount) throw new Error('Sign in before accessing your OneDrive.');

  let tokenResult;
  try {
    tokenResult = await msal.acquireTokenSilent({ account: activeAccount, scopes: graphScopes });
  } catch (error) {
    if (!(error instanceof InteractionRequiredAuthError)) throw error;
    tokenResult = await msal.acquireTokenPopup({ account: activeAccount, scopes: graphScopes });
  }

  const response = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${tokenResult.accessToken}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    const error = new Error(`Microsoft Graph returned ${response.status}: ${detail || response.statusText}`);
    error.status = response.status;
    throw error;
  }
  return response;
}