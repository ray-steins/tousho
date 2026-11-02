import { CircleAlert, CircleCheck, LucideIcon, OctagonAlert, TriangleAlert } from "lucide-react";

export type UISemanticStates = 'neutral' | 'success' | 'warning' | 'error';

export const StateIcons: Record<UISemanticStates, LucideIcon> = {
  neutral: CircleAlert,
  success: CircleCheck,
  warning: OctagonAlert,
  error: TriangleAlert
}
export const StateAccents: Record<UISemanticStates, string> = {
  neutral: 'var(--color-mute-half)',
  success: 'var(--color-semantic-success)',
  warning: 'var(--color-semantic-warning)',
  error: 'var(--color-semantic-danger)'
}