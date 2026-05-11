import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { VENDORS, PROMOS } from '../../constants/vendors';

export default function PromotionsScreen({ navigation }) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Promotions</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: SPACING.md }}>
        <Text style={s.sectionSub}>Current deals across the Student Center</Text>

        {PROMOS.map(promo => {
          const vendor = VENDORS.find(v => v.id === promo.vendorId);
          return (
            <TouchableOpacity
              key={promo.id}
              style={[s.promoCard, { borderColor: vendor.color + '44' }]}
              onPress={() => navigation.navigate('Vendor', { vendorId: promo.vendorId })}
              activeOpacity={0.85}
            >
              <View style={[s.promoGlow, { backgroundColor: vendor.color }]} />
              <Text style={[s.promoTag, { backgroundColor: vendor.color + '22', color: vendor.color }]}>
                {promo.tag}
              </Text>
              <Text style={s.promoTitle}>{promo.title}</Text>
              <Text style={s.promoSub}>{promo.subtitle}</Text>
              <View style={s.promoFooter}>
                <Text style={s.promoVendor}>{vendor.emoji} {vendor.name}</Text>
                <Text style={[s.promoShop, { color: vendor.color }]}>Shop now →</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* ALWAYS ON DEALS */}
        <Text style={s.alwaysTitle}>Always On</Text>
        {VENDORS.map(vendor => (
          <TouchableOpacity
            key={vendor.id}
            style={s.vendorRow}
            onPress={() => navigation.navigate('Vendor', { vendorId: vendor.id })}
          >
            <Text style={s.vendorRowEmoji}>{vendor.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.vendorRowName}>{vendor.name}</Text>
              <Text style={s.vendorRowCat}>{vendor.category}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}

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
  sectionSub:     { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginBottom: SPACING.lg },
  promoCard:      { backgroundColor: COLORS.cardAlt, borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.lg, marginBottom: SPACING.md, overflow: 'hidden', position: 'relative' },
  promoGlow:      { position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: 50, opacity: 0.07 },
  promoTag:       { alignSelf: 'flex-start', borderRadius: RADIUS.sm, paddingHorizontal: SPACING.sm, paddingVertical: 3, fontSize: FONT_SIZE.xs, fontWeight: '700', marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5 },
  promoTitle:     { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  promoSub:       { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginBottom: SPACING.md },
  promoFooter:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  promoVendor:    { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  promoShop:      { fontSize: FONT_SIZE.sm, fontWeight: '600' },
  alwaysTitle:    { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.md, marginTop: SPACING.md },
  vendorRow:      { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.card, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md, marginBottom: SPACING.sm },
  vendorRowEmoji: { fontSize: 22 },
  vendorRowName:  { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 2 },
  vendorRowCat:   { fontSize: FONT_SIZE.xs, color: COLORS.textSecondary },
});