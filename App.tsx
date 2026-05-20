import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getHijri } from './src/hijri';

export default function App() {
  const [expanded, setExpanded] = useState(false);
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const hijri = useMemo(() => getHijri(), []);

  const bg = dark ? '#000' : '#fff';
  const fg = dark ? '#fff' : '#111';
  const muted = dark ? '#888' : '#666';
  const circleBg = dark ? '#1a1a1a' : '#111';
  const circleFg = '#fff';

  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Pressable
        onPress={() => setExpanded((v) => !v)}
        accessibilityRole="button"
        accessibilityLabel={`Hijri day ${hijri.day}. Tap to ${expanded ? 'hide' : 'show'} full date.`}
        style={[styles.circle, { backgroundColor: circleBg }]}
      >
        <Text style={[styles.dayNum, { color: circleFg }]}>{hijri.day}</Text>
        <Text style={[styles.monthShort, { color: 'rgba(255,255,255,0.7)' }]}>{hijri.monthName}</Text>
      </Pressable>

      {expanded && (
        <View style={styles.card}>
          <Text style={[styles.weekday, { color: muted }]}>{hijri.weekday}</Text>
          <Text style={[styles.full, { color: fg }]}>{hijri.formattedFull}</Text>
          <Text style={[styles.fullAr, { color: fg }]}>{hijri.formattedFullAr}</Text>
        </View>
      )}
    </View>
  );
}

const CIRCLE = 160;

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNum: { fontSize: 64, fontWeight: '700', lineHeight: 70 },
  monthShort: { fontSize: 14, marginTop: 2 },
  card: { marginTop: 32, alignItems: 'center', gap: 6 },
  weekday: { fontSize: 14, letterSpacing: 1, textTransform: 'uppercase' },
  full: { fontSize: 22, fontWeight: '600' },
  fullAr: { fontSize: 22, fontWeight: '500' },
});
