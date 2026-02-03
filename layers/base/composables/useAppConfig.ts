interface AppConfigData {
  appName: string
  version: string
  description: string
}

export function useAppConfig(): AppConfigData {
  return {
    appName: 'Tal\'s Projects',
    version: '1.0.0',
    description: 'A Nuxt 4 application with PrimeVue and Tailwind CSS',
  }
}
