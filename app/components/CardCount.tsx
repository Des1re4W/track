import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

type Props = {
  total: number
}
export default function CardCount({ total }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.glass}>
        <Text style={styles.count}>{total}</Text>
        <Text style={styles.label}>TOTAL BOOKINGS</Text>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 14,
    paddingHorizontal: 8,
  },

  glass: {
    height: 160,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(56,189,248,0.18)',
    shadowColor: '#38bdf8',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
  },

  count: {
    fontSize: 64,
    fontWeight: '900',
    color: '#e5f6ff',
    letterSpacing: 2,
    textShadowColor: 'rgba(56,189,248,0.65)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 18,
  },

  label: {
    marginTop: 8,
    fontSize: 13,
    letterSpacing: 2,
    color: '#94a3b8',
  },
})
