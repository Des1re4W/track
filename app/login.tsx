import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from './Auth';

export default function Login() {
  const { login, loading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    const err = await login(username, password);
    if (err) setError(err);
  };

  return (
    <LinearGradient
      colors={['#000000', '#020617', '#000000']}
      style={styles.container}
    >
      <Text style={styles.logo}>SNIFF</Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#64748b"
          style={styles.input}
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#64748b"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#0ea5e9', '#2563eb']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.btn, loading && { opacity: 0.7 }]}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>LOG IN</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },

  logo: {
    color: '#e5e7eb',
    fontSize: 46,
    fontWeight: '900',
    letterSpacing: 6,
    textAlign: 'center',
    marginBottom: 36,
    fontFamily: 'JerseyM54',
    textShadowColor: 'rgba(14,165,233,0.35)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },

  card: {
    backgroundColor: 'rgba(2, 6, 23, 0.75)',
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    shadowColor: '#0ea5e9',
    shadowOpacity: 0.15,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 10 },
  },

  input: {
    backgroundColor: 'rgba(0,0,0,0.9)',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 18,
    color: '#f8fafc',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(14,165,233,0.15)',
  },

  btn: {
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 6,
    shadowColor: '#38bdf8',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
  },

  btnText: {
    color: '#f8fafc',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 2,
  },

  error: {
    color: '#fb7185',
    textAlign: 'center',
    marginBottom: 12,
  },
});
