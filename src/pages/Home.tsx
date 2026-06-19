import FilterSidebar from '@/components/FilterSidebar';
import SessionCardList from '@/components/SessionCardList';
import SessionDetailModal from '@/components/SessionDetailModal';
import { useAppStore } from '@/store/useAppStore';
import { Ghost } from 'lucide-react';

export default function Home() {
  const { filteredSessions, selectedSession, filter } = useAppStore();

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <FilterSidebar />

      <main className="flex-1 p-4 lg:p-8 pt-16 lg:pt-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-zinc-200 font-serif text-2xl font-bold flex items-center gap-3">
              <Ghost size={24} className="text-amber-500" />
              今晚有哪些车
            </h2>
            <p className="text-zinc-600 text-sm mt-1">
              {filteredSessions.length} 个邀约
              {filter.city ? ` · ${filter.city}` : ''}
              {filter.date ? ` · ${filter.date.slice(5)}` : ''}
            </p>
          </div>
        </div>

        <SessionCardList />
      </main>

      {selectedSession && <SessionDetailModal />}
    </div>
  );
}
