import { View } from 'react-native';
import { Card } from '@/components/Card';
import { Meter } from '@/components/Meter';
import { Screen } from '@/components/Screen';
import { Empty, ErrorState, Loading } from '@/components/States';
import { Txt } from '@/components/Txt';
import { useToday } from '@/data/useToday';
import { space } from '@/theme/tokens';

export default function TodayScreen() {
  const { state, reload } = useToday();
  if (state.status === 'loading') return <Screen title="Today"><Loading label="Loading today" /></Screen>;
  if (state.status === 'error') return <Screen title="Today"><ErrorState message={state.message} onRetry={reload} /></Screen>;
  const t = state.data;
  return (
    <Screen eyebrow={t.dateLabel} title={t.dayName} subtitle={`${t.isRest ? 'Rest' : 'Training'} day, ${t.target.kcal.toLocaleString()} kcal`}>
      {t.problems.length ? <ErrorState message="Part of your saved data is damaged. Everything else loaded." /> : null}
      <View style={{ flexDirection: 'row', gap: space.md }}>
        <Card style={{ flex: 1 }}>
          <Txt variant="label" tone="mid">Protein left</Txt>
          <Txt variant="hero">{t.proteinLeft}<Txt variant="heading" tone="mid">g</Txt></Txt>
          <Meter value={t.eaten.p} max={t.target.p} label="Protein eaten" />
          <Txt variant="caption" tone="mid">{t.eaten.p} of {t.target.p}g eaten</Txt>
        </Card>
        <Card style={{ flex: 1 }}>
          <Txt variant="label" tone="mid">Calories left</Txt>
          <Txt variant="hero">{t.kcalLeft.toLocaleString()}</Txt>
          <Meter value={t.kcal} max={t.target.kcal} label="Calories eaten" />
          <Txt variant="caption" tone="mid">{t.kcal.toLocaleString()} eaten</Txt>
        </Card>
      </View>
      <Card>
        <Txt variant="label" tone="mid">Training</Txt>
        <Txt variant="heading">{t.workout.n}</Txt>
        <Txt tone="mid">{t.workout.s}</Txt>
        {t.workout.isRestDay ? null : <Txt variant="label" tone={t.workout.trained ? 'sand' : 'mid'}>{t.workout.trained ? 'Logged today' : 'Not logged yet'}</Txt>}
      </Card>
      <Card>
        <Txt variant="label" tone="mid">Last weigh-in</Txt>
        {t.lastWeight ? <Txt variant="heading">{t.lastWeight.w} lb<Txt tone="mid"> on {t.lastWeight.d}</Txt></Txt> : <Txt tone="mid">No weigh-ins yet. Log one to start your trend.</Txt>}
      </Card>
      {t.meals.length ? (
        <Card>
          <Txt variant="label" tone="mid">Eaten today</Txt>
          {t.meals.map((m, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Txt>{m.name}</Txt>
              <Txt tone="mid">{m.p}P {m.c}C {m.f}F</Txt>
            </View>
          ))}
        </Card>
      ) : (
        <Empty title="No meals logged yet" body="Meals you log today show up here." />
      )}
    </Screen>
  );
}
