import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView,
    Platform, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        if (!email || !password) {
            Alert.alert('Missing Fields', 'Please enter your email and password.');
            return;
        }
        setLoading(true);
        try {
            await login(email.trim().toLowerCase(), password);
            //Navigation happens automatically 
        } catch (err) {
            Alert.alert('Login Failed', err.response?.data?.detial || 'Invalid credentials. Try again.');
        } finally {
            setLoading(false);
        }
    }

    return ( 
        <SafeAreaView style={s.safe}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={s.scroll}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* LOGO */}
                    <View style={s.logoWrap}>
                        <View style={s.logoPill}>
                            <View style={s.logoDot} />
                            <Text style={s.logoText}>SCHub</Text>
                        </View>
                        <Text style={s.uni}>Mulungushi University</Text>
                        <Text style={s.appName}>Student Center Hub</Text>
                    </View>

                    {/*Form Card*/}
                    <View style={s.card}>
                        <Text style={s.title}>Welcome back</Text>
                        <Text style={s.sub}>Sign in to your account</Text>

                        <Text style={s.label}>Email</Text>
                        <TextInput
                            style={s.input}
                            placeholder="student@mu.ac.zm"
                            placeholderTextColor={COLORS.textMuted}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCaputalize="none"
                        />

                        <Text style={s.label}>Password</Text>
                        <View style={s.pwRow}>
                            <TextInput
                                style={[s.input, { flex: 1, marginBottom: 0 }]}
                                placeholder="Enter Password"
                                placeholderTextColor={COLORS.textMuted}
                                value={passwword}
                                onChangeText={setPassword}
                                secureTextEntry={!showPw}
                            />
                            <TouchableOpacity onPress={() => setShowPw(v => !v)} style={s.eye}>
                                <Ionicons
                                    name={showPw ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color={COLORS.textSecondary}
                                />    
                            </TouchableOpacity>    
                        </View>

                        <TouchableOpacity
                            style={[s.btn, loading && { opacity: 0.6 }]}
                            onPress={handleLogin}
                            disabled={loading}
                        >
                            <Text style={s.btnText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
                        </TouchableOpacity>  

                        <TouchableOpacity
                            style={s.linkBtn}
                            onPress={() => navigation.navigate('Register')}
                        >
                            <Text style={s.linkText}>
                                No account?{' '}
                                <Text style={{ color: COLORS.primary }}>Register Here</Text>
                            </Text>
                        </TouchableOpacity>      
                    </View>

                    <Text style={s.footer}>Student Center Hub v1.0 · Kabwe, Zambia</Text>
                </ScrollView>    
            </KeyboardAvoidingView>    
        </SafeAreaView>
    )
}

const s = StyleSheet.create({
    safe:     { flex: 1, backgroundColor: COLORS.bg },
    scroll:   { flexGrow: 1, padding: SPACING.md, justifyContent: 'center' },
    logoWrap: { alignItems: 'center', marginBottom: SPACING.xl },
    logoPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: 16, paddingVertical: 8, gap: 6, marginBottom: 12 },
    logoDot:  { width: 8, height: 8, borderRadius: 4, backgroundColor: '#0A0A0F', opacity: 0.5 },
    logoText: { fontSize: FONT_SIZE.lg, fontWeight: '700', color: '#0A0A0F' },
    uni:      { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.textPrimary },
    appName:  { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, marginTop: 2 },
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
    footer:   { textAlign: 'center', color: COLORS.textMuted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xl },
});