import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const MENU_SECTIONS = [
  {
    title: 'Shop',
    items: [
      { icon: 'storefront-outline', label: 'All Stores',          sub: 'Browse all 7 vendors',       screen: 'Home' },
      { icon: 'flash-outline',      label: 'Promotions',          sub: 'Deals and campus offers',    screen: 'Promotions' },
    ],
  },
  {
    title: 'Services',
    items: [
      { icon: 'cut-outline',        label: "Mulwanda's Salon",    sub: 'Hair & beauty bookings',     screen: 'Booking', params: { vendorId: '2' } },
      { icon: 'print-outline',      label: 'Write General Dealers',sub: 'Printing & stationery',     screen: 'Booking', params: { vendorId: '3' } },
      { icon: 'hardware-chip-outline',label: 'Hamted Investments', sub: 'Tech repairs',               screen: 'Booking', params: { vendorId: '4' } },
      { icon: 'medkit-outline',     label: 'Pharmacy',            sub: 'Health & consultations',     screen: 'Booking', params: { vendorId: '5' } },
    ],
  },
  {
    title: 'Account',
    items: [
      { icon: 'receipt-outline',    label: 'My Orders',           sub: 'Track and view history',     screen: 'OrdersTab' },
      { icon: 'person-outline',     label: 'Profile',             sub: 'Your account details',       screen: 'ProfileTab' },
    ],
  },
];

export default function MenuScreen({ navigation }) {
  const { user } = useAuth();

  const initials = user?.name
    ?.split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U';

  function navigate(item) {
    if (['OrdersTab', 'ProfileTab'].includes(item.screen)) {
      navigation.navigate(item.screen);
    } else {
      navigation.navigate(item.screen, item.params);
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Menu</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* USER CARD */}
        <View style={s.userCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <View>
            <Text style={s.userName}>{user?.name || 'Student User'}</Text>
            <Text style={s.userId}>{user?.student_id || 'Mulungushi University'}</Text>
          </View>
        </View>

        {/* SECTIONS */}
        {MENU_SECTIONS.map(section => (
          <View key={section.title} style={s.section}>
            <Text style={s.sectionTitle}>{section.title}</Text>
            <View style={s.sectionCard}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.label}
                  style={[s.menuItem, i < section.items.length - 1 && s.menuItemBorder]}
                  onPress={() => navigate(item)}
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
          </View>
        ))}

        <Text style={s.version}>Student Center Hub v1.0 · Mulungushi University · Kabwe, Zambia</Text>
        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: COLORS.bg },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  backBtn:        { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  headerTitle:    { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  userCard:       { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, padding: SPACING.md, marginHorizontal: SPACING.md, marginBottom: SPACING.md, backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border },
  avatar:         { width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText:     { fontSize: FONT_SIZE.xl, fontWeight: '700', color: '#0A0A0F' },
  userName:       { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 2 },
  userId:         { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  section:        { marginHorizontal: SPACING.md, marginBottom: SPACING.md },
  sectionTitle:   { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: SPACING.sm },
  sectionCard:    { backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  menuItem:       { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: SPACING.md },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  menuIcon:       { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.primary + '1A', alignItems: 'center', justifyContent: 'center' },
  menuText:       { flex: 1 },
  menuLabel:      { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 1 },
  menuSub:        { fontSize: FONT_SIZE.xs, color: COLORS.textSecondary },
  version:        { textAlign: 'center', color: COLORS.textMuted, fontSize: FONT_SIZE.xs, marginTop: SPACING.sm },
});