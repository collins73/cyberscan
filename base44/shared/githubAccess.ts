// Picks the GitHub token a caller may act with.
// Regular users must use their own connected GitHub account, so GitHub itself
// enforces which repositories they can touch. Only admins may fall back to the
// app owner's shared GitHub connection.
const CODE_SCANNER_CONNECTOR_ID = '69e6ef79b8560c81acb30cf1';

export async function getCallerGithubToken(base44, user) {
  try {
    const conn = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CODE_SCANNER_CONNECTOR_ID);
    if (conn?.accessToken) return conn.accessToken;
  } catch (_) { /* user has not connected their GitHub account */ }
  if (user.role === 'admin') {
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('github');
    return accessToken;
  }
  return null;
}