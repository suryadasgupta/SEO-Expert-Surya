import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { EXPERIENCE_PERIOD, PERSON_NAME } from '../lib/constants';

interface PortraitCardProps {
  variant?: 'hero' | 'about';
}

export function PortraitCard({ variant = 'hero' }: PortraitCardProps) {
  const { portraitSetting, isAdmin } = useSiteData();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [portraitSetting.imageData]);

  const isDark = variant === 'hero';

  return (
    <div
      className={`relative rounded-xl overflow-hidden border ${
        isDark
          ? 'bg-slate-900 border-slate-800'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      {!imgFailed && portraitSetting.imageData ? (
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={portraitSetting.imageData}
            alt={portraitSetting.altText || `${PERSON_NAME} — SEO Expert Surya`}
            referrerPolicy="no-referrer"
            loading={variant === 'hero' ? 'eager' : 'lazy'}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        </div>
      ) : (
        <div
          className={`aspect-[4/5] w-full flex flex-col justify-between p-6 sm:p-8 ${
            isDark
              ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-100'
              : 'bg-gradient-to-br from-slate-100 via-white to-slate-100 text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono tracking-tight text-slate-400">
            <span>SEO EXPERT SURYA</span>
            <span>{EXPERIENCE_PERIOD}</span>
          </div>

          <div className="my-auto py-8 flex flex-col items-center text-center">
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center font-display text-2xl font-bold tracking-tight border mb-5 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-white border-slate-200 text-slate-950'
              }`}
            >
              SKD
            </div>
            <p className="font-display text-lg font-semibold">{PERSON_NAME}</p>
            <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Technical SEO · Local SEO · AEO · GEO
            </p>
            {isAdmin && (
              <Link
                to="/admin"
                className="mt-4 inline-flex items-center px-3.5 py-2 text-xs font-medium bg-blue-700 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Upload Professional Portrait in Admin
              </Link>
            )}
          </div>

          <div
            className={`pt-4 border-t text-xs flex items-center justify-between ${
              isDark
                ? 'border-slate-800 text-slate-400'
                : 'border-slate-200 text-slate-500'
            }`}
          >
            <span>Induji Technologies</span>
            <span>India · UK · International</span>
          </div>
        </div>
      )}

      {/* Clean caption strip below portrait without obscuring face */}
      {!imgFailed && portraitSetting.imageData && (
        <div
          className={`px-5 py-3.5 border-t flex items-center justify-between gap-4 text-xs ${
            isDark
              ? 'bg-slate-900/95 border-slate-800 text-slate-300'
              : 'bg-white border-slate-200 text-slate-600'
          }`}
        >
          <span className="font-medium text-inherit">{PERSON_NAME}</span>
          <span className="font-mono tabular-nums text-slate-400">{EXPERIENCE_PERIOD}</span>
        </div>
      )}
    </div>
  );
}
