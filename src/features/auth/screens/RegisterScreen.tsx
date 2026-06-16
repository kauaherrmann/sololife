import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/theme';
import { useAuth } from '../hooks/useAuth';
import type { AuthStackParamList } from './LoginScreen';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister() {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Campos obrigatorios', 'Preencha todos os campos para criar sua conta.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Senha invalida', 'As senhas nao coincidem.');
      return;
    }

    try {
      setIsSubmitting(true);
      await register({ name, email, password });
    } catch {
      Alert.alert('Falha no cadastro', 'Nao foi possivel criar sua conta com os dados informados.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <LinearGradient
      colors={['#202D3B', '#334054', '#202D3B']}
      locations={[0, 0.5, 1]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.page}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps={true}>
          <View style={styles.formBlock}>
            <Text style={styles.label}>Usuario</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.label}>Confirmar senha</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <View style={styles.primaryActions}>
              <Pressable style={[styles.pillButton, styles.backButton]} onPress={() => navigation.goBack()}>
                <Text style={styles.backButtonText}>‹</Text>
              </Pressable>

              <Pressable style={[styles.pillButton, styles.registerButton]} onPress={handleRegister} disabled={isSubmitting}>
                <Text style={styles.registerButtonText}>{isSubmitting ? 'Registrando...' : 'Registrar-se'}</Text>
              </Pressable>
            </View>

            <Text style={styles.orText}>Ou</Text>

            <Pressable style={styles.socialButton}>
              <Text style={styles.socialIcon}>MS</Text>
              <Text style={styles.socialText}>Continuar com Microsoft</Text>
            </Pressable>

            <Pressable style={styles.socialButton}>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialText}>Continuar com G-mail</Text>
            </Pressable>

            <Pressable style={styles.socialButton}>
              <Text style={styles.socialIcon}>A</Text>
              <Text style={styles.socialText}>Continuar com Apple</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 24,
  },
  formBlock: {
    gap: 10,
    width: '100%',
    maxWidth: 330,
    alignSelf: 'center',
  },
  label: {
    color: '#A9B5CD',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 0,
    marginLeft: 6,
  },
  input: {
    width: '100%',
    borderWidth: 1.2,
    borderColor: 'rgba(168, 184, 207, 0.26)',
    borderRadius: 12,
    backgroundColor: 'rgba(22, 38, 63, 0.78)',
    color: '#ECF2FF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 16,
    shadowColor: '#A8C7FF',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  primaryActions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  pillButton: {
    flex: 1,
    borderRadius: 22,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(160, 182, 214, 0.2)',
    backgroundColor: 'rgba(45, 62, 92, 0.94)',
    shadowColor: '#B8D7FF',
    shadowOpacity: 0.16,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  backButton: {
    maxWidth: 88,
  }, 
 registerButton: {
    flex: 1,
      borderColor: 'rgba(160, 182, 214, 0.2)',
    backgroundColor: 'rgba(45, 62, 92, 0.94)',
    shadowColor: '#B8D7FF',
  },
  backButtonText: {
    color: '#E8EEFA',
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 24,
  },
  registerButtonText: {
    color: '#38D39F',
    fontWeight: '700',
    fontSize: 18,
  },
  orText: {
    color: '#E4E9F5',
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },
  socialButton: {
    width: '100%',
    borderRadius: 18,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(168, 184, 207, 0.44)',
    backgroundColor: 'rgba(30, 47, 76, 0.62)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
    shadowColor: '#D6E7FF',
    shadowOpacity: 0.11,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  socialIcon: {
    color: '#9CA9C2',
    fontSize: 14,
    width: 24,
    textAlign: 'center',
    fontWeight: '700',
  },
  socialText: {
    color: '#92A3C2',
    fontSize: 16,
    fontWeight: '700',
  },
});
