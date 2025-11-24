import { LuxCard } from '../components/ui/LuxCard';
import { LuxButton } from '../components/ui/LuxButton';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

const colorPresets = ['#fef3c7', '#f5f5f0', '#d1fae5', '#e0e7ff'];

const SettingsPage = () => {
  const { mode, setMode } = useTheme();
  const [motion, setMotion] = useState(0.8);

  return (
    <div className="space-y-10">
      <header>
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Settings</p>
        <h2 className="text-3xl font-light">Personal Atemporal Luxury</h2>
      </header>
      <LuxCard>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Theme</p>
            <h3 className="text-2xl font-light">{mode === 'lux-dark' ? 'Luxury Dark' : 'Premium White'}</h3>
          </div>
          <div className="flex gap-4">
            <LuxButton variant={mode === 'lux-dark' ? 'primary' : 'ghost'} onClick={() => setMode('lux-dark')}>
              Lux Dark
            </LuxButton>
            <LuxButton variant={mode === 'premium-white' ? 'primary' : 'ghost'} onClick={() => setMode('premium-white')}>
              White
            </LuxButton>
          </div>
        </div>
      </LuxCard>
      <LuxCard>
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Motion Intensity</p>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={motion}
              onChange={(event) => setMotion(Number(event.target.value))}
              className="w-full"
            />
            <p className="text-xs text-white/50 mt-2">Current: {(motion * 100).toFixed(0)}%</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Note Color Presets</p>
            <div className="flex gap-3 mt-3">
              {colorPresets.map((preset) => (
                <button
                  key={preset}
                  className="w-10 h-10 rounded-2xl border border-white/10"
                  style={{ background: preset }}
                />
              ))}
            </div>
          </div>
        </div>
      </LuxCard>
      <LuxCard>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Data Export</p>
            <p className="text-white/60">Download encrypted JSON of your workspace.</p>
          </div>
          <LuxButton variant="ghost">Export .json</LuxButton>
        </div>
      </LuxCard>
    </div>
  );
};

export default SettingsPage;
