import React from 'react';
import { 
  FULL_MINISTERS, 
  STATE_MINISTERS, 
  UNCONFIRMED_MINISTERS,
  RELATED_NEWS_1, 
  RELATED_NEWS_2, 
  RELATED_NEWS_3, 
  RELATED_NEWS_4
} from './constants';
import { Minister, RelatedNewsItem } from './types';
import { Calendar, Clock, User, Share2, Facebook, Twitter, Printer, Linkedin } from 'lucide-react';

// --- Sub-components ---

const Header = () => (
  <header className="bg-white border-b border-gray-300 sticky top-0 z-50">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="bg-red-600 text-white font-bold p-2 text-xl rounded-sm">BD</div>
        <span className="text-2xl font-bold text-gray-800">নিউজ পোর্টাল</span>
      </div>
      <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
        <a href="#" className="hover:text-red-600 transition">জাতীয়</a>
        <a href="#" className="hover:text-red-600 transition">রাজনীতি</a>
        <a href="#" className="hover:text-red-600 transition">অর্থনীতি</a>
        <a href="#" className="hover:text-red-600 transition">খেলা</a>
      </nav>
      <div className="md:hidden">
        <button className="text-gray-600">
           <span className="block w-6 h-0.5 bg-gray-600 mb-1"></span>
           <span className="block w-6 h-0.5 bg-gray-600 mb-1"></span>
           <span className="block w-6 h-0.5 bg-gray-600"></span>
        </button>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 py-8 mt-12 border-t-4 border-red-600">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <div className="flex justify-center gap-4 mb-6">
        <span className="font-bold text-xl text-white">BD নিউজ পোর্টাল</span>
      </div>
      <div className="flex justify-center gap-6 mb-8 text-sm">
        <a href="#" className="hover:text-white">আমাদের সম্পর্কে</a>
        <a href="#" className="hover:text-white">যোগাযোগ</a>
        <a href="#" className="hover:text-white">গোপনীয়তা নীতি</a>
      </div>
      <p className="text-xs text-gray-500">© ২০২৫ সর্বস্বত্ব সংরক্ষিত | BD নিউজ পোর্টাল</p>
    </div>
  </footer>
);

const RelatedNewsBox: React.FC<{ item: RelatedNewsItem }> = ({ item }) => (
  <div className="my-8 bg-gray-50 border-l-4 border-red-600 p-4 shadow-sm hover:bg-white hover:shadow-md transition-all duration-300 group cursor-pointer">
    <p className="text-sm text-red-600 font-bold mb-1 uppercase tracking-wider">আরও পড়ুন</p>
    <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-700 transition-colors">
      {item.title}
    </h3>
  </div>
);

