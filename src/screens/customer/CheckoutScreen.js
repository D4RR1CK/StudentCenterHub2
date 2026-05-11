import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { orderAPI, paymentAPI } from '../../services/api';

const PAYMENT_METHODS = [
  { id: 'cod',  label: 'Cash on Delivery',    sub: 'Pay when you collect',           icon: 'cash-outline' },
  { id: 'momo', label: 'Mobile Money',         sub: 'MTN · Airtel · Zamtel',          icon: 'phone-portrait-outline' },
  { id: 'card', label: 'Debit / Credit Card',  sub: 'Visa · Mastercard via Flutterwave', icon: 'card-outline' },
];

export default function CheckoutScreen({ navigation }) {
  const { cartList, totalAmount, clearCart } = useCart();
  const [selectedPay, setSelectedPay] = useState('cod');
  const [loading, setLoading] = useState(false);

  async function handlePlaceOrder() {
    setLoading(true);
    try {
      // Build the order payload for Django
      const payload = {
        items: cartList.map(item => ({
          vendor_id:   item.vendorId,
          product_id:  item.productId,
          quantity:    item.qty,
          unit_price:  item.price,
        })),
        payment_method: selectedPay,
        total_amount:   totalAmount,
      };

      const { data: order } = await orderAPI.create(payload);

      if (selectedPay === 'cod') {
        await paymentAPI.cashOnDelivery(order.id);
        clearCart();
        navigation.replace('OrderSuccess', { orderId: order.id, orderRef: order.order_ref });
      } else {
        // Flutterwave — initiate payment
        const { data: payment } = await paymentAPI.initiate({
          order_id:       order.id,
          payment_method: selectedPay,
          amount:         totalAmount,
        });
        // In production: open payment.payment_link in a WebView
        // For sandbox testing we simulate success
        clearCart();
        navigation.replace('OrderSuccess', { orderId: order.id, orderRef: order.order_ref });
      }
    } catch (err) {
      Alert.alert('Order Failed', err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Checkout</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* DELIVERY LOCATION */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Delivery to</Text>
          <View style={s.locationCard}>
            <Ionicons name="location-outline" size={20} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={s.locationName}>Student Center — Block C</Text>
              <Text style={s.locationSub}>Mulungushi University, Kabwe</Text>
            </View>
          </View>
        </View>

        {/* ORDER SUMMARY */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Order Summary</Text>
          {cartList.map(item => (
            <View key={item.productId} style={s.orderRow}>
              <Text style={s.orderItem}>{item.productName} ×{item.qty}</Text>
              <Text style={s.orderItemPrice}>K{(item.price * item.qty).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* PAYMENT METHOD */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Payment Method</Text>
          {PAYMENT_METHODS.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[s.payOption, selectedPay === method.id && s.payOptionActive]}
              onPress={() => setSelectedPay(method.id)}
            >
              <View style={[s.radio, selectedPay === method.id && s.radioActive]}>
                {selectedPay === method.id && <View style={s.radioDot} />}
              </View>
              <Ionicons
                name={method.icon}
                size={20}
                color={selectedPay === method.id ? COLORS.primary : COLORS.textSecondary}
                style={{ marginRight: SPACING.sm }}
              />
              <View>
                <Text style={s.payLabel}>{method.label}</Text>
                <Text style={s.paySub}>{method.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* TOTAL */}
        <View style={[s.section, { borderBottomWidth: 0 }]}>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Total</Text>
            <Text style={s.totalValue}>K{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[s.placeBtn, loading && { opacity: 0.6 }]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          <Text style={s.placeBtnText}>{loading ? 'Placing order…' : 'Place Order'}</Text>
        </TouchableOpacity>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: COLORS.bg },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  backBtn:         { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  headerTitle:     { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  section:         { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  sectionTitle:    { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: SPACING.md },
  locationCard:    { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, backgroundColor: COLORS.card, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: SPACING.md },
  locationName:    { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary },
  locationSub:     { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  orderRow:        { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  orderItem:       { fontSize: FONT_SIZE.md, color: COLORS.textPrimary },
  orderItemPrice:  { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary },
  payOption:       { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: SPACING.md, marginBottom: SPACING.sm },
  payOptionActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '0A' },
  radio:           { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: COLORS.borderLight, alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm },
  radioActive:     { borderColor: COLORS.primary },
  radioDot:        { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  payLabel:        { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary },
  paySub:          { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  totalRow:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel:      { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  totalValue:      { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.primary },
  placeBtn:        { margin: SPACING.md, backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, padding: 16, alignItems: 'center' },
  placeBtnText:    { fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
});