import { Feather } from '@expo/vector-icons'
import { useEffect, useState } from 'react'
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  View
} from 'react-native'
import { supabase } from '../supabase'
import { Booking } from './Booking'
import BookingCard from './Bookingcard'
import CardCount from './CardCount'
import Footer from './Footer'
import DashboardHeader from './Header'

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [notifCount, setNotifCount] = useState(0)
  const [canRefresh, setCanRefresh] = useState(true)

  const fetchBookings = async () => {
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .order('booking_date', { ascending: true })

    setBookings(data || [])
  }

  const fetchNotifications = async () => {
    const { count } = await supabase
      .from('bookings')
      .select('*', { count: 'exact', head: true })
      .eq('notification', true)

    setNotifCount(count ?? 0)
  }

  const openNotifications = async () => {
    await supabase
      .from('bookings')
      .update({ notification: false })
      .eq('notification', true)

    setNotifCount(0)
  }

  useEffect(() => {
    fetchBookings()
    fetchNotifications()

    const channel = supabase
      .channel('bookings-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookings' },
        () => {
          fetchBookings()
          fetchNotifications()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return (
    <SafeAreaView style={styles.container}>
      <DashboardHeader
        notifCount={notifCount}
        onOpenNotifications={openNotifications}
      />

      <View style={styles.countWrapper}>
        <CardCount total={bookings.length} />
      </View>

      <View style={styles.filterContainer}>
        <Feather name="filter" size={20} color="#38bdf8" />
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookingCard booking={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}

        onScrollBeginDrag={() => setCanRefresh(false)}
        onScrollEndDrag={() => setCanRefresh(true)}
        onMomentumScrollEnd={() => setCanRefresh(true)}
      />

      <Footer />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 16,
  },

  countWrapper: {
    marginVertical: 12,
  },

  updatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },

  updatedText: {
    fontSize: 12,
    color: '#64748b',
  },

  filterContainer: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    marginRight: 15,
    padding: 10,
    borderRadius: 14,
    backgroundColor: 'rgba(2, 6, 23, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(56,189,248,0.25)',
    shadowColor: '#38bdf8',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },

  listContent: {
    paddingBottom: 100,
  },
})
