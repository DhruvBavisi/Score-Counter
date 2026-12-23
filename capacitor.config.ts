import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dhruvbavisi.gametracker',
  appName: 'GameTracker',
  webDir: 'dist',
  backgroundColor: '#08110E',
  android: {
    backgroundColor: '#08110E',
    allowMixedContent: false,
  },
};

export default config;
