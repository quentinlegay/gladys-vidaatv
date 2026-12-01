// -----------------------------------------------------------------------------
// Dashboard widgets (manifest `widgets`, Gladys 5.1+).
//
// `content` builds what the core renders for a widget (declarative components,
// every text in the four languages); `actions` handles the taps on its
// buttons. The state shown is the one the controller already tracks: opening
// a dashboard never wakes the TV up.
// -----------------------------------------------------------------------------

import { WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { KEYS } from './vidaa/protocol.js';

const LABELS = {
  power: { en: 'Power', fr: 'Marche', de: 'Betrieb', es: 'Encendido' },
  on: { en: 'On', fr: 'Allumé', de: 'An', es: 'Encendido' },
  off: { en: 'Off', fr: 'Éteint', de: 'Aus', es: 'Apagado' },
  unknown: { en: 'Unknown', fr: 'Inconnu', de: 'Unbekannt', es: 'Desconocido' },
  volume: { en: 'Volume', fr: 'Volume', de: 'Lautstärke', es: 'Volumen' },
  source: { en: 'Source', fr: 'Source', de: 'Quelle', es: 'Fuente' },
  volumeDown: { en: 'Volume -', fr: 'Volume -', de: 'Leiser', es: 'Volumen -' },
  volumeUp: { en: 'Volume +', fr: 'Volume +', de: 'Lauter', es: 'Volumen +' },
  home: { en: 'Home', fr: 'Accueil', de: 'Startseite', es: 'Inicio' },
  switchedOn: {
    en: 'Turning the TV on',
    fr: 'Allumage du téléviseur',
    de: 'Fernseher wird eingeschaltet',
    es: 'Encendiendo el televisor',
  },
  switchedOff: {
    en: 'Turning the TV off',
    fr: 'Extinction du téléviseur',
    de: 'Fernseher wird ausgeschaltet',
    es: 'Apagando el televisor',
  },
  sent: { en: 'Done', fr: 'Fait', de: 'Erledigt', es: 'Hecho' },
};

const pick = (label, language) => label[language] ?? label.en;

/** Content of the `tv_remote` widget: the state of the TV and four shortcuts. */
export function tvRemoteContent(tv, { language } = {}) {
  const { power, volume, source } = tv.state;
  const powerLabel = power === 1 ? LABELS.on : power === 0 ? LABELS.off : LABELS.unknown;
  const items = [
    {
      label: LABELS.power,
      value: pick(powerLabel, language),
      icon: 'power',
      color: power === 1 ? WIDGET_COLORS.SUCCESS : WIDGET_COLORS.NEUTRAL,
    },
  ];
  if (power === 1 && Number.isFinite(volume)) {
    items.push({ label: LABELS.volume, value: volume, icon: 'volume-2' });
  }
  if (power === 1 && typeof source === 'string') {
    items.push({ label: LABELS.source, value: tv.sourceName(source), icon: 'monitor' });
  }
  return {
    ttl_seconds: 30,
    components: [
      { type: 'status', items },
      {
        type: 'button',
        label: LABELS.power,
        icon: 'power',
        style: 'primary',
        action: { key: 'power' },
      },
      {
        type: 'button',
        label: LABELS.volumeDown,
        icon: 'volume-1',
        action: { key: 'volume_down' },
      },
      { type: 'button', label: LABELS.volumeUp, icon: 'volume-2', action: { key: 'volume_up' } },
      { type: 'button', label: LABELS.home, icon: 'home', action: { key: 'home' } },
    ],
  };
}

export const WIDGETS = {
  tv_remote: {
    content: tvRemoteContent,
    // Resolves the toast message shown after a tap.
    async action(tv, actionKey) {
      if (actionKey === 'power') {
        const turnOn = tv.state.power !== 1;
        await tv.togglePower();
        return turnOn ? LABELS.switchedOn : LABELS.switchedOff;
      }
      const keys = { volume_down: KEYS.VOLUME_DOWN, volume_up: KEYS.VOLUME_UP, home: KEYS.HOME };
      if (!keys[actionKey]) {
        throw new Error(`Unknown widget action "${actionKey}"`);
      }
      await tv.sendKey(keys[actionKey]);
      return LABELS.sent;
    },
  },
};
