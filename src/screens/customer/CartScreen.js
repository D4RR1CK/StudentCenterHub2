import React from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { usecart } from '../../context/CartContext';

export default function CartScreen ({ navigation }) {
    const { cartList, totalAmount, totalItems, addItem, removeItem, removeAll, byVendor } = useCart();

    if (totalItems === 0 ) {
        return (
            <SafeAreaView style={s.safe}>
                <View style={s.header}>
                    <Text style={s.headerTitle}>Your Cart</Text>
                </View>
                <View style={s.empty}>
                    <Text style={s.emptyIcon}>🛍️</Text>
                    <Text style={s.emptyTitle}>Your cart is empty</Text>
                    <Text style={s.emptySub}>Browse vendors and add items to get started</Text>
                    <TouchableOpacity style={s.browseBtn} onPress={() => navigation.navigate('HomeTab')}>
                        <Text style={s.browseBtnText}>Browse Vendors</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return ( 
        <SafeAreaView style={s.safe}>
            <View style={s.header}>
                <Text style={s.headerTitle}>Your Cart</Text>
                <Text style={s.headerSub}>{totalItems} item{totalItems !== 1 ? 's' : ''}</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {Object.entries(byVendor).map(([vendorId, group]) => (
                    <View key={vendorId} style={s.vendorGroup}>
                        <View style={s.vendorGroupHeader}>
                            <Text style={s.vendorGroupEmoji}>{group.emoji}</Text>
                            <Text style={s.vendorGroupName}>{group.name}</Text>
                        </View>
                        {group.items.map(item => (
                            <View key={item.productId} style={s.cartItem}>
                                <View style={s.itemInfo}>
                                    <Text style={s.itemName}>{item.productName}</Text>
                                    <Text style={s.itemPrice}>K{(item.price * item.qty).toFixed(2)}</Text>
                                    <TouchableOpacity onPress={() => removeAll(item.vendorId, item.productId)}>
                                        <Text style={s.removeText}>Remove</Text>
                                    </TouchableOpacity>
                                </View>
                                <View style={s.qtyCtrl}>
                                    <TouchableOpacity style={s.qtyBtn} onPress={() => removeItem(item.vendorId, item.productId)}>
                                        <Text style={s.qtyBtnText}>-</Text>
                                    </TouchableOpacity>
                                    <Text style={s.qtyNum}>{item.qty}</Text>
                                    <TouchableOpacity 
                                        style={s.qtyBtn}
                                        onPress={() => addItem(
                                            { id: item.vendorId, name: item.vendorName, emoji: item.vendorEmoji },
                                            { id: item.productId, name: item.productName, price: item.price, isService: item.isService }
                                        )}
                                    >
                                        <Text style={s.qtyBtnText}>+</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </View>
                ))}
                <View style={{ height: 180 }} />
            </ScrollView>

            {/* Summary Footer */}
            <View style={s.summary}>
                <View style={s.summaryRow}>
                    <Text style={s.summaryLabel}>Subtotal</Text>
                    <Text style={s.summaryValue}>K{totalAmount.toFixed(2)}</Text>
                </View>
                <View style={s.summaryRow}>
                    <Text style={s.summaryLabel}>Delivery</Text>
                    <Text style={[s.summaryValue, { color:COLORS.success }]}>Free</Text>
                </View>
                <View style={[s.summaryRow, s.totalRow]}>
                    <Text style={s.totalLabel}>Total</Text>
                    <Text style={s.totalValue}>K{totalAmount.toFixed(2)}</Text>
                </View>
                <TouchableOpacity style={s.checkoutBtnText} onPress={() => navigation.navigate('Checkout')}>
                    <Text style={s.checkoutBtnText}>Proceed to Checkout</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
const s = StyleSheet.create({
    safe:              { flex: 1, backgroundColor: COLORS.bg },
    header:            { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
    headerTitle:       { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary },
    headerSub:         { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
    empty:             { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
    emptyIcon:         { fontSize: 52, marginBottom: SPACING.md },
    emptyTitle:        { fontSize: FONT_SIZE.xl, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SPACING.sm },
    emptySub:          { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.lg },
    browseBtn:         { backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: SPACING.xl, paddingVertical: 12 },
    browseBtnText:     { fontSize: FONT_SIZE.md, fontWeight: '700', color: '#0A0A0F' },
    vendorGroup:       { marginHorizontal: SPACING.md, marginTop: SPACING.md, backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
    vendorGroupHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border, backgroundColor: COLORS.cardAlt },
    vendorGroupEmoji:  { fontSize: 18 },
    vendorGroupName:   { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.textPrimary },
    cartItem:          { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
    itemInfo:          { flex: 1 },
    itemName:          { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 2 },
    itemPrice:         { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.primary, marginBottom: 4 },
    removeText:        { fontSize: FONT_SIZE.xs, color: COLORS.danger },
    qtyCtrl:           { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
    qtyBtn:            { width: 28, height: 28, borderRadius: RADIUS.sm, backgroundColor: COLORS.cardAlt, borderWidth: 1, borderColor: COLORS.borderLight, alignItems: 'center', justifyContent: 'center' },
    qtyBtnText:        { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.textPrimary },
    qtyNum:            { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary, minWidth: 20, textAlign: 'center' },
    summary:           { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: COLORS.border, padding: SPACING.md, paddingBottom: SPACING.lg },
    summaryRow:        { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
    summaryLabel:      { fontSize: FONT_SIZE.md, color: COLORS.textSecondary },
    summaryValue:      { fontSize: FONT_SIZE.md, color: COLORS.textPrimary, fontWeight: '500' },
    totalRow:          { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: SPACING.sm, marginTop: SPACING.xs },
    totalLabel:        { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.textPrimary },
    totalValue:        { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.primary },
    checkoutBtn:       { backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, padding: 15, alignItems: 'center', marginTop: SPACING.md },
    checkoutBtnText:   { fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
});