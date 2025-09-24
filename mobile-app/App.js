import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isEmailValid = useMemo(() => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  }, [email]);

  const isPasswordValid = useMemo(() => password.trim().length >= 6, [password]);
  const isFormValid = isEmailValid && isPasswordValid && !isSubmitting;

  async function handleLogin() {
    setErrorMessage('');
    if (!isFormValid) {
      setErrorMessage('Please enter a valid email and a 6+ character password.');
      return;
    }
    try {
      setIsSubmitting(true);
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Placeholder auth check
      const isAuthenticated = email.trim().toLowerCase() === 'demo@example.com' && password === 'password123';
      if (!isAuthenticated) {
        throw new Error('Invalid email or password');
      }

      // Success – in a real app navigate to your main screen
      setErrorMessage('');
      alert('Logged in!');
    } catch (error) {
      setErrorMessage(error?.message || 'Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.titleText}>Welcome back</Text>
          <Text style={styles.subtitleText}>Log in to continue</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={[styles.textInput, !isEmailValid && email ? styles.inputError : null]}
              placeholder="you@example.com"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              textContentType="emailAddress"
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                style={[styles.textInput, styles.passwordInput, !isPasswordValid && password ? styles.inputError : null]}
                placeholder="••••••••"
                secureTextEntry={!isPasswordVisible}
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="password"
                value={password}
                onChangeText={setPassword}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
              <Pressable
                accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
                onPress={() => setIsPasswordVisible((v) => !v)}
                style={styles.toggleButton}
              >
                <Text style={styles.toggleButtonText}>{isPasswordVisible ? 'Hide' : 'Show'}</Text>
              </Pressable>
            </View>
            <Text style={styles.hintText}>Use demo@example.com / password123</Text>
          </View>

          {Boolean(errorMessage) && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}

          <Pressable
            onPress={handleLogin}
            disabled={!isFormValid}
            style={({ pressed }) => [
              styles.primaryButton,
              !isFormValid ? styles.primaryButtonDisabled : null,
              pressed && isFormValid ? styles.primaryButtonPressed : null,
            ]}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryButtonText}>Log In</Text>
            )}
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don’t have an account?</Text>
            <Pressable onPress={() => alert('Sign up flow')} hitSlop={8}>
              <Text style={styles.linkText}>Sign up</Text>
            </Pressable>
          </View>
        </View>
        <StatusBar style="dark" />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f7fb',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  headerContainer: {
    marginTop: 24,
    marginBottom: 24,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subtitleText: {
    marginTop: 6,
    fontSize: 16,
    color: '#6b7280',
  },
  formContainer: {
    gap: 18,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  textInput: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#111827',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
  },
  toggleButton: {
    marginLeft: 12,
    height: 40,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#eef2ff',
  },
  toggleButtonText: {
    color: '#4f46e5',
    fontWeight: '600',
  },
  primaryButton: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4f46e5',
  },
  primaryButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.998 }],
  },
  primaryButtonDisabled: {
    backgroundColor: '#a5b4fc',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  hintText: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 12,
  },
  errorBox: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
  },
  footerRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: {
    color: '#6b7280',
  },
  linkText: {
    color: '#4f46e5',
    fontWeight: '700',
  },
});
