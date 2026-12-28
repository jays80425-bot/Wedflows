import type { ComponentType } from 'react';

type StartupFailure = { source: string; message: string; stack?: string };

function showStartupFailure(failure: StartupFailure): void {
  console.error('[WedFlow startup failure]', failure);
  const root = document.getElementById('root') || document.body.appendChild(document.createElement('div'));
  root.id = 'root';
  root.replaceChildren();

  const page = document.createElement('main');
  page.style.cssText = 'min-height:100vh;box-sizing:border-box;padding:28px;background:#f8f6f2;color:#25352d;font-family:system-ui;display:flex;align-items:center;justify-content:center';
  const card = document.createElement('section');
  card.style.cssText = 'width:100%;max-width:560px;background:#fff;border:1px solid #e5e1d8;border-radius:18px;padding:24px;box-sizing:border-box;box-shadow:0 8px 30px #25352d12';
  const label = document.createElement('div');
  label.textContent = 'WEDFLOW · STARTUP DIAGNOSTIC';
  label.style.cssText = 'font-size:11px;letter-spacing:1.4px;font-weight:700;color:#9b705d;margin-bottom:14px';
  const title = document.createElement('h1');
  title.textContent = 'WedFlow could not start';
  title.style.cssText = 'font-size:23px;margin:0 0 12px';
  const message = document.createElement('p');
  message.textContent = failure.source + ': ' + failure.message;
  message.style.cssText = 'font-size:14px;line-height:1.55;overflow-wrap:anywhere';
  card.append(label, title, message);
  if (failure.stack) {
    const details = document.createElement('pre');
    details.textContent = failure.stack;
    details.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;max-height:240px;overflow:auto;background:#f2f0eb;padding:12px;border-radius:10px;font-size:11px';
    card.append(details);
  }
  const reload = document.createElement('button');
  reload.textContent = 'Reload app';
  reload.style.cssText = 'width:100%;padding:14px;border:0;border-radius:10px;background:#354c3d;color:white;font-weight:700';
  reload.onclick = () => location.reload();
  card.append(reload);
  page.append(card);
  root.append(page);

  void import('@capacitor/splash-screen')
    .then(({ SplashScreen }) => SplashScreen.hide())
    .catch(() => undefined);
}

function describeError(error: unknown): { message: string; stack?: string } {
  if (error instanceof Error) return { message: error.message || error.name, stack: error.stack };
  return { message: typeof error === 'string' ? error : String(error) };
}

window.addEventListener('error', event => {
  const root = document.getElementById('root');
  if (!root || root.childElementCount === 0) {
    const e = describeError(event.error || event.message);
    showStartupFailure({ source: 'JavaScript error', ...e });
  }
});

window.addEventListener('unhandledrejection', event => {
  const root = document.getElementById('root');
  if (!root || root.childElementCount === 0) {
    const e = describeError(event.reason);
    showStartupFailure({ source: 'Unhandled promise rejection', ...e });
  }
});

async function bootstrap(): Promise<void> {
  try {
    const [{ Capacitor }, React, ReactDOM, appModule] = await Promise.all([
      import('@capacitor/core'),
      import('react'),
      import('react-dom/client'),
      import('./App')
    ]);
    await import('./styles.css');
    if (Capacitor.isNativePlatform()) {
      try {
        const { SplashScreen } = await import('@capacitor/splash-screen');
        await SplashScreen.hide();
      } catch (error) {
        console.warn('[WedFlow] Splash screen plugin unavailable', error);
      }
    }
    const App = appModule.default as ComponentType;
    const rootElement = document.getElementById('root');
    if (!rootElement) throw new Error('Missing #root element in index.html');
    ReactDOM.createRoot(rootElement).render(React.createElement(App));
  } catch (error) {
    showStartupFailure({ source: 'Module loading / app initialization', ...describeError(error) });
  }
}

void bootstrap();
