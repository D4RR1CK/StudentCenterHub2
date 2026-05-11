import React, { useState } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { VENDORS, PROMOS } from '../../constants/vendors';
import { useCart } from '../../context/CartContext';

const FILTERS = ['ALL', 'Fast Food', 'Minimart', 'Services', 'Pharmaceutical', 'Butchery'];

export default function HomeScreen({ navigation }) {
    const { totalItems, addItem } = useCart();
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredVendors = activeFilter === 'All'
    ? VENDORS
    : activeFilter === 'Services'
    ? VENDORS.filter(v => v.isBookable)
    : VENDORS.filter(v => v.category === activeFilter);

    const popular = [
        { vendorId: '7', product: VENDORS[6].products[0]},
        { vendorId: '6', product: VENDORS[5].products[1]},
        { vendorId: '1', product: VENDORS[0].products[5]},
        { vendorId: '5', product: VENDORS[4].products[3]},
        { vendorId: '3', product: VENDORS[2].products[0]},
    ];

    return (
        <SafeAreaView style={s.safe}>

            {/* Top Bar */}
            <View style={s.topbar}>
                <View style={s.logopill}>
                    <View style={s.logoDot} />
                    <Text style={s.logoText}>SCHub</Text>
                </View>
                <View style={s.topRight}>
                    <TouchableOpacity style={s.iconBtn} onPress={() => navigation.navigate('Menu')}>
                        <Ionicons name="menu" size={20} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={s.iconBtn} onPress={() => navigation.navigate('CartTab')}>
                        <Ionicons name="bag-outline" size={20} color={COLORS.textPrimary} />
                        {totalItems > 0 && (
                            <View style={s.badge}>
                                <Text style={s.badge}>{totalItems}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>

                {/*Promo Banner*/}
                <ScrollView horizontal pagingEnabled showsHorintalScrollIndicator={false} style={s.promoScroll}>
                    {PROMOS.map(promo => (
                        <TouchableOpacity
                            key={promo.id}
                            style={s.promoBanner}
                            onPress={() => navigation.navigate('Vendor', { vendorId: promo.vendorId })}
                            activeOpacity={0.85}
                        >
                            <View style={s.promoShape1} />
                            <View style={s.promoShape2} />
                            <Text style={s.promoTag}>{promo.tag}</Text>
                            <Text style={s.promoTitle}>{promo.title}</Text>
                            <Text style={s.promoSub}>{promo.subtitle}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/*Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorintalScrollIndicator={false}
                    style={s.chipScroll}
                    contentContainerStyle={{ paddingHorizontal: SPACING.md }}
                >
                    {FILTERS.map(f => (
                        <TouchableOpacity
                            key={f}
                            style={[s.chip, activeFilter === f && s.chipActive]}
                            onPress={() => setActiveFilter(f)}
                        >
                            <Text style={[s.chipText, activeFilter === f && s.chipTextActive]}>{f}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/*Vendor Grid*/}
                <View style={s.section}>
                    <View style={s.sectionHeader}>
                        <Text style={s.sectionTitle}>
                            {activeFilter === 'All' ? 'All Vendors' : activeFilter}
                        </Text>
                        <Text style={s.sectionCount}>{filteredVendors.length} open</Text>
                    </View>
                    <View style={s.grid}>
                        {filteredVendors.map(vendor => (
                            <TouchableOpacity 
                                key={vendor.id}
                                style={[s.vendorCard, { borderColor: vendor.color + '33' }]}
                                onPress={() => navigation.navigate('Vendor', { vendorId: vendor.id })}
                                activeOpacity={0.8}
                            >
                                <View style={[s.vendorGlow, { backgroundColor: vendor.color }]} />
                                <Text style={s.vendorEmoji}>{vendor.emoji}</Text>
                                <Text style={s.vendorName}>{vendor.name}</Text>
                                <Text style={s.vendorCat}>{vendor.category}</Text>
                                {vendor.isBookable && (
                                    <View style={[s.bookBadge, { backgroundColor: vendor.color + '22 '}]}>
                                        <Text style={[s.bookBadgeText, { color: vendor.color }]}>Book</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Popular Items */}
                <View style={s.section}>
                    <View style={s.sectionHeader}>
                        <Text style={s.sectionTitle}>Popular right now</Text>
                    </View>
                </View>
                <ScrollView
                    horizontal
                    showsHorintalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: SPACING.md, paddingBottom: SPACING.SM }}
                >
                    {popular.map(({ vendorId, product}) => {
                        const vendor = VENDORS.find(v => v.id === vendorId );
                        return (
                            <View key={product.id} style={s.featCard}>
                                <Text style={s.featEmoji}>{vendor.emoji}</Text>
                                <Text style={s.featName}>{product.name}</Text>
                                <Text style={s.featVendor}>{vendor.name}</Text>
                                <Text style={s.featPrice}>K{product.price.toFixed(2)}</Text>
                                <TouchableOpacity
                                    style={s.featBtn}
                                    onPress={() => addItem(vendor, product)}
                                >
                                    <Text style={s.featBtnText}>+ Add</Text>
                                </TouchableOpacity>
                            </View>
                        );
                    })}
                </ScrollView>

                <View style={{ height: SPACING.xl }} />
            </ScrollView>
        </SafeAreaView>
    )
}

const s = StyleSheet.create({
    safe:          { flex: 1, backgroundColor: COLORS.bg },
    topbar:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
    logoPill:      { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 7, gap: 6 },
    logoDot:       { width: 7, height: 7, borderRadius: 4, backgroundColor: '#0A0A0F', opacity: 0.5 },
    logoText:      { fontSize: FONT_SIZE.md, fontWeight: '700', color: '#0A0A0F' },
    topRight:      { flexDirection: 'row', gap: SPACING.sm },
    iconBtn:       { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', position: 'relative' },
    badge:         { position: 'absolute', top: -4, right: -4, backgroundColor: COLORS.primary, borderRadius: 99, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
    badgeText:     { fontSize: 9, fontWeight: '700', color: '#0A0A0F' },
    promoScroll:   { marginTop: SPACING.sm },
    promoBanner:   { width: 340, marginHorizontal: SPACING.md, backgroundColor: COLORS.cardAlt, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.borderLight, padding: SPACING.md, overflow: 'hidden', position: 'relative' },
    promoShape1:   { position: 'absolute', top: -14, right: -14, width: 90, height: 90, borderRadius: 45, backgroundColor: COLORS.primary, opacity: 0.07 },
    promoShape2:   { position: 'absolute', bottom: -20, right: 24, width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, opacity: 0.04 },
    promoTag:      { backgroundColor: COLORS.primary, borderRadius: RADIUS.sm, paddingHorizontal: SPACING.sm, paddingVertical: 3, fontSize: FONT_SIZE.xs, fontWeight: '700', color: '#0A0A0F', alignSelf: 'flex-start', marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5 },
    promoTitle:    { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
    promoSub:      { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
    chipsScroll:   { marginTop: SPACING.md },
    chip:          { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 7, marginRight: SPACING.sm },
    chipActive:    { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    chipText:      { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
    chipTextActive:{ color: '#0A0A0F', fontWeight: '600' },
    section:       { paddingHorizontal: SPACING.md, marginTop: SPACING.lg },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
    sectionTitle:  { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary },
    sectionCount:  { fontSize: FONT_SIZE.sm, color: COLORS.primary },
    grid:          { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
    vendorCard:    { width: '47.5%', backgroundColor: COLORS.card, borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md, position: 'relative', overflow: 'hidden' },
    vendorGlow:    { position: 'absolute', top: -14, right: -14, width: 50, height: 50, borderRadius: 25, opacity: 0.08 },
    vendorEmoji:   { fontSize: 28, marginBottom: SPACING.sm },
    vendorName:    { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 2 },
    vendorCat:     { fontSize: FONT_SIZE.xs, color: COLORS.textSecondary },
    bookBadge:     { position: 'absolute', top: SPACING.sm, right: SPACING.sm, borderRadius: RADIUS.sm, paddingHorizontal: 7, paddingVertical: 2 },
    bookBadgeText: { fontSize: FONT_SIZE.xs, fontWeight: '600' },
    featCard:      { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.lg, padding: SPACING.md, marginRight: SPACING.sm, width: 140 },
    featEmoji:     { fontSize: 30, textAlign: 'center', marginBottom: SPACING.sm },
    featName:      { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 2 },
    featVendor:    { fontSize: FONT_SIZE.xs, color: COLORS.textMuted, marginBottom: 4 },
    featPrice:     { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.primary, marginBottom: SPACING.sm },
    featBtn:       { backgroundColor: COLORS.primary, borderRadius: RADIUS.sm, padding: 7, alignItems: 'center' },
    featBtnText:   { fontSize: FONT_SIZE.sm, fontWeight: '700', color: '#0A0A0F' },
})