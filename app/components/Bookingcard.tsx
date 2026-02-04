import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from '../supabase'; // make sure you import your supabase client
import { Booking } from './Booking';

const vehicleIconMap: Record<string, string> = {
  Motorcycle: 'motorbike',
  Sedan: 'car-sports',
  Hatchback: 'car-hatchback',
  SUV: 'car-estate',
  'Pickup / Truck': 'car-pickup',
  Van: 'van-passenger',
  Bus: 'bus',
}

export default function BookingCard({ booking }: { booking: Booking }) {
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState(booking.status || 'pending')

  const vehicleIcon = vehicleIconMap[booking.vehicle] || 'car'

  const handlePaid = async () => {
    const numericAmount = parseFloat(amount)
    if (!numericAmount || numericAmount <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid amount.')
      return
    }

    const { error } = await supabase
      .from('bookings')
      .update({ status: 'paid', amount: numericAmount })
      .eq('id', booking.id)

    if (error) {
      console.error(error)
      Alert.alert('Error', 'Failed to update payment.')
    } else {
      Alert.alert('Success', 'Payment recorded!')
      setStatus('paid')
    }
  }

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{booking.name}</Text>
        <Text style={styles.date}>{booking.booking_date}</Text>
      </View>

      <View style={styles.row}>
        <MaterialCommunityIcons name="phone" size={16} color="#94a3b8" />
        <Text style={styles.meta}>{booking.mobile}</Text>
      </View>

      <View style={styles.chips}>
        <View style={styles.chip}>
          <MaterialCommunityIcons name="tools" size={16} color="#38bdf8" />
          <Text style={styles.chipText}>{booking.service}</Text>
        </View>

        <View style={styles.chip}>
          <MaterialCommunityIcons name={vehicleIcon as any} size={18} color="#a7f3d0" />
          <Text style={styles.chipTextAlt}>{booking.vehicle}</Text>
        </View>
      </View>

      {status !== 'paid' ? (
        <View style={styles.paymentRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <TouchableOpacity style={styles.payButton} onPress={handlePaid}>
            <Text style={styles.payButtonText}>Paid</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.paidText}>Status: Paid (₱{booking.amount})</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  name: { fontSize: 16, fontWeight: '700', color: '#f8fafc' },
  date: { fontSize: 12, color: '#94a3b8' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  meta: { fontSize: 14, color: '#cbd5f5' },
  chips: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  chipText: { fontSize: 13, fontWeight: '600', color: '#e0f2fe' },
  chipTextAlt: { fontSize: 13, fontWeight: '600', color: '#dcfce7' },

  paymentRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 8 },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    color: '#f8fafc',
  },
  payButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  payButtonText: { color: '#fff', fontWeight: '700' },
  paidText: { marginTop: 10, color: '#22c55e', fontWeight: '700' },
})
