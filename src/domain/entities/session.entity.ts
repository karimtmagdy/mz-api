import { SessionFields } from "@/domain/types/session.types";

export class SessionEntity {
  public readonly id: string;
  public readonly accountId: string;
  public readonly refreshTokenHash: string;
  public readonly expiresAt: Date;
  public readonly deviceInfo: string | null;
  public revokedAt: Date | null;
  public replacedByHash: string | null;

  constructor(params: { id: string; data: SessionFields }) {
    this.id = params.id;
    this.accountId = params.data.accountId;
    this.refreshTokenHash = params.data.refreshTokenHash;
    this.expiresAt = params.data.expiresAt;
    this.revokedAt = params.data.revokedAt;
    this.replacedByHash = params.data.replacedByHash;
    this.deviceInfo = params.data.deviceInfo;
  }

  get isRevoked(): boolean {
    return this.revokedAt !== null;
  }

  get isExpired(): boolean {
    return this.expiresAt.getTime() <= Date.now();
  }

  get isActive(): boolean {
    return !this.isRevoked && !this.isExpired;
  }

  revoke(replacedByHash: string | null = null): void {
    this.revokedAt = new Date();
    this.replacedByHash = replacedByHash;
  }
}
