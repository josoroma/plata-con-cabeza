import { useTheme } from 'next-themes'

export const useThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme()

  const onToggle = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')

  return { onToggle }
}
