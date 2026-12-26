import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wedflow.app',
  appName: 'WedFlow',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    FirebaseAuthentication: {
      skipNativeAuth: true,
      providers: ["google.com"]
    }
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
