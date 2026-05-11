import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView,
    Platform, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen({ navigation }){
    const { register } = useAuth();
    const [form, setForm] = useState({
        name: '', student_id: '', email: '', phone: '', password: '', confirm: '',
    }); 
    const [showPw, setShowPw] = useState(false);
    const [loading, showLoading] = useState(false);

    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value}));

    async function handleRegister() {
        if (!form.name || !form.email || !form.password) {
            Alert.alert('Missing fields', 'Plkease fill in all required fields.');
            return;
        }
        if (form.password !== form.confrim){
            Alert.alert('Password mismatch', 'Passwords do not match.');
            return;
        }
        if (form.password.length < 6) {
            Alert.alert('Weak password', 'Password must be at least 6 charcaters.');
            return;
        }
        setLoading(true);
        try {
            await register({
                name: form.name.trim(),
                student_id: form.student_id.trim(),
                email: form.email.trim().toLocaleLowerCase(),
                phone: form.phone.trim(),
                password: form.password,
            });
        } catch (err) {
            const msg = err.response?.data;
            Alert.alert('Registration Failed', typeof msg === 'string' ? msg : 'Please check your detials.');
        } finally {
            setLoading(false);
        }
    }

    const Field = ({ label, field, placeholder, keyboardType = 'default', secure = false }) => (
        <>
            <Text style={s.label}>{label}</Text>
            <View style={secure ? s.pwRow : null}>
                <TextInput 
                    style={[s.input, secure && { flex: 1, marginBottom: 0 }]}
                    placeholder={placeholder}
                    placeholderTextColor={COLORS.textMuted}
                    value={form[field]}
                    onChangeText={v => update(field, v)}
                    keyboardType={keyboardType}
                    autoCapitalize={field === 'email' ? 'none' : 'words'}
                    secureTextEntry={secure && !showPw}
                />
                {secure && (
                    <TouchableOpacity onPress={() => setShowPw(v => !v)} style={s.eye}>
                        <Ionicons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.secodary} />
                    </TouchableOpacity>
                )}    
            </View>
        </>
    );

    return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">

          <View style={s.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
              <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
            </TouchableOpacity>
            <View style={s.logoPill}>
              <View style={s.logoDot} />
              <Text style={s.logoText}>SCHub</Text>
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.title}>Create account</Text>
            <Text style={s.sub}>Register with your student details</Text>

            <Field label="Full Name *"   field="name"       placeholder="e.g. Daniel Mwale" />
            <Field label="Student ID"    field="student_id" placeholder="e.g. MU/2024/001" />
            <Field label="Email *"       field="email"      placeholder="student@mu.ac.zm" keyboardType="email-address" />
            <Field label="Phone Number"  field="phone"      placeholder="+260 97X XXX XXX"  keyboardType="phone-pad" />
            <Field label="Password *"    field="password"   placeholder="Min 6 characters"  secure />

            <Text style={s.label}>Confirm Password *</Text>
            <TextInput
              style={s.input}
              placeholder="Re-enter password"
              placeholderTextColor={COLORS.textMuted}
              value={form.confirm}
              onChangeText={v => update('confirm', v)}
              secureTextEntry
            />

            <TouchableOpacity
              style={[s.btn, loading && { opacity: 0.6 }]}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={s.btnText}>{loading ? 'Creating account…' : 'Register'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={s.linkBtn} onPress={() => navigation.navigate('Login')}>
              <Text style={s.linkText}>
                Already have an account?{' '}
                <Text style={{ color: COLORS.primary }}>Sign in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
    safe:     { flex: 1, backgroundColor: COLORS.bg },
    scroll:   { flexGrow: 1, padding: SPACING.md },
    header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.lg },
    back:     { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
    logoPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 7, gap: 6 },
    logoDot:  { width: 7, height: 7, borderRadius: 4, backgroundColor: '#0A0A0F', opacity: 0.5 },
    logoText: { fontSize: FONT_SIZE.md, fontWeight: '700', color: '#0A0A0F' },
    card:     { backgroundColor: COLORS.card, borderRadius: RADIUS.xl, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
    title:    { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
    sub:      { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, marginBottom: SPACING.lg },
    label:    { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
    input:    { backgroundColor: COLORS.cardAlt, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingHorizontal: SPACING.md, paddingVertical: 12, fontSize: FONT_SIZE.md, color: COLORS.textPrimary, marginBottom: SPACING.md },
    pwRow:    { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
    eye:      { padding: 8, marginLeft: 4 },
    btn:      { backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, padding: 15, alignItems: 'center', marginTop: SPACING.sm },
    btnText:  { fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
    linkBtn:  { alignItems: 'center', marginTop: SPACING.md },
    linkText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
});
