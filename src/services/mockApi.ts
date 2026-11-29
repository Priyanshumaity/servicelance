import { DEFAULT_SAVED_ADDRESSES } from '../data/demoData';
import {
  BookingRecord,
  BookingStatus,
  CartItem,
  ConstructionQuoteRequest,
  CustomCleaningRequest,
  CustomerProfile,
  LocationSelection,
  SavedAddress,
} from '../types';

/**
 * Backend-ready mock persistence layer (localStorage).
 * Replace these functions with real REST/GraphQL API calls when connecting a production backend.
 */

const KEYS = {
  CART: 'servicelane_demo_cart_v1',
  LOCATION: 'servicelane_demo_location_v1',
  ADDRESSES: 'servicelane_demo_addresses_v1',
  BOOKINGS: 'servicelane_demo_bookings_v1',
  CUSTOM_CLEANING: 'servicelane_demo_custom_cleaning_v1',
  CONSTRUCTION: 'servicelane_demo_construction_v1',
  SAVED_SERVICES: 'servicelane_demo_saved_services_v1',
  USER: 'servicelane_demo_user_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in demo environment
  }
}

export const DEFAULT_LOCATION: LocationSelection = {
  city: 'Bengaluru',
  locality: 'Indiranagar',
  pinCode: '560038',
  addressLine: 'Flat 402, Palm Grove Residency, 12th Main Road',
  label: 'Home — Indiranagar',
};

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: 'demo-bk-seed-1',
    referenceNumber: 'SL-BK-2611-4021',
    createdAt: '2026-11-22T09:30:00.000Z',
    status: 'Confirmed',
    customerName: 'Demo Customer',
    mobile: '9876543210',
    email: 'customer.demo@servicelane.example',
    address: 'Flat 402, Palm Grove Residency, 12th Main Road, Indiranagar',
    pinCode: '560038',
    city: 'Bengaluru',
    bookingNotes: 'Sample demo booking for dashboard preview',
    paymentMethod: 'cash_after_service',
    items: [
      {
        cartItemId: 'seed-item-1',
        serviceId: 'appliance-repair-air-conditioner-1',
        serviceSlug: 'appliance-repair-air-conditioner-foam-jet-ac-servicing',
        serviceName: 'Foam-jet AC servicing',
        categorySlug: 'appliance-repair',
        subcategoryName: 'Air Conditioner Services',
        bookingModel: 'fixed',
        quantity: 1,
        demoPrice: 599,
        priceLabel: 'Demo estimate ₹599',
        preferredDate: '2026-12-04',
        preferredSlot: '10:00 AM – 12:00 PM',
        location: DEFAULT_LOCATION,
        packageVariant: '1 Split AC Unit',
      },
    ],
    demoSubtotal: 599,
    hasUnpricedItems: false,
  },
];

const SEED_CUSTOM_CLEANING: CustomCleaningRequest[] = [
  {
    id: 'demo-cc-seed-1',
    referenceNumber: 'SL-CC-2611-1842',
    createdAt: '2026-11-20T14:15:00.000Z',
    status: 'Pending Review',
    data: {
      fullName: 'Demo Customer',
      mobile: '9876543210',
      email: 'customer.demo@servicelane.example',
      city: 'Bengaluru',
      locality: 'Whitefield',
      pinCode: '560066',
      propertyAddress: 'Villa 14, Greenwood Enclave, Varthur Road',
      propertyType: 'Villa',
      approxAreaSqFt: '3200',
      floors: '2',
      bedrooms: '4',
      bathrooms: '4',
      balconies: '2',
      furnishingStatus: 'Furnished',
      occupancyStatus: 'Occupied',
      cleaningRequirements: ['Complete deep cleaning', 'Glass and window cleaning', 'Sofa cleaning'],
      customDescription: 'Sample demo request — entire ground and first floor before family event.',
      preferredDate: '2026-12-08',
      preferredTime: '08:00 AM – 10:00 AM',
      urgency: 'Within 7 days',
      photoCount: 0,
      mediaNames: [],
      previewThumbnails: [],
    },
  },
];

