import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSkin, setThemeColor, setFontFamily, setSpacing } from '../../redux/resumeSlice';
import { SKINS, THEME_COLORS } from '../../data/sampleData';
import { Check, Sparkles } from 'lucide-react';

const FONTS = [
  { id: 'Inter', name: 'Inter (Modern Sans)', style: 'font-sans' },
  { id: 'Merriweather', name: 'Merriweather (Classic Serif)', style: 'font-serif' },
  { id: 'Poppins', name: 'Poppins (Geometric Clean)', style: 'font-sans' },
  { id: 'Roboto', name: 'Roboto (Neutral Professional)', style: 'font-sans' },
  { id: 'Playfair Display', name: 'Playfair Display (Executive Editorial)', style: 'font-serif' },
];

export default function SkinSelector() {
  const dispatch = useDispatch();
  const currentSkin = useSelector((state) => state.resume.skin) || 'skin1';
  const currentColor = useSelector((state) => state.resume.themeColor) || '#2563eb';
  const currentFont = useSelector((state) => state.resume.fontFamily) || 'Inter';

  return (
    <div className="space-y-6">
      {/* 1. Skin / Template Picker */}
      <div>
        <div className="border-b border-slate-200 pb-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Select Template Skin</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose from 5 professionally designed templates matching Code360 specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SKINS.map((skin) => {
            const isSelected = currentSkin === skin.id;
            return (
              <div
                key={skin.id}
                onClick={() => dispatch(setSkin(skin.id))}
                className={`p-4 rounded-xl border-2 cursor-pointer transition text-left relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 shadow-sm ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-bold text-sm text-slate-800">{skin.name}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {skin.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{skin.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {isSelected ? 'Active Skin' : 'Click to select'}
                  </span>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Color Theme Palette */}
      <div>
        <div className="border-b border-slate-200 pb-3 mb-3">
          <h3 className="text-sm font-bold text-slate-800">Theme Accent Color</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Customize header accents, bullet icons, and section dividing bars.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 items-center">
          {THEME_COLORS.map((col) => {
            const isSelected = currentColor === col.hex;
            return (
              <button
                key={col.hex}
                onClick={() => dispatch(setThemeColor(col.hex))}
                title={col.name}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition shadow-xs ${
                  isSelected ? 'ring-2 ring-offset-2 ring-slate-800 scale-105' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
              >
                {isSelected && <Check className="w-4 h-4 text-white stroke-[3]" />}
              </button>
            );
          })}

          {/* Custom color picker input */}
          <div className="flex items-center gap-2 pl-3 border-l border-slate-200 ml-1">
            <span className="text-xs font-semibold text-slate-600">Custom:</span>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => dispatch(setThemeColor(e.target.value))}
              className="w-8 h-8 rounded border border-slate-300 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3. Typography & Font Family */}
      <div>
        <div className="border-b border-slate-200 pb-3 mb-3">
          <h3 className="text-sm font-bold text-slate-800">Font Family</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Select typography styling suited for corporate, creative, or tech applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {FONTS.map((font) => (
            <button
              key={font.id}
              onClick={() => dispatch(setFontFamily(font.id))}
              className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition ${
                currentFont === font.id
                  ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              style={{ fontFamily: font.id }}
            >
              {font.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
