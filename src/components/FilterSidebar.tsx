import { useAppStore } from '@/store/useAppStore';
import { HOT_CITIES, RADIUS_OPTIONS, BUDGET_OPTIONS, SCRIPT_TYPES } from '@/types';
import { MapPin, Calendar, Navigation, Wallet, Tag, X, SlidersHorizontal } from 'lucide-react';

export default function FilterSidebar() {
  const { filter, setFilter, toggleScriptType, mobileFilterOpen, setMobileFilterOpen } = useAppStore();

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const dayAfter = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  const dateOptions = [
    { label: '今天', value: today },
    { label: '明天', value: tomorrow },
    { label: '后天', value: dayAfter },
  ];

  const filterContent = (
    <div className="flex flex-col gap-6">
      <div>
        <label className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-widest uppercase mb-3">
          <MapPin size={14} />
          城市
        </label>
        <div className="flex flex-wrap gap-2">
          {HOT_CITIES.map((city) => (
            <button
              key={city}
              onClick={() => setFilter({ city: filter.city === city ? '' : city })}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                filter.city === city
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-widest uppercase mb-3">
          <Calendar size={14} />
          日期
        </label>
        <div className="flex flex-wrap gap-2">
          {dateOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter({ date: filter.date === opt.value ? '' : opt.value })}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                filter.date === opt.value
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-widest uppercase mb-3">
          <Navigation size={14} />
          出行半径
        </label>
        <div className="flex flex-wrap gap-2">
          {RADIUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter({ radius: opt.value })}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                filter.radius === opt.value
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-widest uppercase mb-3">
          <Wallet size={14} />
          预算
        </label>
        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter({ budgetMax: opt.value })}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                filter.budgetMax === opt.value
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-widest uppercase mb-3">
          <Tag size={14} />
          剧本类型
        </label>
        <div className="flex flex-wrap gap-2">
          {SCRIPT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => toggleScriptType(type)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                filter.scriptTypes.includes(type)
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/25'
                  : 'bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setFilter({ city: '', date: '', radius: 999, budgetMax: 0, scriptTypes: [] });
        }}
        className="mt-2 py-2 rounded-lg text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/40 transition-colors"
      >
        清除全部筛选
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileFilterOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700/50 rounded-xl px-3 py-2 flex items-center gap-2 text-amber-400 text-sm font-medium shadow-lg"
      >
        <SlidersHorizontal size={16} />
        筛选
      </button>

      {/* Mobile overlay */}
      {mobileFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-80 max-w-[85vw] bg-zinc-950 border-l border-zinc-800/50 p-6 overflow-y-auto">
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300"
            >
              <X size={20} />
            </button>
            <h2 className="text-amber-400 font-bold text-lg mb-6">筛选条件</h2>
            {filterContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 bg-zinc-950/80 border-r border-zinc-800/40 p-6 overflow-y-auto h-screen sticky top-0">
        <h1 className="text-amber-400 font-serif text-xl font-bold mb-1">觅车</h1>
        <p className="text-zinc-600 text-xs mb-8">同城剧本杀邀约筛选器</p>
        {filterContent}
      </aside>
    </>
  );
}
