import { SessionEntity } from "@/domain/entities/session.entity";
import { SessionFields } from "@/domain/types/session.types";

export type CreateSessionData = Omit<
  SessionFields,
  "revokedAt" | "replacedByHash"
> & {
  revokedAt?: null;
  replacedByHash?: null;
};

export interface ISessionRepository {
  create(data: CreateSessionData): Promise<SessionEntity>;
  findByRefreshTokenHash(hash: string): Promise<SessionEntity | null>;
  revoke(id: string, replacedByHash?: string | null): Promise<SessionEntity | null>;
  revokeAllForAccount(accountId: string): Promise<number>;
}
