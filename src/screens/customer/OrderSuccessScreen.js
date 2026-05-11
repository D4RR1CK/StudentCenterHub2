import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';

export default function OrderSuccessScreen({ route, navigation }) {
  const { orderId, orderRef } = route.params || {};

  // Prevent going back to checkout
  useEffect(() => {
    navigation.addListener('beforeRemove', (e) => {
      e.preventDefault();
    });
  }, [navigation]);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>

        {/* SUCCESS ICON */}
        <View style={s.iconCircle}>
          <Ionicons name="checkmark" size={48} color={COLORS.success} />
        </View>

        <Text style={s.title}>Order Placed!</Text>
        <Text style={s.sub}>
          Your order has been sent to the vendor.{'\n'}
          You will get a notification when it is ready.
        </Text>

        {/* ORDER REFERENCE */}
        <View style={s.refPill}>
          <Text style={s.refLabel}>Order Reference</Text>
          <Text style={s.refValue}>{orderRef || `#SCH-${orderId}`}</Text>
        </View>

        {/* ACTIONS */}
        <TouchableOpacity
          style={s.trackBtn}
          onPress={() => navigation.navigate('OrdersTab')}
        >
          <Ionicons name="receipt-outline" size={18} color="#0A0A0F" style={{ marginRight: 6 }} />
          <Text style={s.trackBtnText}>Track My Order</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={s.homeBtn}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <Text style={s.homeBtnText}>Back to Home</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: COLORS.bg },
  container:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  iconCircle:  { width: 96, height: 96, borderRadius: 48, backgroundColor: COLORS.success + '1A', borderWidth: 2, borderColor: COLORS.success, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.lg },
  title:       { fontSize: FONT_SIZE.xxxl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  sub:         { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.lg },
  refPill:     { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.xl, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, alignItems: 'center', marginBottom: SPACING.xl },
  refLabel:    { fontSize: FONT_SIZE.xs, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 4 },
  refValue:    { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.primary },
  trackBtn:    { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, padding: 15, width: '100%', justifyContent: 'center', marginBottom: SPACING.sm },
  trackBtnText:{ fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
  homeBtn:     { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.lg, padding: 15, width: '100%', alignItems: 'center' },
  homeBtnText: { fontSize: FONT_SIZE.lg, fontWeight: '600', color: COLORS.textSecondary },
});