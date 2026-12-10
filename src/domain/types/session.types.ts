export interface SessionFields {
  accountId: string;
  refreshTokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  replacedByHash: string | null;
  deviceInfo: string | null;
}
