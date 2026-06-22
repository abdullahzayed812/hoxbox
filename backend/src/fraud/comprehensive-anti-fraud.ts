export class AntiFraudService {
  async preCheck(
    _userId: string,
    _deviceHash: string,
    _actionType: string,
  ): Promise<{ allowed: boolean; riskScore: number; reason?: string }> {
    return { allowed: true, riskScore: 0 };
  }
}

export class DeviceFingerprintStore {
  async registerDevice(_userId: string, _deviceHash: string, _meta: object): Promise<void> {}

  async getDevicesByUser(_userId: string): Promise<{ riskScore: number; accountsCount: number; firstSeen?: Date; lastSeen?: Date }[]> {
    return [];
  }

  async getDevice(_deviceHash: string): Promise<{ riskScore: number; accountsCount: number; firstSeen?: Date; lastSeen?: Date } | null> {
    return null;
  }
}

export class RewardClaimsStore {
  async canClaimReward(
    _userId: string,
    _deviceHash: string,
    _episodeId: string,
    _rewardType: string,
  ): Promise<{ canClaim: boolean; reason?: string }> {
    return { canClaim: true };
  }
}
