import { useEffect } from 'react';
import { installRiftloomExtensions } from './leagues';

export default function App() {
  useEffect(() => {
    installRiftloomExtensions();
    if (window.__riftloomBooted) return;
    window.__riftloomBooted = true;

    const script = document.createElement('script');
    script.src = '/riftloom-core.js';
    script.async = false;
    document.body.appendChild(script);
  }, []);

  return (
    <div id="app" className="side">
      <div id="stage">
        <canvas id="gl" />
        <canvas id="ov" />
        <canvas id="mini" width={344} height={344} />
      </div>
      <div id="grip" />
      <div id="side" />
    </div>
  );
}
