import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, AlertTriangle, Download, Smartphone } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { useGame } from '@/contexts/GameContext';
import { FallingCardsBackground } from '@/components/FallingCardsBackground';
import { toast } from 'sonner';

const APK_DOWNLOAD_URL =
  'https://github.com/DhruvBavisi/Score_Counter/releases/latest/download/GameTracker.apk';
const RELEASES_URL =
  'https://github.com/DhruvBavisi/Score_Counter/releases/latest';

export default function Settings() {
  const navigate = useNavigate();
  const { clearAllData, players, games } = useGame();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClearData = () => {
    clearAllData();
    setShowConfirm(false);
    toast.success('All data cleared!');
  };

  return (
    <div className="relative min-h-screen safe-top safe-bottom overflow-x-clip">
      <FallingCardsBackground />
      {/* Header */}
      <header className="relative z-20 p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full liquid-pill transition-transform active:scale-95"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="font-display text-lg font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground">Preferences & data</p>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 p-6 page-enter">
        <div className="space-y-6">
          {/* Theme removed */}

          {/* Data Stats */}
          <div className="glass-card p-4">
            <h3 className="font-semibold text-foreground mb-4">Data Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-secondary">
                <p className="text-3xl font-display font-bold text-primary">{players.length}</p>
                <p className="text-sm text-muted-foreground">Players</p>
              </div>
              <div className="p-4 rounded-xl bg-secondary">
                <p className="text-3xl font-display font-bold text-accent">{games.length}</p>
                <p className="text-sm text-muted-foreground">Games</p>
              </div>
            </div>
          </div>

          {/* Android App Download (Web only) */}
          {!Capacitor.isNativePlatform() && (
            <div className="glass-card p-4 border-primary/30">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl overflow-hidden border border-primary/30 shrink-0">
                  <img
                    src="/icon-192.png"
                    alt="GameTracker icon"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-primary" />
                    Android App
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Download the latest APK built via GitHub Actions and install it directly on your Android phone.
                  </p>
                </div>
              </div>
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 shadow-glow hover:opacity-95 active:scale-[0.98] transition-all"
              >
                <Download className="w-5 h-5" />
                Download APK
              </a>
              <p className="text-[11px] text-muted-foreground text-center mt-2">
                Allow &ldquo;Install unknown apps&rdquo; if prompted.{' '}
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2"
                >
                  Release notes
                </a>
              </p>
            </div>
          )}

          {/* Danger Zone */}
          <div className="glass-card p-4 border-destructive/30">
            <h3 className="font-semibold text-destructive mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </h3>
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full py-3 rounded-xl bg-destructive/20 text-destructive flex items-center justify-center gap-2 hover:bg-destructive/30 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              Clear All Data
            </button>
          </div>

          {/* Version */}
          <div className="text-center text-sm text-muted-foreground pt-8">
            <p>GameTracker v1.0</p>
            <p>Made with ❤️</p>
          </div>
        </div>
      </main>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-6 max-w-sm w-full animate-scale-in">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-2">
              Clear All Data?
            </h2>
            <p className="text-muted-foreground text-center mb-6">
              This will permanently delete all players and game history. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-secondary text-foreground font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleClearData}
                className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground font-semibold"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
