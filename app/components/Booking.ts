
export type Booking = {
  id: string;
  name: string;
  mobile: string;
  service: string;
  vehicle: string;
  booking_date: string;
  created_at: string;
    status?: 'pending' | 'paid'
  amount?: number
};
