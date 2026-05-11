import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { VENDORS, TIME_SLOTS } from '../../constants/vendors';
import { bookingAPI } from '../../services/api';

export default function BookingScreen({ route, navigation }) {
  const { vendorId } = route.params;
  const vendor = VENDORS.find(v => v.id === vendorId);
  const services = vendor.products.filter(p => p.isService);

  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate,    setSelectedDate]    = useState(null);
  const [selectedSlot,    setSelectedSlot]    = useState(null);
  const [loading,         setLoading]         = useState(false);

  // Generate next 5 days
  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const formatDate = (d) =>
    d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  async function handleBook() {
    if (!selectedService || !selectedDate || !selectedSlot) {
      Alert.alert('Incomplete', 'Please select a service, date and time slot.');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        vendor_id:   vendorId,
        service_id:  selectedService.id,
        date:        selectedDate.toISOString().split('T')[0],
        time_slot:   selectedSlot,
      };
      await bookingAPI.create(payload);
      Alert.alert(
        'Booking Confirmed!',
        `${selectedService.name} at ${selectedSlot} on ${formatDate(selectedDate)}`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (err) {
      Alert.alert('Booking Failed', err.response?.data?.detail || 'That slot may not be available.');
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
        <Text style={s.headerTitle}>Book a Slot</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: SPACING.md }}>

        {/* VENDOR PILL */}
        <View style={[s.vendorPill, { borderColor: vendor.color + '44' }]}>
          <Text style={s.vendorEmoji}>{vendor.emoji}</Text>
          <Text style={s.vendorName}>{vendor.name}</Text>
        </View>

        {/* SELECT SERVICE */}
        <Text style={s.sectionTitle}>Select Service</Text>
        {services.map(svc => (
          <TouchableOpacity
            key={svc.id}
            style={[s.svcCard, selectedService?.id === svc.id && s.svcCardActive]}
            onPress={() => setSelectedService(svc)}
          >
            <View style={{ flex: 1 }}>
              <Text style={s.svcName}>{svc.name}</Text>
              {svc.duration && (
                <Text style={s.svcDuration}>⏱ {svc.duration} min</Text>
              )}
            </View>
            <Text style={s.svcPrice}>
              {svc.price === 0 ? 'Free' : `K${svc.price.toFixed(2)}`}
            </Text>
            {selectedService?.id === svc.id && (
              <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} style={{ marginLeft: SPACING.sm }} />
            )}
          </TouchableOpacity>
        ))}

        {/* SELECT DATE */}
        <Text style={s.sectionTitle}>Select Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: SPACING.md }}>
          {dates.map((date, i) => (
            <TouchableOpacity
              key={i}
              style={[s.dateCard, selectedDate?.toDateString() === date.toDateString() && s.dateCardActive]}
              onPress={() => setSelectedDate(date)}
            >
              <Text style={[s.dateDay, selectedDate?.toDateString() === date.toDateString() && { color: '#0A0A0F' }]}>
                {date.toLocaleDateString('en-GB', { weekday: 'short' })}
              </Text>
              <Text style={[s.dateNum, selectedDate?.toDateString() === date.toDateString() && { color: '#0A0A0F' }]}>
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* SELECT TIME SLOT */}
        <Text style={s.sectionTitle}>Select Time</Text>
        <View style={s.slotsGrid}>
          {TIME_SLOTS.map(slot => (
            <TouchableOpacity
              key={slot}
              style={[s.slotChip, selectedSlot === slot && s.slotChipActive]}
              onPress={() => setSelectedSlot(slot)}
            >
              <Text style={[s.slotText, selectedSlot === slot && s.slotTextActive]}>
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOOK BUTTON */}
        <TouchableOpacity
          style={[s.bookBtn, loading && { opacity: 0.6 }]}
          onPress={handleBook}
          disabled={loading}
        >
          <Text style={s.bookBtnText}>{loading ? 'Booking…' : 'Confirm Booking'}</Text>
        </TouchableOpacity>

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
  vendorPill:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, backgroundColor: COLORS.card, borderRadius: RADIUS.full, borderWidth: 1, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, alignSelf: 'flex-start', marginBottom: SPACING.lg },
  vendorEmoji:    { fontSize: 18 },
  vendorName:     { fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.textPrimary },
  sectionTitle:   { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: SPACING.md, marginTop: SPACING.md },
  svcCard:        { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: SPACING.md, marginBottom: SPACING.sm },
  svcCardActive:  { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '0A' },
  svcName:        { fontSize: FONT_SIZE.md, fontWeight: '500', color: COLORS.textPrimary, marginBottom: 2 },
  svcDuration:    { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  svcPrice:       { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.primary },
  dateCard:       { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: SPACING.md, alignItems: 'center', marginRight: SPACING.sm, minWidth: 58 },
  dateCardActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dateDay:        { fontSize: FONT_SIZE.xs, color: COLORS.textSecondary, marginBottom: 4 },
  dateNum:        { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary },
  slotsGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.lg },
  slotChip:       { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingHorizontal: 14, paddingVertical: 9 },
  slotChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  slotText:       { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  slotTextActive: { color: '#0A0A0F', fontWeight: '600' },
  bookBtn:        { backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, padding: 16, alignItems: 'center' },
  bookBtnText:    { fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
});