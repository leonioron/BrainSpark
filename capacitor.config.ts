import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.brainspark.app',
  appName: 'BrainSpark',
  webDir: 'dist',
  backgroundColor: '#EFE7A3',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#EFE7A3',
  },
};

export default config;
