'use client';

import { useTheme } from '@/app/components/theme/ThemeProvider';
import { Bee } from '@/app/components/ui/Floral';

// The secret theme-trigger element. Wraps the meadow bee so clicking it
// flips the site between cream and akatsuki themes. Kept as its own tiny
// client component so the Hero section can stay a server component.
export function SecretToggle({ className }: { className?: string }) {
  const { toggleTheme } = useTheme();
  return <Bee onClick={toggleTheme} className={className} />;
}
