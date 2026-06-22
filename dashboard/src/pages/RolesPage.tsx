import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import { useAuthStore } from "../stores/authStore";

interface Role {
  id: string;
  name: string;
  permissions: string[];
}

const ROLES: Role[] = [
  { id: "user", name: "User", permissions: ["read", "watch", "comment"] },
  { id: "moderator", name: "Moderator", permissions: ["read", "watch", "comment", "moderate", "report"] },
  { id: "admin", name: "Admin", permissions: ["read", "watch", "comment", "moderate", "report", "manage_users", "manage_content", "view_analytics", "manage_settings"] },
];

const PERMISSIONS = [
  { id: "read", label: "View Content" },
  { id: "watch", label: "Watch Videos" },
  { id: "comment", label: "Post Comments" },
  { id: "moderate", label: "Moderate Content" },
  { id: "report", label: "Report Issues" },
  { id: "manage_users", label: "Manage Users" },
  { id: "manage_content", label: "Manage Content" },
  { id: "view_analytics", label: "View Analytics" },
  { id: "manage_settings", label: "Manage Settings" },
];

export function RolesPage() {
  const { user } = useAuthStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const canManage = user?.role === "admin";

  const handleRoleClick = (role: Role) => {
    setSelectedRole(role);
    setShowModal(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Role Management</Text>
        {canManage && (
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add Role</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content}>
        {ROLES.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={styles.roleCard}
            onPress={() => handleRoleClick(role)}
            disabled={!canManage && role.id !== user?.role}>
            <View style={styles.roleHeader}>
              <View style={[styles.roleBadge, { backgroundColor: getRoleColor(role.id) }]}>
                <Text style={styles.roleBadgeText}>{role.name}</Text>
              </View>
              <Text style={styles.permissionCount}>
                {role.permissions.length} permissions
              </Text>
            </View>
            <View style={styles.permissionsList}>
              {role.permissions.slice(0, 3).map((perm) => (
                <View key={perm} style={styles.permissionChip}>
                  <Text style={styles.permissionChipText}>{perm}</Text>
                </View>
              ))}
              {role.permissions.length > 3 && (
                <Text style={styles.moreText}>+{role.permissions.length - 3} more</Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Role Detail Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedRole?.name} Permissions</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.permissionsGrid}>
              {PERMISSIONS.map((perm) => {
                const hasPermission = selectedRole?.permissions.includes(perm.id);
                return (
                  <View key={perm.id} style={styles.permItem}>
                    <View style={[styles.permCheck, hasPermission && styles.permCheckActive]}>
                      {hasPermission && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={[styles.permLabel, hasPermission && styles.permLabelActive]}>
                      {perm.label}
                    </Text>
                  </View>
                );
              })}
            </ScrollView>

            {canManage && (
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.editBtn}>
                  <Text style={styles.editBtnText}>Edit Role</Text>
                </TouchableOpacity>
                {selectedRole?.id !== "user" && (
                  <TouchableOpacity style={styles.deleteBtn}>
                    <Text style={styles.deleteBtnText}>Delete</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

function getRoleColor(roleId: string) {
  switch (roleId) {
    case "admin": return "#E50914";
    case "moderator": return "#FFD700";
    default: return "#00BFFF";
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, borderBottomWidth: 1, borderBottomColor: "#222" },
  title: { color: "#fff", fontSize: 20, fontWeight: "800" },
  addBtn: { backgroundColor: "#E50914", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addBtnText: { color: "#fff", fontWeight: "700" },
  content: { flex: 1, padding: 16 },
  roleCard: { backgroundColor: "#1a1a1a", borderRadius: 12, padding: 16, marginBottom: 12 },
  roleHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  roleBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  roleBadgeText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  permissionCount: { color: "#888", fontSize: 12 },
  permissionsList: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  permissionChip: { backgroundColor: "#333", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  permissionChipText: { color: "#fff", fontSize: 11 },
  moreText: { color: "#888", fontSize: 11, alignSelf: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.8)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#1a1a1a", borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "80%", padding: 20 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  closeText: { color: "#888", fontSize: 20 },
  permissionsGrid: { marginBottom: 20 },
  permItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#333" },
  permCheck: { width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: "#555", marginRight: 12, alignItems: "center", justifyContent: "center" },
  permCheckActive: { backgroundColor: "#4CAF50", borderColor: "#4CAF50" },
  checkmark: { color: "#fff", fontWeight: "700" },
  permLabel: { color: "#888", fontSize: 14 },
  permLabelActive: { color: "#fff" },
  modalActions: { flexDirection: "row", gap: 12 },
  editBtn: { flex: 1, backgroundColor: "#E50914", padding: 14, borderRadius: 8, alignItems: "center" },
  editBtnText: { color: "#fff", fontWeight: "700" },
  deleteBtn: { padding: 14, borderRadius: 8, borderWidth: 1, borderColor: "#E50914" },
  deleteBtnText: { color: "#E50914", fontWeight: "700" },
});