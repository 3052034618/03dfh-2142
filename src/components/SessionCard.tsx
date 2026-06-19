import { Session, ScriptType } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { Clock, MapPin, Users, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

const TYPE_COLORS: Record<ScriptType, string> = {
  '硬核推理': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  '欢乐机制': 'bg-green-500/20 text-green-400 border-green-500/30',
  '情感沉浸': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  '微恐还原': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

function Countdown({ deadline }: { deadline: string }) {
  const [text, setText] = useState('');

  useEffect(() => {
    function update() {
      const now = Date.now();
      const target = new Date(deadline).getTime();
      const diff = target - now;
      if (diff <= 0) {
        setText('已截止');
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      if (h > 0) setText(`${h}时${m}分`);
      else setText(`${m}分钟`);
    }
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [deadline]);

  return <span>{text}</span>;
}

export default function SessionCard({ session, index }: { session: Session; index: number }) {
  const { setSelectedSession } = useAppStore();
  const missing = session.totalSeats - session.currentPlayers;
  const urgency = missing <= 1 ? 'text-red-500' : missing <= 3 ? 'text-amber-400' : 'text-zinc-400';

  return (
    <button
      onClick={() => setSelectedSession(session)}
      className="group relative flex flex-col bg-zinc-900/70 border border-zinc-800/50 rounded-2xl p-5 text-left transition-all duration-300 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-amber-500/30 animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-transparent transition-all duration-500" />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500/30 to-amber-700/20 flex items-center justify-center text-amber-400 text-sm font-bold border border-amber-500/20">
              {session.dm.name[0]}
            </div>
            <div>
              <div className="text-zinc-100 text-sm font-semibold">{session.dm.name}</div>
              <div className="text-amber-400/80 text-xs">{session.dm.style}</div>
            </div>
          </div>
          <div className={`text-xs flex items-center gap-1 ${urgency}`}>
            <Zap size={12} />
            缺{missing}人
          </div>
        </div>

        <h3 className="text-zinc-100 font-serif text-lg font-bold mb-2 group-hover:text-amber-300 transition-colors">
          {session.scriptName}
        </h3>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {session.scriptType.map((t) => (
            <span
              key={t}
              className={`px-2 py-0.5 rounded-full text-xs border ${TYPE_COLORS[t]}`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar size={12} className="text-zinc-600" />
              {session.date.slice(5)} {session.startTime}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-zinc-600" />
              {session.district}
            </span>
          </div>
          <span className="flex items-center gap-1 text-amber-500/70">
            <Clock size={12} />
            <Countdown deadline={session.deadline} />
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-zinc-800/50 flex items-center justify-between">
          <span className="text-zinc-500 text-xs flex items-center gap-1">
            <Users size={12} />
            {session.currentPlayers}/{session.totalSeats}人
          </span>
          <span className="text-amber-400/80 text-sm font-semibold">¥{session.budget}/人</span>
        </div>
      </div>
    </button>
  );
}

function Calendar(props: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size}
      height={props.size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}
