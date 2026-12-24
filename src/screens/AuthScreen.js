import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';
import { useUserStore } from '../store/useUserStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function AuthScreen() {
  const login = useUserStore((state) => state.login);
  const register = useUserStore((state) => state.register);

  // false = по умолчанию открывается окно Входа
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError('Пожалуйста, заполните все поля');
      return;
    }
    if (password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(email.trim(), password, name.trim());
      } else {
        await login(email.trim(), password);
      }
    } catch (e) {
      const msg = e.message || 'Ошибка входа';
      setError(msg);
      Alert.alert('Ошибка', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.logo}>КиноТрекер</Text>
            <Text style={styles.subtitle}>
              {isRegister ? 'Создайте новый аккаунт' : 'Вход в аккаунт'}
            </Text>

            {isRegister && (
              <AppInput
                label="Имя"
                placeholder="Введите ваше имя"
                value={name}
                onChangeText={setName}
              />
            )}

            <AppInput
              label="Email"
              placeholder="example@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <AppInput
              label="Пароль"
              placeholder="Введите пароль (от 6 символов)"
              isPassword={true}
              value={password}
              onChangeText={setPassword}
              error={error}
            />

            <AppButton
              title={isRegister ? 'Зарегистрироваться' : 'Войти'}
              size="lg"
              loading={loading}
              onPress={handleSubmit}
              style={{ marginTop: 8 }}
            />

            <TouchableOpacity
              onPress={() => {
                setIsRegister(!isRegister);
                setError('');
              }}
              style={styles.switchBtn}
            >
              <Text style={styles.switchText}>
                {isRegister ? 'Уже есть аккаунт? ' : 'Нет аккаунта? '}
                <Text style={styles.switchLink}>
                  {isRegister ? 'Войти' : 'Зарегистрироваться'}
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: colors.SURFACE,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.BORDER,
  },
  logo: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.PRIMARY,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: colors.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: 22,
  },
  switchBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchText: {
    fontSize: 14,
    color: colors.TEXT_SECONDARY,
  },
  switchLink: {
    color: colors.PRIMARY,
    fontWeight: '600',
  },
});
