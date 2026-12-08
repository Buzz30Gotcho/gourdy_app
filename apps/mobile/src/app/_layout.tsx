import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

import { migrate } from '@/db/migrate';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          primary: theme.primary,
          background: theme.background,
          card: theme.surface,
          text: theme.text,
          border: theme.border,
        },
      }}>
      <StatusBar style="auto" />
      <SQLiteProvider databaseName="gourdy.db" onInit={migrate}>
        <NativeTabs
          backgroundColor={theme.surface}
          indicatorColor={theme.primarySoft}
          iconColor={{ default: theme.textSecondary, selected: theme.primary }}
          labelStyle={{
            default: { color: theme.textSecondary },
            selected: { color: theme.primary },
          }}>
          <NativeTabs.Trigger name="index">
            <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="drop.fill" md="water_drop" />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="semaine">
            <NativeTabs.Trigger.Label>Semaine</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="chart.bar.fill" md="bar_chart" />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="gourde">
            <NativeTabs.Trigger.Label>Gourde</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="waterbottle.fill" md="water_bottle" />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="reglages">
            <NativeTabs.Trigger.Label>Réglages</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
          </NativeTabs.Trigger>
        </NativeTabs>
      </SQLiteProvider>
    </ThemeProvider>
  );
}
