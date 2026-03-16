import React, { useState } from 'react';
import { CheckCircle2, Loader2, XCircle, Copy, Check } from 'lucide-react';

const ModelRaceCard = ({ result, platforms }) => {
  const [copiedPlatform, setCopiedPlatform] = useState(null);

  const getColorClasses = (color) => {
    const colors = {
      emerald: {
        border: 'border-emerald-500/30',
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-400',
        badge: 'bg-emerald-500'
      },
      amber: {
        border: 'border-amber-500/30',
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        badge: 'bg-amber-500'
      },
      blue: {
        border: 'border-blue-500/30',
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        badge: 'bg-blue-500'
      }
    };
    return colors[color] || colors.emerald;
  };

  const colorClasses = getColorClasses(result.color);

  const handleCopy = (platform, text) => {
    navigator.clipboard.writeText(text);
    setCopiedPlatform(platform);
    setTimeout(() => setCopiedPlatform(null), 2000);
  };

  return (
    <div
      className={`bg-slate-900/70 backdrop-blur-sm p-5 rounded-2xl border ${colorClasses.border} transition-all hover:border-opacity-60 hover:shadow-lg`}
      data-testid={`model-card-${result.modelId}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${colorClasses.badge} ${result.status === 'running' ? 'animate-pulse' : ''}`} />
          <span className="text-xs font-black text-slate-300 uppercase tracking-tight">
            {result.modelName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {result.status === 'running' && (
            <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
          )}
          {result.status === 'completed' && (
            <>
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span className="text-xs font-bold text-green-500">{result.time}s</span>
            </>
          )}
          {result.status === 'error' && (
            <XCircle className="w-4 h-4 text-red-500" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {result.status === 'running' && (
          <div className={`${colorClasses.bg} p-4 rounded-xl`}>
            <p className="text-xs text-slate-400 text-center animate-pulse">Generating content...</p>
          </div>
        )}

        {result.status === 'error' && (
          <div className="bg-red-950/30 p-4 rounded-xl border border-red-900/50">
            <p className="text-xs text-red-400 text-center">{result.error || 'Model failed'}</p>
          </div>
        )}

        {result.status === 'completed' && platforms.map((platform) => (
          <div key={platform} className={`${colorClasses.bg} p-4 rounded-xl border ${colorClasses.border}`}>
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold ${colorClasses.text} uppercase tracking-wider`}>
                {platform}
              </span>
              <button
                onClick={() => handleCopy(platform, result.sections[platform])}
                className="text-slate-400 hover:text-white transition-colors"
                title="Copy to clipboard"
                data-testid={`copy-btn-${result.modelId}-${platform}`}
              >
                {copiedPlatform === platform ? (
                  <Check className="w-3 h-3 text-green-500" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
            <div className="text-[11px] text-slate-300 leading-relaxed max-h-32 overflow-y-auto custom-scrollbar">
              {result.sections[platform]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelRaceCard;

