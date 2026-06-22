import SwiftUI

struct DashboardView: View {
    @State private var selectedTimeframe = "Today"
    
    let timeframes = ["Today", "Week", "Month", "Year"]
    
    var stats = [
        DashboardStat(id: "1", title: "Total Users", value: "12,456", change: "+12%", icon: "person.3.fill", color: .blue),
        DashboardStat(id: "2", title: "Active Users", value: "8,234", change: "+8%", icon: "person.fill.checkmark", color: .green),
        DashboardStat(id: "3", title: "Watch Time (hrs)", value: "45,678", change: "+15%", icon: "clock.fill", color: .purple),
        DashboardStat(id: "4", title: "Revenue", value: "$2,345", change: "+5%", icon: "dollarsign.circle.fill", color: .yellow),
    ]
    
    var body: some View {
        ZStack {
            Color(hex: "#0D0D0D").ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 24) {
                    // Header
                    HStack {
                        Text("Dashboard")
                            .font(.title).fontWeight(.bold)
                            .foregroundColor(.white)
                        Spacer()
                        
                        // Timeframe Picker
                        Menu {
                            ForEach(timeframes, id: \.self) { tf in
                                Button(tf) { selectedTimeframe = tf }
                            }
                        } label: {
                            HStack {
                                Text(selectedTimeframe)
                                Image(systemName: "chevron.down")
                            }
                            .padding(.horizontal, 12)
                            .padding(.vertical, 8)
                            .background(Color.gray.opacity(0.2))
                            .cornerRadius(8)
                            .foregroundColor(.white)
                        }
                    }
                    .padding(.horizontal)
                    
                    // Stats Grid
                    LazyVGrid(columns: [
                        GridItem(.flexible()),
                        GridItem(.flexible())
                    ], spacing: 16) {
                        ForEach(stats) { stat in
                            StatCard(stat: stat)
                        }
                    }
                    .padding(.horizontal)
                    
                    // Charts Section
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Overview")
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        // Placeholder Chart
                        RoundedRectangle(cornerRadius: 16)
                            .fill(Color.gray.opacity(0.1))
                            .frame(height: 200)
                            .overlay(
                                VStack {
                                    Image(systemName: "chart.line.uptrend.xyaxis")
                                        .font(.system(size: 50))
                                        .foregroundColor(.gray)
                                    Text("Charts coming soon")
                                        .foregroundColor(.gray)
                                }
                            )
                    }
                    .padding(.horizontal)
                    
                    // Recent Activity
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Recent Activity")
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        ForEach(0..<5, id: \.self) { _ in
                            ActivityRow()
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.vertical)
            }
        }
        .navigationTitle("Dashboard")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct DashboardStat: Identifiable {
    let id: String
    let title: String
    let value: String
    let change: String
    let icon: String
    let color: Color
}

struct StatCard: View {
    let stat: DashboardStat
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Image(systemName: stat.icon)
                    .font(.title2)
                    .foregroundColor(stat.color)
                Spacer()
                Text(stat.change)
                    .font(.caption).fontWeight(.bold)
                    .foregroundColor(.green)
            }
            
            Text(stat.value)
                .font(.title2).fontWeight(.bold)
                .foregroundColor(.white)
            
            Text(stat.title)
                .font(.caption)
                .foregroundColor(.gray)
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(16)
    }
}

struct ActivityRow: View {
    var body: some View {
        HStack(spacing: 12) {
            Circle()
                .fill(Color.blue.opacity(0.2))
                .frame(width: 40, height: 40)
                .overlay(
                    Image(systemName: "person.fill")
                        .foregroundColor(.blue)
                )
            
            VStack(alignment: .leading, spacing: 2) {
                Text("New user registered")
                    .font(.subheadline)
                    .foregroundColor(.white)
                Text("2 minutes ago")
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            
            Spacer()
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}