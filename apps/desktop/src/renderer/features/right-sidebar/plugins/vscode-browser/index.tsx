import { Code2 } from 'lucide-react';
import type { TFunction } from 'i18next';
import { lazy } from 'react';

import { normalizePersistableFavicon } from '../../../../../shared/faviconPersistence';
import { registerTabKind } from '../../registry';
import type { TabKindPlugin } from '../../types';
import { WebBrowserTabPillIcon, type WebBrowserState } from '../web-browser';

const BrowserTabBody = lazy(() =>
  import('../web-browser/BrowserTabBody').then((module) => ({ default: module.BrowserTabBody })),
);

const VSCODE_URL = 'https://vscode.dev/';

const DEFAULT_STATE: WebBrowserState = {
  url: VSCODE_URL,
  title: '',
  favicon: null,
  isAudible: false,
};

function VscodeTabPillTitle({
  state,
  t,
}: {
  state: WebBrowserState;
  t: TFunction;
}) {
  if (state.title) return <>{state.title}</>;
  return <>{t('rightSidebar.tabs.kinds.vscodeBrowser')}</>;
}

const plugin: TabKindPlugin<WebBrowserState> = {
  kind: 'vscode-browser',
  menu: {
    kind: 'vscode-browser',
    labelKey: 'rightSidebar.tabs.kinds.vscodeBrowser',
    descriptionKey: 'rightSidebar.tabs.descriptions.vscodeBrowser',
    icon: Code2,
    order: 21,
    enabled: true,
  },
  TabPillTitle: VscodeTabPillTitle,
  TabPillIcon: WebBrowserTabPillIcon,
  TabBody: BrowserTabBody,
  defaultState: () => ({ ...DEFAULT_STATE }),
  hydrateState: (raw): WebBrowserState => {
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_STATE };
    const obj = raw as Record<string, unknown>;
    const url = typeof obj.url === 'string' ? obj.url : DEFAULT_STATE.url;
    const title = typeof obj.title === 'string' ? obj.title : DEFAULT_STATE.title;
    const favicon =
      typeof obj.favicon === 'string'
        ? normalizePersistableFavicon(obj.favicon)
        : obj.favicon === null
        ? null
        : DEFAULT_STATE.favicon;
    return { url, title, favicon, isAudible: false };
  },
};

registerTabKind(plugin as unknown as TabKindPlugin, import.meta.hot);
