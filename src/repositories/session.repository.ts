import Session from "../models/session.model";

export class SessionRepository {
  async create(data: any) {
    return Session.create(data);
  }

  async findByUserId(userId: string) {
    return Session.find({
      userId,
      isRevoked: false,
      expiresAt: { $gt: new Date() },
    });
  }

  async findAllUserSessions(userId: string) {
    return Session.find({ userId }).sort({ createdAt: -1 });
  }

  async revokeSession(id: string) {
    return Session.findByIdAndUpdate(id, {
      isRevoked: true,
    });
  }

  async revokeAllUserSessions(userId: string) {
    return Session.updateMany(
      { userId },
      { isRevoked: true }
    );
  }

  async revokeById(sessionId: string, userId: string) {
    return Session.findOneAndUpdate(
      { _id: sessionId, userId },
      { isRevoked: true }
    );
  }

  async deleteExpiredSessions() {
    return Session.deleteMany({
      expiresAt: { $lt: new Date() },
    });
  }
}