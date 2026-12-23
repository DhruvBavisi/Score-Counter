import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dhruvbavisi.gametracker',
  appName: 'GameTracker',
  webDir: 'dist',
  backgroundColor: '#040814',
  android: {
    backgroundColor: '#040814',
    allowMixedContent: false,
  },
};

export default config;
