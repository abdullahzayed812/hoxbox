// HOXBOX Threat Intelligence & Adaptive Firewall Engine
// Location: /backend/functions/security_intel_defender.ts

export class SecurityIntelDefender {
  private static readonly MAX_REQUESTS_PER_MINUTE = 60;

  // Rate Limiting checker mapping
  private static ipVelocityLogKeys: Record<string, { requestsCount: number; windowStart: number }> = {};
  
  // Track unique nonces and throw 403 instantly on collision
  private static processedNonces: Set<string> = new Set();

  static validateSecurityTokens(nonce: string, clientIp: string): void {
    // 1. Audit check: Nonce collision detection (Anti-Replay Protection)
    if (this.processedNonces.has(nonce)) {
      throw new Error(`Security Exception: Nonce collision detected (${nonce}). Blocked transaction replication.`);
    }
    
    // Register nonce
    this.processedNonces.add(nonce);
    
    // Optional clean to prevent infinite RAM usage
    if (this.processedNonces.size > 200000) {
      this.processedNonces.clear();
    }

    // 2. Velocity Limit Checking
    const now = Date.now();
    const metrics = this.ipVelocityLogKeys[clientIp] || { requestsCount: 0, windowStart: now };

    if (now - metrics.windowStart > 60000) {
      metrics.requestsCount = 1;
      metrics.windowStart = now;
    } else {
      metrics.requestsCount += 1;
    }

    this.ipVelocityLogKeys[clientIp] = metrics;

    if (metrics.requestsCount > this.MAX_REQUESTS_PER_MINUTE) {
      throw new Error(`Threat Level Elevated: Velocity limit triggered on IP ${clientIp}. Access temporarily restricted.`);
    }
  }

  // Calculate reputational score based on past incidents and fingerprint integrity
  static applyReputationalCheck(currentReputation: number, hasFailedVerification: boolean): number {
    if (hasFailedVerification) {
      return Math.max(0, currentReputation - 15);
    }
    return Math.min(100, currentReputation + 1);
  }
}
