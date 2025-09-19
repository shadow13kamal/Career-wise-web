'use client';

import { PolarGrid, PolarAngleAxis, Radar, RadarChart, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { SkillsAnalysis } from '@/lib/types';

interface SkillsChartProps {
  data: SkillsAnalysis;
}

export function SkillsChart({ data }: SkillsChartProps) {
  const chartData = data.marketDemand.map((marketSkill, index) => ({
    subject: marketSkill.subject,
    market: marketSkill.value,
    user: data.userSkills[index]?.value || 0,
  }));

  const chartConfig = {
    user: {
      label: 'Your Skills',
      color: 'hsl(var(--primary))',
    },
    market: {
      label: 'Market Demand',
      color: 'hsl(var(--accent))',
    },
  };

  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[400px]">
      <RadarChart data={chartData}>
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <PolarAngleAxis dataKey="subject" />
        <PolarGrid />
        <Radar
          name="Your Skills"
          dataKey="user"
          fill="var(--color-user)"
          fillOpacity={0.6}
          stroke="var(--color-user)"
        />
        <Radar
          name="Market Demand"
          dataKey="market"
          fill="var(--color-market)"
          fillOpacity={0.6}
          stroke="var(--color-market)"
        />
        <Legend />
      </RadarChart>
    </ChartContainer>
  );
}
