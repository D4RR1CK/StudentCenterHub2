import React from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { VENDORS } from '../../constants/vendors';
import { useCart } from '../../context/CartContext';

export default function VendorScreen({ route, navigation }){
    const { vendorId } = route.params;
    const vendor = VENDORS.find(v => v.id === vendorId);
    const { addItem, removeItem, getQty, totalItems } = useCart();

    const categories = [...new Set(vendor.products.map(p => p.category))];

    return (
        <SafeAreaView style={s.safe}>

            {/*Top bar */}
            <View style={s.topbar}>
                <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={s.iconBtn} onPress={() => navigation.navigate('CartTab')}>
                    <Ionicons name="bag-outline" size={20} color={COLORS.textPrimary} />
                    {totalItems > 0 && (
                        <View style={s.badge}>
                            <Text style={s.badge}>{totalItems}</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <ScrollView showsVerticalScrollIndicator={false}>

                    {/* Vendor Hero */}
                    <View style={[s.hero, { borderColor: vendor.color + '33', backgroundColor: vendor.color + 'OF' }]}>
                        <Text style={s.heroEmoji}>{vendor.emoji}</Text>
                        <Text style={s.heroName}>{vendor.name}</Text>
                        <Text style={s.heroDesc}>{vendor.description}</Text>
                        {vendor.isBookable && (
                            <TouchableOpacity
                                style={[s.bookBtn, { backgroundColor: vendor.color }]}
                                onPress={() => navigation.navigate('Booking', { vendorId: vendor.id })}
                            >
                                <Text style={s.bookBtnText}>Book a Slot</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Products by Category */}
                    {categories.map(cat => (
                        <View key={cat}>
                            <View style={s.catHeader}>
                                <Text style={s.catTitle}>{cat}</Text>
                            </View>
                            {vendor.products
                                .filter(p => p.category === cat)
                                .map(product => {
                                    const qty = getQty(vendor.id, product.id);
                                    return (
                                        <View key={product.id} style={s.productRow}>
                                            <View style={s.productEmoji}>
                                                <Text style={{ fontSize: 18 }}>{vendor.emoji}</Text>
                                            </View>
                                            <View style={s.productInfo}>
                                                {product.isService && (
                                                    <View style={s.svcBadge}>
                                                        <Text style={s.svcBadgeText}>
                                                            Service {product.duration ? `· ${product.duration} min` : ''}
                                                        </Text>
                                                    </View>
                                                )}
                                                <Text style={s.productName}>{product.name}</Text>
                                                <Text style={s.productPrice}>
                                                    {product.price === 0 ? 'Free' : `K${product.price.toFixed(2)}`}
                                                </Text>
                                            </View>
                                            {qty > 0 ? (
                                                <View style={s.qtyCtrl}>
                                                    <TouchableOpacity style={s.qtyBtn} onPress={() => removeItem(vendor.id, product.id)}>
                                                        <Text style={s.qtyBtnText}>-</Text>
                                                    </TouchableOpacity>
                                                    <Text style={s.qtyNum}>{qty}</Text>
                                                    <TouchableOpacity style={s.qtyBtn} onPress={() => addItem(vendor, product)}>
                                                        <Text style={s.qtyBtnText}>+</Text>
                                                    </TouchableOpacity>
                                                </View>
                                            ): (
                                                <TouchableOpacity
                                                    style={[s.addBtn, { backgorundColor: vendor.color }]}
                                                    onPress={() => addItem(vendor, product)}
                                                >
                                                    <Ionicons name="add" size={18} color="#fff" />
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    );
                                })}
                        </View>
                    ))}
                    <View style={{ height: SPACING.xl }} />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const s = StyleSheet.create({
    safe:          { flex: 1, backgroundColor: COLORS.bg },
    topbar:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
    backBtn:       { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
    iconBtn:       { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', position: 'relative' },
    badge:         { position: 'absolute', top: -4, right: -4, backgroundColor: COLORS.primary, borderRadius: 99, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
    badgeText:     { fontSize: 9, fontWeight: '700', color: '#0A0A0F' },
    hero:          { margin: SPACING.md, borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.lg, position: 'relative' },
    heroEmoji:     { fontSize: 40, marginBottom: SPACING.sm },
    heroName:      { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
    heroDesc:      { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, lineHeight: 20 },
    bookBtn:       { position: 'absolute', top: SPACING.md, right: SPACING.md, borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 7 },
    bookBtnText:   { fontSize: FONT_SIZE.sm, fontWeight: '700', color: '#fff' },
    catHeader:     { paddingHorizontal: SPACING.md, paddingTop: SPACING.md, paddingBottom: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.border },
    catTitle:      { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 },
    productRow:    { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm },
    productEmoji:  { width: 42, height: 42, borderRadius: RADIUS.sm, backgroundColor: COLORS.cardAlt, alignItems: 'center', justifyContent: 'center' },
    productInfo:   { flex: 1 },
    svcBadge:      { backgroundColor: COLORS.teal + '1A', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 3 },
    svcBadgeText:  { fontSize: FONT_SIZE.xs, color: COLORS.teal, fontWeight: '500' },
    productName:   { fontSize: FONT_SIZE.sm, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 2 },
    productPrice:  { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.primary },
    addBtn:        { width: 32, height: 32, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center' },
    qtyCtrl:       { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
    qtyBtn:        { width: 26, height: 26, borderRadius: RADIUS.sm, backgroundColor: COLORS.cardAlt, borderWidth: 1, borderColor: COLORS.borderLight, alignItems: 'center', justifyContent: 'center' },
    qtyBtnText:    { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.textPrimary },
    qtyNum:        { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary, minWidth: 18, textAlign: 'center' },
});