import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const MENU_ITEMS = [
  { icon: 'person-outline',       label: 'Personal Info',       sub: 'Name, student ID, contact' },
  { icon: 'receipt-outline',      label: 'Order History',        sub: 'All past orders' },
  { icon: 'calendar-outline',     label: 'My Bookings',          sub: 'Salon, printing, tech' },
  { icon: 'notifications-outline',label: 'Notifications',        sub: 'Push notification settings' },
  { icon: 'lock-closed-outline',  label: 'Change Password',      sub: 'Update your password' },
  { icon: 'help-circle-outline',  label: 'Help & Support',       sub: 'FAQs and contact' },
  { icon: 'information-circle-outline', label: 'About SCHub',    sub: 'v1.0 · Mulungushi University' },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  async function handleLogout() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  }

  const initials = user?.name
    ?.split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U';

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* AVATAR + NAME */}
        <View style={s.profileCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <Text style={s.name}>{user?.name || 'Student User'}</Text>
          <Text style={s.studentId}>{user?.student_id || 'MU/2024/---'}</Text>
          <Text style={s.email}>{user?.email || ''}</Text>
        </View>

        {/* MENU ITEMS */}
        <View style={s.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[s.menuItem, i < MENU_ITEMS.length - 1 && s.menuItemBorder]}
              activeOpacity={0.7}
            >
              <View style={s.menuIcon}>
                <Ionicons name={item.icon} size={18} color={COLORS.primary} />
              </View>
              <View style={s.menuText}>
                <Text style={s.menuLabel}>{item.label}</Text>
                <Text style={s.menuSub}>{item.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
          <Text style={s.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={s.footer}>Student Center Hub v1.0 · Kabwe, Zambia</Text>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: COLORS.bg },
  header:         { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  headerTitle:    { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary },
  profileCard:    { alignItems: 'center', paddingVertical: SPACING.xl, paddingHorizontal: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  avatar:         { width: 72, height: 72, borderRadius: 36, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md },
  avatarText:     { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: '#0A0A0F' },
  name:           { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  studentId:      { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginBottom: 2 },
  email:          { fontSize: FONT_SIZE.sm, color: COLORS.textMuted },
  menuCard:       { margin: SPACING.md, backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  menuItem:       { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: SPACING.md },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  menuIcon:       { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.primary + '1A', alignItems: 'center', justifyContent: 'center' },
  menuText:       { flex: 1 },
  menuLabel:      { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 1 },
  menuSub:        { fontSize: FONT_SIZE.xs, color: COLORS.textSecondary },
  logoutBtn:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, marginHorizontal: SPACING.md, borderWidth: 1, borderColor: COLORS.danger + '44', borderRadius: RADIUS.lg, padding: 14, backgroundColor: COLORS.danger + '0A' },
  logoutText:     { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.danger },
  footer:         { textAlign: 'center', color: COLORS.textMuted, fontSize: FONT_SIZE.xs, marginTop: SPACING.lg },
});