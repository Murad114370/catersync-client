export type Booking = {
  _id: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: number;
  note: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  packageSnapshot: {
    name: string;
    pricePerPerson: number;
    menuItems: { name: string; description: string; category: string }[];
  };
};