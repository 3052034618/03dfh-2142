import { useAppStore } from '@/store/useAppStore';
import SessionCard from './SessionCard';
import { SearchX } from 'lucide-react';

export default function SessionCardList() {
  const { filteredSessions } = useAppStore();

  if (filteredSessions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 text-zinc-600">
        <SearchX size={48} strokeWidth={1.2} className="mb-4 text-zinc-700" />
        <p className="text-lg font-medium">没有匹配的邀约</p>
        <p className="text-sm mt-1">试试调整筛选条件</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {filteredSessions.map((session, i) => (
        <SessionCard key={session.id} session={session} index={i} />
      ))}
    </div>
  );
}
