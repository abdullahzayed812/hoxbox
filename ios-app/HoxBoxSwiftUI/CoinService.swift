import Foundation
import Combine

/**
 * HOXBOX - ENTERTAINMENT COINS SERVICE
 * FREE coins earned from watching - FOR FUN ONLY
 * NO WALLET • NO PAYMENT • NO RECHARGE
 */

class CoinService: ObservableObject {
    static let shared = CoinService()
    
    @Published var balance: Int = 0
    
    private init() {
        balance = UserDefaults.standard.integer(forKey: "coin_balance")
        if balance == 0 { balance = 100 }
    }
    
    func earnCoins(seconds: Int) {
        let earned = (seconds / 60) * 10
        balance += earned
        UserDefaults.standard.set(balance, forKey: "coin_balance")
    }
    
    func claimDailyBonus() {
        balance += 50
        UserDefaults.standard.set(balance, forKey: "coin_balance")
    }
    
    func spend(amount: Int) -> Bool {
        guard balance >= amount else { return false }
        balance -= amount
        UserDefaults.standard.set(balance, forKey: "coin_balance")
        return true
    }
}
