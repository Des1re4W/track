import { Feather } from '@expo/vector-icons'
import { Pressable, StyleSheet, Text, View } from 'react-native'

type Props = {
  notifCount: number
  onOpenNotifications: () => void
}

export default function DashboardHeader({
  notifCount,
  onOpenNotifications,
}: Props) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Sniff</Text>

      <Pressable onPress={onOpenNotifications}>
        <View style={styles.iconWrapper}>
          <Feather name="bell" size={24} color="#fff" />
          {notifCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notifCount > 9 ? '9+' : notifCount}
              </Text>
            </View>
          )}
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#1e293b',
    zIndex: 10,
    elevation: 10, // Android sticky fix
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  iconWrapper: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -8,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#1b0202',
    fontSize: 10,
    fontWeight: '700',
  },
})
