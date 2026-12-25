/** Extra classes for parts of the built-in UI, so a host site can apply its own design system. */
export interface PixbeamClassNames {
  /** Centers the tabs and the content. */
  container?: string
  tabs?: string
  tab?: string
  title?: string
  intro?: string
  panel?: string
  panelTitle?: string
  /** Wraps a label and its control. */
  field?: string
  /** Row with the label on the left and the current value on the right. */
  fieldTop?: string
  value?: string
  drop?: string
  input?: string
  range?: string
  check?: string
  actions?: string
  button?: string
  /** Added on top of `button` for the main action. */
  primary?: string
  iconButton?: string
  message?: string
  /** Added on top of `message` when something went wrong. */
  messageBad?: string
  stats?: string
  /** Shown in the preview area before anything is sent. */
  empty?: string
  progress?: string
  sheet?: string
  sheetTitle?: string
  code?: string
}

export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')
