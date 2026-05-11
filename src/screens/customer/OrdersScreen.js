import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { orderAPI } from '../../services/api';

const STATUS_COLORS = {
  PLACED:      COLORS.info,
  PROCESSING:  COLORS.warning,
  COMPLETED:   COLORS.success,
  CANCELLED:   COLORS.danger,
};

export default function OrdersScreen({ navigation }) {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => { fetchOrders(); }, []);

  async function fetchOrders() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await orderAPI.list();
      setOrders(data);
    } catch (err) {
      setError('Could not load orders. Check your connection.');
    } finally {
      setLoading(false);
    }
  }

  function renderOrder({ item }) {
    const statusColor = STATUS_COLORS[item.order_status] || COLORS.textSecondary;
    return (
      <TouchableOpacity
        style={s.card}
        onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
        activeOpacity={0.8}
      >
        <View style={s.cardTop}>
          <Text style={s.orderRef}>{item.order_ref}</Text>
          <View style={[s.statusBadge, { backgroundColor: statusColor + '22' }]}>
            <Text style={[s.statusText, { color: statusColor }]}>{item.order_status}</Text>
          </View>
        </View>
        <Text style={s.vendorNames}>{item.vendor_names || 'Multiple vendors'}</Text>
        <View style={s.cardBottom}>
          <Text style={s.amount}>K{parseFloat(item.total_amount).toFixed(2)}</Text>
          <Text style={s.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>My Orders</Text>
      </View>

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={fetchOrders}>
            <Text style={s.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : orders.length === 0 ? (
        <View style={s.center}>
          <Text style={s.emptyIcon}>📋</Text>
          <Text style={s.emptyTitle}>No orders yet</Text>
          <Text style={s.emptySub}>Your order history will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id.toString()}
          renderItem={renderOrder}
          contentContainerStyle={{ padding: SPACING.md }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  header:       { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  headerTitle:  { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary },
  center:       { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  card:         { backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md, marginBottom: SPACING.md },
  cardTop:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  orderRef:     { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.textPrimary },
  statusBadge:  { borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 3 },
  statusText:   { fontSize: FONT_SIZE.xs, fontWeight: '600' },
  vendorNames:  { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
  cardBottom:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  amount:       { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.primary },
  date:         { fontSize: FONT_SIZE.sm, color: COLORS.textMuted },
  errorText:    { fontSize: FONT_SIZE.md, color: COLORS.danger, textAlign: 'center', marginBottom: SPACING.md },
  retryBtn:     { backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: SPACING.xl, paddingVertical: 10 },
  retryText:    { fontSize: FONT_SIZE.md, fontWeight: '700', color: '#0A0A0F' },
  emptyIcon:    { fontSize: 48, marginBottom: SPACING.md },
  emptyTitle:   { fontSize: FONT_SIZE.xl, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  emptySub:     { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, textAlign: 'center' },
});