const FullMinisterCard: React.FC<{ minister: Minister; index: number }> = ({ minister, index }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300 mb-4 flex flex-col sm:flex-row">
      <div className="bg-gray-100 text-gray-500 font-bold text-2xl p-4 flex items-center justify-center sm:w-16 border-b sm:border-b-0 sm:border-r border-gray-200">
        {minister.id}
      </div>
      <div className="p-5 flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <h3 className="text-xl font-bold text-gray-900">{minister.name}</h3>
          {minister.designation && (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
              minister.designation === 'টেকনোক্র্যাট' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
            }`}>
              {minister.designation}
            </span>
          )}
        </div>
        <div className="space-y-1">
          {minister.ministries.map((min, idx) => (
             <div key={idx} className="flex items-start gap-2 text-gray-700">
               <span className="mt-1.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>
               <span>{min}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StateMinisterCard: React.FC<{ minister: Minister }> = ({ minister }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:border-red-300 hover:shadow-md transition-all duration-300 h-full flex flex-col">
      <div className="flex justify-between items-start mb-3">
         <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm border border-red-100">
          {minister.id}
         </div>
         {minister.designation && (
            <span className="text-[10px] uppercase tracking-wide bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
              {minister.designation}
            </span>
         )}
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">{minister.name}</h3>
      
      <div className="mt-auto space-y-2">
        {minister.ministries.map((min, idx) => (
          <span key={idx} className="inline-block bg-blue-50 text-blue-800 text-sm px-2 py-1 rounded border border-blue-100 mr-2 mb-1">
            {min}
          </span>
        ))}
      </div>
    </div>
  );
};

// --- Main Component ---

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow bg-gray-50">
        <article className="max-w-4xl mx-auto bg-white shadow-xl min-h-screen">
          
          {/* Hero Section */}
          <div className="px-6 md:px-12 pt-12 pb-8">
             <div className="flex gap-2 mb-4">
                <span className="text-red-600 font-bold uppercase tracking-wider text-sm">রাজনীতি</span>
                <span className="text-gray-400 text-sm">|</span>
                <span className="text-gray-500 text-sm">বিশেষ প্রতিবেদন</span>
             </div>

             <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
               কে কোন মন্ত্রণালয় পাচ্ছেন
             </h1>
             
             <h2 className="text-xl md:text-2xl text-gray-600 font-medium mb-8 leading-relaxed">
               ত্রয়োদশ জাতীয় সংসদ নির্বাচনে বিজয়ের পর সরকার গঠন করতে যাচ্ছে বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)।
             </h2>

             {/* Meta Info */}
             <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-b border-gray-100 py-4 mb-8 text-gray-500 text-sm">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-red-600" />
                    <span className="font-semibold text-gray-900">নিজস্ব প্রতিবেদক</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>৩ মিনিটে পড়ুন</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>মঙ্গলবার (১৭ ফেব্রুয়ারি)</span>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-4 sm:mt-0">
                   <button className="p-2 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition"><Facebook className="w-4 h-4" /></button>
                   <button className="p-2 bg-gray-100 rounded-full hover:bg-sky-500 hover:text-white transition"><Twitter className="w-4 h-4" /></button>
                   <button className="p-2 bg-gray-100 rounded-full hover:bg-blue-700 hover:text-white transition"><Linkedin className="w-4 h-4" /></button>
                   <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-600 hover:text-white transition"><Printer className="w-4 h-4" /></button>
                   <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-600 hover:text-white transition"><Share2 className="w-4 h-4" /></button>
                </div>
             </div>

             {/* Intro Paragraph */}
             <div className="prose prose-lg max-w-none text-gray-800 leading-8 mb-10">
               <p>
                 <span className="font-bold text-5xl float-left mr-3 mt-[-10px] text-red-600">ত্র</span>
                 য়োদশ জাতীয় সংসদ নির্বাচনে বিজয়ের পর সরকার গঠন করতে যাচ্ছে বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)। মঙ্গলবার (১৭ ফেব্রুয়ারি) বিকেলে সংসদ ভবনের দক্ষিণ প্লাজায় মন্ত্রিসভার সদস্যরা শপথ নেবেন। তাদের শপথ পড়াবেন রাষ্ট্রপতি মো. সাহাবুদ্দিন। তারেক রহমানের নেতৃত্বে ৫০ জনের মন্ত্রিসভায় ২৫ জন পূর্ণমন্ত্রী এবং ২৪ জন প্রতিমন্ত্রী থাকছেন।
               </p>
             </div>
          </div>

          {/* Section 1: Full Ministers */}
          <section className="bg-gray-50 px-6 md:px-12 py-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-red-600"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                পূর্ণমন্ত্রী হিসেবে কারা কোন মন্ত্রণালয়ের দায়িত্ব পাচ্ছেন
              </h2>
            </div>

            <div className="space-y-4">
              {FULL_MINISTERS.slice(0, 8).map((minister, idx) => (
                <FullMinisterCard key={minister.id} minister={minister} index={idx} />
              ))}
            </div>

            {/* Related News Insert 1 */}
            <RelatedNewsBox item={RELATED_NEWS_1} />

            <div className="space-y-4">
               {FULL_MINISTERS.slice(8, 21).map((minister, idx) => (
                <FullMinisterCard key={minister.id} minister={minister} index={idx + 8} />
              ))}
            </div>

            {/* Related News Insert 2 */}
            <RelatedNewsBox item={RELATED_NEWS_2} />

            {/* Unconfirmed Section */}
             <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mt-8">
               <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
                 <span>⚠️</span> এছাড়া আরও ৪ জন কোন মন্ত্রণালয় পাচ্ছেন সেটি নিশ্চিত হওয়া যায়নি
               </h3>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {UNCONFIRMED_MINISTERS.map((m) => (
                   <li key={m.id} className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
                     <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">{m.id}</span>
                     <span className="font-medium text-gray-800">{m.name}</span>
                   </li>
                 ))}
               </ul>
             </div>
          </section>

          {/* Section Divider */}
          <div className="h-2 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 my-2"></div>

          {/* Section 2: State Ministers */}
          <section className="px-6 md:px-12 py-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-blue-600"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                প্রতিমন্ত্রী হিসেবে কে কোন মন্ত্রণালয়ের দায়িত্ব পাচ্ছেন
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STATE_MINISTERS.slice(0, 10).map((minister) => (
                <StateMinisterCard key={minister.id} minister={minister} />
              ))}
            </div>

            {/* Related News Insert 3 - Span full width */}
            <div className="w-full">
               <RelatedNewsBox item={RELATED_NEWS_3} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STATE_MINISTERS.slice(10, 20).map((minister) => (
                <StateMinisterCard key={minister.id} minister={minister} />
              ))}
            </div>

             {/* Related News Insert 4 */}
            <div className="w-full">
               <RelatedNewsBox item={RELATED_NEWS_4} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STATE_MINISTERS.slice(20).map((minister) => (
                <StateMinisterCard key={minister.id} minister={minister} />
              ))}
            </div>
          </section>

        </article>
      </main>

      <Footer />
    </div>
  );
}

export default App;