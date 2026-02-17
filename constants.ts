import { Minister, RelatedNewsItem } from './types';

export const FULL_MINISTERS: Minister[] = [
  { id: 1, name: "মির্জা ফখরুল ইসলাম আলমগীর", designation: "এমপি", ministries: ["স্থানীয় সরকার, পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয়"] },
  { id: 2, name: "আমীর খসরু মাহমুদ চৌধুরী", designation: "এমপি", ministries: ["অর্থ ও পরিকল্পনা মন্ত্রণালয়"] },
  { id: 3, name: "সালাহউদ্দিন আহমদ", designation: "এমপি", ministries: ["স্বরাষ্ট্র মন্ত্রণালয়"] },
  { id: 4, name: "ইকবাল হাসান মাহমুদ", designation: "এমপি", ministries: ["বিদ্যুৎ, জ্বালানী ও খনিজ সম্পদ মন্ত্রণালয়"] },
  { id: 5, name: "হাফিজ উদ্দিন আহমেদ বীর বিক্রম", designation: "এমপি", ministries: ["মুক্তিযুদ্ধ বিষয়ক মন্ত্রণালয়"] },
  { id: 6, name: "আবু জাফর মো. জাহিদ হোসেন", designation: "এমপি", ministries: ["মহিলা ও শিশু বিষয়ক মন্ত্রণালয়", "সমাজকল্যাণ মন্ত্রণালয়"] },
  { id: 7, name: "ড. খলিলুর রহমান", designation: "টেকনোক্র্যাট", ministries: ["পররাষ্ট্র মন্ত্রণালয়"] },
  { id: 8, name: "আব্দুল আউয়াল মিন্টু", designation: "এমপি", ministries: ["পরিবেশ, বন ও জলবায়ু পরিবর্তন মন্ত্রণালয়"] },
  { id: 9, name: "কাজী শাহ মোফাজ্জল হোসেন কায়কোবাদ", designation: "এমপি", ministries: ["ধর্ম বিষয়ক মন্ত্রণালয়"] },
  { id: 10, name: "মিজানুর রহমান মিনু", designation: "এমপি", ministries: ["ভূমি মন্ত্রণালয়"] },
  { id: 11, name: "নিতাই রায় চৌধুরী", designation: "এমপি", ministries: ["সংস্কৃতি বিষয়ক মন্ত্রণালয়"] },
  { id: 12, name: "খন্দকার আব্দুল মুক্তাদীর", designation: "এমপি", ministries: ["বাণিজ্য মন্ত্রণালয়", "শিল্প মন্ত্রণালয়", "বস্ত্র ও পাট মন্ত্রণালয়"] },
  { id: 13, name: "আরিফুল হক চৌধুরী", designation: "এমপি", ministries: ["শ্রম ও কর্মসংস্থান মন্ত্রণালয়", "প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়"] },
  { id: 14, name: "জহির উদ্দিন স্বপন", designation: "এমপি", ministries: ["তথ্য ও সম্প্রচার মন্ত্রণালয়"] },
  { id: 15, name: "মোহাম্মদ আমিন উর রশিদ", designation: "টেকনোক্র্যাট", ministries: ["কৃষি মন্ত্রণালয়", "মৎস্য ও প্রাণিসম্পদ মন্ত্রণালয়", "খাদ্য মন্ত্রণালয়"] },
  { id: 16, name: "আফরোজা খানম (রিতা)", designation: "এমপি", ministries: ["বেসামরিক বিমান পরিবহন ও পর্যটন মন্ত্রণালয়"] },
  { id: 17, name: "মো. শহীদ উদ্দিন চৌধুরী এ্যানি", designation: "এমপি", ministries: ["পানি সম্পদ মন্ত্রণালয়"] },
  { id: 18, name: "আসাদুল হাবিব দুলু", designation: "এমপি", ministries: ["দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়"] },
  { id: 19, name: "মো. আসাদুজ্জামান", designation: "এমপি", ministries: ["আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়"] },
  { id: 20, name: "জাকারিয়া তাহের", designation: "এমপি", ministries: ["গৃহায়ণ ও গণপূর্ত মন্ত্রণালয়"] },
  { id: 21, name: "দীপেন দেওয়ান", designation: "এমপি", ministries: ["পার্বত্য চট্টগ্রাম বিষয়ক মন্ত্রণালয়"] },
];

export const UNCONFIRMED_MINISTERS: Minister[] = [
  { id: 22, name: "আ ন ম এহছানুল হক মিলন", designation: "", ministries: [], isUnconfirmed: true },
  { id: 23, name: "সরদার সাখাওয়াত হোসেন (বকুল)", designation: "", ministries: [], isUnconfirmed: true },
  { id: 24, name: "ফকির মাহবুব আনাম (স্বপন)", designation: "", ministries: [], isUnconfirmed: true },
  { id: 25, name: "শেখ রবিউল আলম", designation: "", ministries: [], isUnconfirmed: true },
];

