import { useApp } from '@/store/app';
import { useTheme } from '@/theme/ThemeProvider';
import { Pressable, Text, View } from 'react-native';

export default function Index() {
  const { dark } = useTheme();
  const setTheme = useApp((s) => s.setTheme);
  return (
    <View className="bg-bg flex-1 items-center justify-center gap-4 px-6">
      <Text className="text-text-1 text-3xl font-bold">Kerb</Text>
      <Text className="text-text-3 text-base">Built from an empty folder</Text>
      <View className="flex-row gap-2">
        <View className="bg-accent h-12 w-12 rounded-2xl"></View>
        <View className="bg-surface-3 h-12 w-12 rounded-2xl"></View>
        <View className="bg-inv h-12 w-12 rounded-2xl"></View>
      </View>
      <Pressable className="bg-inv rounded-full px-5 py-3" onPress={() => setTheme(dark ? 'light' : 'dark')}>
        <Text className="text-inv-ink font-bold">{dark ? 'Light mode' : 'Dark mode'}</Text>
      </Pressable>
    </View>
  );
}
