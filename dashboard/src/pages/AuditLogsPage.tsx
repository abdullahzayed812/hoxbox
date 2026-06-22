import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
} from "react-native";
import { useAuthStore } from "../stores/authStore";

interface AuditLog {
  id: string;
  userId: string;
  username: string;
  action: string;
  resource: string;
  resourceId: string;
  ipAddress: string;
  timestamp: string;
}

const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: "1", userId: "u1", username: "admin", action: "create_user", resource: "users", resourceId: "u5", ipAddress: "192.168.1.1", timestamp: "2024-01-15 14:30:00" },
  { id: "2", userId: "u2", username: "moderator1", action: "update_series", resource: "series", resourceId: "s3", ipAddress: "192.168.1.2", timestamp: "2024-01-15 14:25:00" },
  { id: "3", userId: "u1", username: "admin", action: "delete_user", resource: "users", resourceId: "u4", ipAddress: "192.168.1.1", timestamp: "2024-01-15 14:20:00" },
  { id: "4", userId: "u3", username: "user123", action: "purchase_coins", resource: "transactions", resourceId: "t1", ipAddress: "192.168.1.3", timestamp: "2024-01-15 14:15:00" },
  { id: "5", userId: "u2", username: "moderator1", action: "flag_content", resource: "episodes", resourceId: "e5", ipAddress: "192.168.1.2", timestamp: "2024-01-15 14:10:00" },
];

const ACTION_COLORS: Record<string, string> = {
  create: "#4CAF50",
  update: "#2196F3",
  delete: "#E50914",
  purchase: "#FFD700",
  login: "#9C27B0",
  flag: "#FF9800",
};

export function AuditLogsPage() {
  const { user } = useAuthStore();
  const [logs, setLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [filterAction, setFilterAction] = useState<string>("all");

  const isAdmin = user?.role === "admin";

  const filteredLogs = filterAction === "all" 
    ? logs 
    : logs.filter(log => log.action.includes(filterAction));

  const getActionColor = (action: string) => {
    for (const [key, color] of Object.entries(ACTION_COLORS)) {
      if (action.includes(key)) return color;
    }
    return "#888";
  };

  const formatAction = (action: string) => {
    return action.split("_").map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  if (!isAdmin) {
    return (
      <View style={styles.container}>
        <View style={styles.accessDenied}>
          <Text style={styles.accessIcon}>🔒</Text>
          <Text style={styles.accessTitle}>Access Denied</Text>
          <Text style={styles.accessText}>
            Only administrators can view audit logs.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Audit Logs</Text>
        <View style={styles.filters}>
          {["all", "create", "update", "delete", "purchase"].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterBtn, filterAction === filter && styles.filterBtnActive]}
              onPress={() => setFilterAction(filter)}>
              <Text style={[styles.filterText, filterAction === filter && styles.filterTextActive]}>
                {filter === "all" ? "All" : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.content}>
        {filteredLogs.map((log) => (
          <TouchableOpacity
            key={log.id}
            style={styles.logCard}
            onPress={() => setSelectedLog(log)}>
            <View style={styles.logHeader}>
              <View style={[styles.actionBadge, { backgroundColor: getActionColor(log.action) }]}>
                <Text style={styles.actionText}>{formatAction(log.action)}</Text>
              </View>
              <Text style={styles.timestamp}>{log.timestamp}</Text>
            </View>
            <View style={styles.logDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>User:</Text>
                <Text style={styles.detailValue}>@{log.username}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Resource:</Text>
                <Text style={styles.detailValue}>{log.resource}/{log.resourceId}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>IP:</Text>
                <Text style={styles.detailValue}>{log.ipAddress}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Log Detail Modal */}
      <Modal visible={!!selectedLog} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Details</Text>
              <TouchableOpacity onPress={() => setSelectedLog(null)}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedLog && (
              <View style={styles.modalBody}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>Action</Text>
                  <Text style={styles.detailItemValue}>{formatAction(selectedLog.action)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>User</Text>
                  <Text style={styles.detailItemValue}>@{selectedLog.username} ({selectedLog.userId})</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>Resource</Text>
                  <Text style={styles.detailItemValue}>{selectedLog.resource}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>Resource ID</Text>
                  <Text style={styles.detailItemValue}>{selectedLog.resourceId}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>IP Address</Text>
                  <Text style={styles.detailItemValue}>{selectedLog.ipAddress}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailItemLabel}>Timestamp</Text>
                  <Text style={styles.detailItemValue}>{selectedLog.timestamp}</Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: "#222" },
  title: { color: "#fff", fontSize: 20, fontWeight: "800", marginBottom: 16 },
  filters: { flexDirection: "row", gap: 8 },
  filterBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: "#1a1a1a" },
  filterBtnActive: { backgroundColor: "#E50914" },
  filterText: { color: "#888", fontSize: 12, fontWeight: "600" },
  filterTextActive: { color: "#fff" },
  content: { flex: 1, padding: 16 },
  logCard: { backgroundColor: "#1a1a1a", borderRadius: 12, padding: 16, marginBottom: 12 },
  logHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  actionBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  actionText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  timestamp: { color: "#666", fontSize: 11 },
  logDetails: { gap: 6 },
  detailRow: { flexDirection: "row", gap: 8 },
  detailLabel: { color: "#666", fontSize: 12, width: 60 },
  detailValue: { color: "#fff", fontSize: 12, flex: 1 },
  accessDenied: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
  accessIcon: { fontSize: 64, marginBottom: 16 },
  accessTitle: { color: "#fff", fontSize: 20, fontWeight: "800", marginBottom: 8 },
  accessText: { color: "#888", fontSize: 14, textAlign: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.8)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#1a1a1a", borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "70%", padding: 20 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  closeText: { color: "#888", fontSize: 20 },
  modalBody: { gap: 16 },
  detailItem: { borderBottomWidth: 1, borderBottomColor: "#333", paddingBottom: 12 },
  detailItemLabel: { color: "#666", fontSize: 12, marginBottom: 4 },
  detailItemValue: { color: "#fff", fontSize: 14 },
});