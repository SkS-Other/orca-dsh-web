const en = {
  refresh: 'Refresh',
  noWorkspace: 'No active Orca project',
  loading: 'Loading profiles…',
  noProfiles: 'No profiles found',
  noProfilesHint: 'Add a directory with a package.json to $DSH_HOME/profiles.',
  running: 'running',
  stopped: 'stopped',
  openTooltip: 'Open {name}',
  open: 'Open',
  opening: 'Opening…',
  stopTooltip: 'Stop {name}',
  stopping: 'Stopping {name}',
  stopAll: 'Stop all',
  stoppingAll: 'Stopping…',
  tmuxMissing: 'tmux was not found; install tmux',
  startFailed: 'DSH Web did not start: {detail}',
  exited: 'DSH Web exited: {detail}',
  seeAttach: 'see tmux attach -t {session}',
  urlTimeout: 'DSH Web did not print a URL within 120 seconds; tmux attach -t {session}',
  localOnly: 'DSH Web over tmux works only on the local host',
  profileMissing: 'DSH profile not found: {profile}',
  opened: 'DSH {profile} is open: {origin}',
  stoppedProject: 'DSH stopped ({workspace}, hosts: {count})',
  alreadyStopped: 'DSH is already stopped',
  stoppedProfile: 'DSH {profile} stopped',
  alreadyStoppedProfile: 'DSH {profile} is already stopped',
  stoppedAll: 'DSH stopped, hosts: {count}',
  panelOpened: 'The DSH panel is open',
  statusNoWorkspace: 'DSH: no active project',
  statusLocalOnly: 'DSH: tmux only on the local host',
  statusRunning: 'DSH: {profiles} ({workspace})',
  statusIdle: 'DSH: no profiles running ({workspace})'
} as const

type Key = keyof typeof en

const ru: Record<Key, string> = {
  refresh: 'Обновить',
  noWorkspace: 'Нет активного проекта Orca',
  loading: 'Загружаю профили…',
  noProfiles: 'Профили не найдены',
  noProfilesHint: 'Добавь каталог с package.json в $DSH_HOME/profiles.',
  running: 'запущен',
  stopped: 'остановлен',
  openTooltip: 'Открыть {name}',
  open: 'Открыть',
  opening: 'Открываю…',
  stopTooltip: 'Остановить {name}',
  stopping: 'Останавливаю {name}',
  stopAll: 'Остановить все',
  stoppingAll: 'Останавливаю…',
  tmuxMissing: 'tmux не найден; установи tmux',
  startFailed: 'DSH Web не запустился: {detail}',
  exited: 'DSH Web завершился: {detail}',
  seeAttach: 'смотри tmux attach -t {session}',
  urlTimeout: 'DSH Web не напечатал URL за 120 секунд; tmux attach -t {session}',
  localOnly: 'DSH Web через tmux работает только на локальном хосте',
  profileMissing: 'Профиль DSH не найден: {profile}',
  opened: 'DSH {profile} открыт: {origin}',
  stoppedProject: 'DSH остановлен ({workspace}, серверов: {count})',
  alreadyStopped: 'DSH уже остановлен',
  stoppedProfile: 'DSH {profile} остановлен',
  alreadyStoppedProfile: 'DSH {profile} уже остановлен',
  stoppedAll: 'DSH остановлен, серверов: {count}',
  panelOpened: 'Панель DSH открыта',
  statusNoWorkspace: 'DSH: нет активного проекта',
  statusLocalOnly: 'DSH: tmux только на локальном хосте',
  statusRunning: 'DSH: {profiles} ({workspace})',
  statusIdle: 'DSH: профили не запущены ({workspace})'
}

export type Locale = 'en' | 'ru'

const dictionaries: Record<Locale, Record<Key, string>> = { en, ru }

export function localeOf(value: string | null | undefined): Locale {
  return /^ru\b/i.test(String(value ?? '')) ? 'ru' : 'en'
}

export function t(locale: Locale, key: Key, vars?: Record<string, string | number>): string {
  const text = dictionaries[locale]?.[key] ?? dictionaries.en[key]
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''))
}
