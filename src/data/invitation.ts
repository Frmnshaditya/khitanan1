export interface EventScheduleItem {
  id: string;
  title: string;
  day: string;
  dateText: string;
  timeText: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface GuestWishItem {
  id: string;
  name: string;
  message: string;
  attendance?: 'hadir' | 'tidak_hadir';
  createdAt: string;
}

export interface InvitationConfig {
  child: {
    fullName: string;
    shortName: string;
    nickname: string;
    fatherName: string;
    motherName: string;
    parentsDisplay: string;
    heroPhoto: string;
    profilePhoto: string;
  };
  event: {
    isoDateTime: string;
    dateDisplay: string;
    yearDisplay: string;
    schedules: EventScheduleItem[];
  };
  gallery: GalleryPhoto[];
  gifts: {
    accounts: BankAccount[];
    shippingAddress: {
      recipient: string;
      address: string;
    };
  };
  music: {
    title: string;
    mp3Url: string;
    reffStart?: number;
    reffEnd?: number;
  };
}

export const invitationData: InvitationConfig = {
  child: {
    fullName: 'Muhammad Al-Fatih Pratama',
    shortName: 'Muhammad Al-Fatih',
    nickname: 'Fatih',
    fatherName: 'Bapak H. Hendra Wijaya, S.T.',
    motherName: 'Ibu Hj. Siti Rahmawati, S.Pd.',
    parentsDisplay: 'Bapak H. Hendra Wijaya & Ibu Hj. Siti Rahmawati',
    heroPhoto: '/assets/aistudio/i_05b1b5c6.jpg',
    profilePhoto: '/assets/aistudio/i_05b1b5c6.jpg',
  },
  event: {
    isoDateTime: '2026-12-19T09:00:00+07:00',
    dateDisplay: 'Sabtu, 19 Desember 2026',
    yearDisplay: '2026',
    schedules: [
      {
        id: 'walimatul-khitan',
        title: 'Walimatul Khitan & Tasyakuran',
        day: 'Sabtu',
        dateText: '19 Desember 2026',
        timeText: '09.00 – 13.00 WIB',
        venueName: 'Pendopo Rumah Keluarga Wijaya',
        address: 'Jl. Kemang Timur Raya No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
        mapsUrl: 'https://maps.google.com/?q=Jl.+Kemang+Timur+Raya+Jakarta+Selatan',
      },
    ],
  },
  gallery: [
    {
      id: 'moment-1',
      src: '/assets/aistudio/i_05b1b5c6.jpg',
      alt: 'Potret Muhammad Al-Fatih dalam balutan kemeja hitam dan sarung batik',
      caption: 'Putra tercinta yang siap melangkah menuju kedewasaan',
      aspect: 'portrait',
    },
    {
      id: 'moment-2',
      src: '/assets/aistudio/i_05b1b5c6.jpg',
      alt: 'Potret dekat Muhammad Al-Fatih',
      caption: 'Doa restu keluarga untuk masa depan yang berkah',
      aspect: 'square',
    },
  ],
  gifts: {
    accounts: [
      {
        id: 'bca-1',
        bankName: 'BCA',
        accountNumber: '3490999701',
        accountHolder: 'Hendra Wijaya',
      },
      {
        id: 'bca-2',
        bankName: 'BCA',
        accountNumber: '1690097725',
        accountHolder: 'Siti Rahmawati',
      },
    ],
    shippingAddress: {
      recipient: 'Keluarga Bpk. Hendra Wijaya (Fatih)',
      address: 'Jl. Kemang Timur Raya No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
    },
  },
  music: {
    title: 'Mohamed Nabina — Hamada Helal',
    mp3Url: '/assets/aistudio/Hamada_Helal_-_Mohamed_Nabina__mp3.pm__dfe8bfad.mp3',
    reffStart: 36.0,
    reffEnd: 61.4,
  },
};
