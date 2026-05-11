import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { orderAPI } from '../../services/api';

const STATUS_STEPS  = ['PLACED', 'PROCESSING', 'COMPLETED'];
const STATUS_COLORS = { PLACED: COLORS.info, PROCESSING: COLORS.warning, COMPLETED: COLORS.success, CANCELLED: COLORS.danger };

export default function OrderDetailScreen({ route, navigation }) {
  const { orderId } = route.params;
  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrder(); }, []);

  async function fetchOrder() {
    try {
      const { data } = await orderAPI.detail(orderId);
      setOrder(data);
    } catch (_) {
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.center}><ActivityIndicator color={COLORS.primary} size="large" /></View>
      </SafeAreaView>
    );
  }

  if (!order) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.center}><Text style={{ color: COLORS.textSecondary }}>Order not found.</Text></View>
      </SafeAreaView>
    );
  }

  const statusColor   = STATUS_COLORS[order.order_status] || COLORS.textSecondary;
  const currentStep   = STATUS_STEPS.indexOf(order.order_status);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Order Detail</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* REF + STATUS */}
        <View style={s.section}>
          <View style={s.refRow}>
            <Text style={s.ref}>{order.order_ref}</Text>
            <View style={[s.statusBadge, { backgroundColor: statusColor + '22' }]}>
              <Text style={[s.statusText, { color: statusColor }]}>{order.order_status}</Text>
            </View>
          </View>
          <Text style={s.date}>{new Date(order.created_at).toLocaleString()}</Text>
        </View>

        {/* PROGRESS TRACKER */}
        {order.order_status !== 'CANCELLED' && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Order Progress</Text>
            <View style={s.tracker}>
              {STATUS_STEPS.map((step, i) => (
                <React.Fragment key={step}>
                  <View style={s.trackerStep}>
                    <View style={[
                      s.trackerDot,
                      i <= currentStep && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }
                    ]}>
                      {i < currentStep && <Ionicons name="checkmark" size={10} color="#0A0A0F" />}
                    </View>
                    <Text style={[s.trackerLabel, i <= currentStep && { color: COLORS.primary }]}>{step}</Text>
                  </View>
                  {i < STATUS_STEPS.length - 1 && (
                    <View style={[s.trackerLine, i < currentStep && { backgroundColor: COLORS.primary }]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        )}

        {/* ITEMS */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Items</Text>
          {order.items?.map((item, i) => (
            <View key={i} style={s.itemRow}>
              <Text style={s.itemName}>{item.product_name} ×{item.quantity}</Text>
              <Text style={s.itemPrice}>K{(item.unit_price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* PAYMENT INFO */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Payment</Text>
          <View style={s.infoRow}>
            <Text style={s.infoLabel}>Method</Text>
            <Text style={s.infoValue}>{order.payment_method?.toUpperCase()}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.infoLabel}>Status</Text>
            <Text style={[s.infoValue, {
              color: order.payment_status === 'SUCCESS' ? COLORS.success : COLORS.warning
            }]}>{order.payment_status}</Text>
          </View>
          <View style={[s.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={[s.infoLabel, { fontWeight: '700', color: COLORS.textPrimary }]}>Total</Text>
            <Text style={[s.infoValue, { color: COLORS.primary, fontWeight: '700', fontSize: FONT_SIZE.lg }]}>
              K{parseFloat(order.total_amount).toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  center:       { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  backBtn:      { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  headerTitle:  { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  section:      { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  sectionTitle: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: SPACING.md },
  refRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  ref:          { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  statusBadge:  { borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 4 },
  statusText:   { fontSize: FONT_SIZE.sm, fontWeight: '600' },
  date:         { fontSize: FONT_SIZE.sm, color: COLORS.textMuted },
  tracker:      { flexDirection: 'row', alignItems: 'center' },
  trackerStep:  { alignItems: 'center', gap: 4 },
  trackerDot:   { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: COLORS.border, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  trackerLabel: { fontSize: FONT_SIZE.xs, color: COLORS.textMuted, textAlign: 'center', width: 70 },
  trackerLine:  { flex: 1, height: 2, backgroundColor: COLORS.border, marginBottom: 16 },
  itemRow:      { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  itemName:     { fontSize: FONT_SIZE.md, color: COLORS.textPrimary },
  itemPrice:    { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary },
  infoRow:      { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  infoLabel:    { fontSize: FONT_SIZE.md, color: COLORS.textSecondary },
  infoValue:    { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary },
});