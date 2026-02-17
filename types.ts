export interface Minister {
  id: number;
  name: string;
  designation: 'এমপি' | 'টেকনোক্র্যাট' | 'উপদেষ্টা' | string;
  ministries: string[];
  isUnconfirmed?: boolean;
}

export interface RelatedNewsItem {
  id: string;
  title: string;
  url: string;
}