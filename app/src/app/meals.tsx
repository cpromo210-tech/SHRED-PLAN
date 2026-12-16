import { useState } from 'react';
import { Screen } from '@/components/Screen';
import { Segmented } from '@/components/Segmented';
import { Empty } from '@/components/States';

const SECTIONS = ['Plan', 'Recipes', 'Bank', 'Prep', 'Targets'] as const;

// shortcut: placeholder until this tab's content moves over in Phase 2; the live v5 app still has it all.
export default function MealsScreen() {
  const [sec, setSec] = useState<(typeof SECTIONS)[number]>(SECTIONS[0]);
  return (
    <Screen title="Meals" subtitle="One batch meal a week">
      <Segmented items={SECTIONS} value={sec} onChange={setSec} />
      <Empty title={sec} body="This section moves over from v5 in the next phase." />
    </Screen>
  );
}