export const STATE_MINISTERS: Minister[] = [
  { id: 1, name: "এম রশিদুজ্জামান মিল্লাত", designation: "এমপি", ministries: ["বেসামরিক বিমান পরিবহন ও পর্যটন মন্ত্রণালয়"] },
  { id: 2, name: "অনিন্দ্য ইসলাম অমিত", designation: "এমপি", ministries: ["বিদ্যুৎ, জ্বালানী ও খনিজ সম্পদ মন্ত্রণালয়"] },
  { id: 3, name: "মো. শরিফুল আলম", designation: "এমপি", ministries: ["বাণিজ্য মন্ত্রণালয়", "শিল্প মন্ত্রণালয়", "বস্ত্র ও পাট মন্ত্রণালয়"] },
  { id: 4, name: "শামা ওবায়েদ ইসলাম", designation: "এমপি", ministries: ["পররাষ্ট্র মন্ত্রণালয়"] },
  { id: 5, name: "সুলতান সালাউদ্দিন টুকু", designation: "এমপি", ministries: ["কৃষি মন্ত্রণালয়", "মৎস্য ও প্রাণিসম্পদ মন্ত্রণালয়", "খাদ্য মন্ত্রণালয়"] },
  { id: 6, name: "ব্যারিস্টার কায়সার কামাল", designation: "এমপি", ministries: ["ভূমি মন্ত্রণালয়"] },
  { id: 7, name: "ফরহাদ হোসেন আজাদ", designation: "এমপি", ministries: ["পানি সম্পদ মন্ত্রণালয়"] },
  { id: 8, name: "মো. আমিনুল হক", designation: "টেকনোক্র্যাট", ministries: ["যুব ও ক্রীড়া মন্ত্রণালয়"] },
  { id: 9, name: "মীর মোহাম্মদ হেলাল উদ্দিন", designation: "এমপি", ministries: ["পার্বত্য চট্টগ্রাম বিষয়ক মন্ত্রণালয়"] },
  { id: 10, name: "হাবিবুর রশিদ", designation: "এমপি", ministries: ["সড়ক পরিবহন ও সেতু মন্ত্রণালয়"] },
  { id: 11, name: "মো. রাজিব আহসান", designation: "এমপি", ministries: ["রেলপথ মন্ত্রণালয়", "নৌ-পরিবহন মন্ত্রণালয়"] },
  { id: 12, name: "মোঃ আব্দুল বারী", designation: "এমপি", ministries: ["জনপ্রশাসন মন্ত্রণালয়"] },
  { id: 13, name: "মীর শাহে আলম", designation: "এমপি", ministries: ["স্থানীয় সরকার, পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয়"] },
  { id: 14, name: "মো. জুনায়েদ আব্দুর রহিম সাকি", designation: "এমপি", ministries: ["অর্থ মন্ত্রণালয়", "পরিকল্পনা মন্ত্রণালয়", "স্বরাষ্ট্র মন্ত্রণালয়"] },
  { id: 15, name: "ইশরাক হোসেন", designation: "এমপি", ministries: ["মুক্তিযুদ্ধ বিষয়ক মন্ত্রণালয়"] },
  { id: 16, name: "ফারজানা শারমীন", designation: "এমপি", ministries: ["মহিলা ও শিশু বিষয়ক মন্ত্রণালয়", "সমাজকল্যাণ মন্ত্রণালয়"] },
  { id: 17, name: "শেখ ফরিদুল ইসলাম", designation: "এমপি", ministries: ["পরিবেশ, বন ও জলবায়ু পরিবর্তন মন্ত্রণালয়", "ধর্ম বিষয়ক মন্ত্রণালয়", "আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়"] },
  { id: 18, name: "মো. নুরুল হক নুর", designation: "এমপি", ministries: ["শ্রম ও কর্মসংস্থান মন্ত্রণালয়", "প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়"] },
  { id: 19, name: "ইয়াসের খান চৌধুরী", designation: "এমপি", ministries: ["তথ্য ও সম্প্রচার মন্ত্রণালয়"] },
  { id: 20, name: "এম ইকবাল হোসেইন", designation: "এমপি", ministries: ["দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়"] },
  { id: 21, name: "এম এ মুহিত", designation: "এমপি", ministries: ["স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়", "ডাক, টেলিযোগাযোগ ও তথ্যপ্রযুক্তি মন্ত্রণালয়", "বিজ্ঞান ও প্রযুক্তি মন্ত্রণালয়"] },
  { id: 22, name: "আহম্মদ সোহেল মঞ্জুর", designation: "এমপি", ministries: ["গৃহায়ন ও গণপূর্ত মন্ত্রণালয়"] },
  { id: 23, name: "ববি হাজ্জাজ", designation: "এমপি", ministries: ["শিক্ষা মন্ত্রণালয়", "প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়"] },
  { id: 24, name: "আলী নেওয়াজ মাহমুদ খৈয়াম", designation: "এমপি", ministries: ["সংস্কৃতি বিষয়ক মন্ত্রণালয়"] },
];

export const RELATED_NEWS_1: RelatedNewsItem = {
  id: "r1",
  title: "মন্ত্রিসভায় শপথের জন্য ডাক পেলেন যারা",
  url: "#"
};

export const RELATED_NEWS_2: RelatedNewsItem = {
  id: "r2",
  title: "টেকনোক্র্যাট মন্ত্রী কাকে বলে, এই কোটায় মন্ত্রী হচ্ছেন তিনজন",
  url: "#"
};

export const RELATED_NEWS_3: RelatedNewsItem = {
  id: "r3",
  title: "গণভোটের ফলাফল বাতিল চেয়ে হাইকোর্টে রিট",
  url: "#"
};

export const RELATED_NEWS_4: RelatedNewsItem = {
  id: "r4",
  title: "শপথ নিলেন এনসিপির এমপিরা",
  url: "#"
};