const SEED_CONSTRUCTION: ConstructionQuoteRequest[] = [
  {
    id: 'demo-cr-seed-1',
    referenceNumber: 'SL-CR-2611-7704',
    createdAt: '2026-11-18T11:00:00.000Z',
    status: 'Quote Ready',
    data: {
      fullName: 'Demo Customer',
      mobile: '9876543210',
      email: 'customer.demo@servicelane.example',
      projectLocation: 'Jayanagar 4th Block, Bengaluru',
      propertyType: 'Independent house',
      projectType: 'Kitchen Renovation',
      approxAreaSqFt: '240',
      currentCondition: 'Occupied — needs phased remodel',
      workDescription: 'Sample demo request — replace granite counter, redo concealed plumbing lines, and retile backsplash.',
      budgetRange: '₹5 Lakhs – ₹15 Lakhs',
      expectedStartDate: '2026-12-15',
      expectedTimeline: '4–6 Weeks',
      designDocNames: ['sample-kitchen-layout.pdf'],
      photoCount: 0,
      photoNames: [],
      previewThumbnails: [],
    },
  },
];

export const mockApi = {
  getCart: (): CartItem[] => readStorage<CartItem[]>(KEYS.CART, []),
  saveCart: (items: CartItem[]): void => writeStorage(KEYS.CART, items),

  getLocation: (): LocationSelection => readStorage<LocationSelection>(KEYS.LOCATION, DEFAULT_LOCATION),
  saveLocation: (loc: LocationSelection): void => writeStorage(KEYS.LOCATION, loc),

  getAddresses: (): SavedAddress[] => readStorage<SavedAddress[]>(KEYS.ADDRESSES, DEFAULT_SAVED_ADDRESSES),
  saveAddresses: (addresses: SavedAddress[]): void => writeStorage(KEYS.ADDRESSES, addresses),

  getBookings: (): BookingRecord[] => readStorage<BookingRecord[]>(KEYS.BOOKINGS, SEED_BOOKINGS),
  createBooking: (booking: BookingRecord): BookingRecord[] => {
    // API integration hook: POST /api/bookings
    const next = [booking, ...mockApi.getBookings()];
    writeStorage(KEYS.BOOKINGS, next);
    return next;
  },
  updateBookingStatus: (bookingId: string, status: BookingStatus): BookingRecord[] => {
    // API integration hook: PATCH /api/bookings/:id
    const next = mockApi.getBookings().map((b) => (b.id === bookingId ? { ...b, status } : b));
    writeStorage(KEYS.BOOKINGS, next);
    return next;
  },

  getCustomCleaningRequests: (): CustomCleaningRequest[] =>
    readStorage<CustomCleaningRequest[]>(KEYS.CUSTOM_CLEANING, SEED_CUSTOM_CLEANING),
  createCustomCleaningRequest: (req: CustomCleaningRequest): CustomCleaningRequest[] => {
    // API integration hook: POST /api/quotes/custom-cleaning
    const next = [req, ...mockApi.getCustomCleaningRequests()];
    writeStorage(KEYS.CUSTOM_CLEANING, next);
    return next;
  },

  getConstructionRequests: (): ConstructionQuoteRequest[] =>
    readStorage<ConstructionQuoteRequest[]>(KEYS.CONSTRUCTION, SEED_CONSTRUCTION),
  createConstructionRequest: (req: ConstructionQuoteRequest): ConstructionQuoteRequest[] => {
    // API integration hook: POST /api/quotes/construction
    const next = [req, ...mockApi.getConstructionRequests()];
    writeStorage(KEYS.CONSTRUCTION, next);
    return next;
  },

  getSavedServiceIds: (): string[] =>
    readStorage<string[]>(KEYS.SAVED_SERVICES, [
      'cleaning-pest-full-home-cleaning-1',
      'appliance-repair-air-conditioner-1',
    ]),
  saveSavedServiceIds: (ids: string[]): void => writeStorage(KEYS.SAVED_SERVICES, ids),

  getUserProfile: (): CustomerProfile | null => readStorage<CustomerProfile | null>(KEYS.USER, null),
  saveUserProfile: (user: CustomerProfile | null): void => writeStorage(KEYS.USER, user),
};
