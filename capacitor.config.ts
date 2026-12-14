import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.brainspark.app',
  appName: 'BrainSpark',
  webDir: 'dist',
  backgroundColor: '#CED8E4',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#CED8E4',
  },
};

export default config;
