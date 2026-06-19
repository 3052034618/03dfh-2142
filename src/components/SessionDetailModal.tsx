import { useAppStore } from '@/store/useAppStore';
import { ScriptType } from '@/types';
import {
  X,
  Clock,
  MapPin,
  Users,
  AlertTriangle,
  Copy,
  Check,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

const TYPE_COLORS: Record<ScriptType, string> = {
  '硬核推理': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  '欢乐机制': 'bg-green-500/20 text-green-400 border-green-500/30',
  '情感沉浸': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  '微恐还原': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

export default function SessionDetailModal() {
  const { selectedSession, setSelectedSession, signupForm, setSignupForm, getGeneratedMessage } =
    useAppStore();
  const [copied, setCopied] = useState(false);

  if (!selectedSession) return null;

  const missing = selectedSession.totalSeats - selectedSession.currentPlayers;
  const message = getGeneratedMessage();

  function handleCopy() {
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setSelectedSession(null)}
      />
      <div className="relative bg-zinc-950 border border-zinc-800/60 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50 animate-modal-in">
        <div className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800/40 px-6 py-4 flex items-center justify-between">
          <h2 className="text-zinc-100 font-serif text-xl font-bold">{selectedSession.scriptName}</h2>
          <button
            onClick={() => setSelectedSession(null)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-500/30 to-amber-700/20 flex items-center justify-center text-amber-400 text-base font-bold border border-amber-500/20">
              {selectedSession.dm.name[0]}
            </div>
            <div>
              <div className="text-zinc-100 font-semibold">{selectedSession.dm.name}</div>
              <div className="text-amber-400/80 text-sm">{selectedSession.dm.style}</div>
            </div>
            <div className="ml-auto flex items-center gap-1.5 text-sm">
              <Users size={14} className="text-zinc-500" />
              <span className="text-zinc-300">{selectedSession.currentPlayers}/{selectedSession.totalSeats}</span>
              <span className="text-red-400 font-bold">缺{missing}人</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {selectedSession.scriptType.map((t) => (
              <span key={t} className={`px-2.5 py-1 rounded-full text-xs border ${TYPE_COLORS[t]}`}>
                {t}
              </span>
            ))}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-zinc-400 text-xs font-bold tracking-widest uppercase">剧本简介</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{selectedSession.scriptIntro}</p>
          </div>

          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 text-red-400 text-xs font-bold mb-2">
              <AlertTriangle size={14} />
              避雷提示
            </div>
            <p className="text-red-300/80 text-sm leading-relaxed">{selectedSession.scriptWarnings}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-zinc-400 text-xs font-bold tracking-widest uppercase">场次信息</h3>
            <div className="grid grid-cols-2 gap-3">
              <InfoItem icon={<Clock size={14} />} label="日期" value={`${selectedSession.date} ${selectedSession.startTime}`} />
              <InfoItem icon={<Clock size={14} />} label="预计结束" value={selectedSession.estimatedEndTime} />
              <InfoItem icon={<MapPin size={14} />} label="集合方式" value={selectedSession.meetingMethod} fullWidth />
              <InfoItem icon={<Users size={14} />} label="玩家门槛" value={selectedSession.playerRequirement} fullWidth />
            </div>
          </div>

          <div className="border-t border-zinc-800/40 pt-5">
            <h3 className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-3 flex items-center gap-2">
              <ChevronRight size={14} />
              快速报名
            </h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="昵称"
                  value={signupForm.nickname}
                  onChange={(v) => setSignupForm({ nickname: v })}
                  placeholder="你的昵称"
                />
                <InputField
                  label="人数"
                  value={String(signupForm.playerCount)}
                  onChange={(v) => setSignupForm({ playerCount: Math.max(1, parseInt(v) || 1) })}
                  placeholder="1"
                  type="number"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="到达时间"
                  value={signupForm.arrivalTime}
                  onChange={(v) => setSignupForm({ arrivalTime: v })}
                  placeholder="如: 提前10分钟"
                />
                <InputField
                  label="角色偏好"
                  value={signupForm.rolePreference}
                  onChange={(v) => setSignupForm({ rolePreference: v })}
                  placeholder="如: C位/边缘均可"
                />
              </div>

              <div className="bg-zinc-900/80 border border-zinc-800/50 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-2">预览报名话术</p>
                <pre className="text-zinc-300 text-sm whitespace-pre-wrap leading-relaxed font-sans">
                  {message}
                </pre>
              </div>

              <button
                onClick={handleCopy}
                className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  copied
                    ? 'bg-green-600 text-white shadow-lg shadow-green-600/25'
                    : 'bg-amber-500 text-black hover:bg-amber-400 shadow-lg shadow-amber-500/20 hover:shadow-amber-400/30'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={16} />
                    已复制到剪贴板
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    复制报名话术
                  </>
                )}
              </button>

              <p className="text-zinc-600 text-xs text-center">
                复制后粘贴到微信发给DM或群主即可
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
  fullWidth,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  fullWidth?: boolean;
}) {
  return (
    <div className={`bg-zinc-900/50 border border-zinc-800/40 rounded-lg px-3 py-2.5 ${fullWidth ? 'col-span-2' : ''}`}>
      <div className="flex items-center gap-1.5 text-zinc-500 text-xs mb-1">
        {icon}
        {label}
      </div>
      <div className="text-zinc-300 text-sm">{value}</div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-zinc-500 text-xs mb-1 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-zinc-900/60 border border-zinc-800/50 rounded-lg px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/20 transition-colors"
      />
    </div>
  );
}
