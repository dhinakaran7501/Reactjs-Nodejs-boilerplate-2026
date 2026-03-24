import { useEffect, useState } from 'react';
import { router } from '../../routes';

type HeadMeta = { title?: string; icon?: string };

const DEFAULT_TITLE = 'React - Boiler plate';
const DEFAULT_ICON = '/assets/icons/logo.svg';

export default function MetaHeader() {
  const [meta, setMeta] = useState<{ title: string; icon: string }>({
    title: DEFAULT_TITLE,
    icon: DEFAULT_ICON,
  });

  useEffect(() => {
    const compute = () => {
      const matches = router.state?.matches ?? [];
      // deepest route with a handle wins
      for (let i = matches.length - 1; i >= 0; i--) {
        const h = matches[i]?.route?.handle as HeadMeta | undefined;
        if (h && (h.title || h.icon)) {
          return {
            title: h.title ?? DEFAULT_TITLE,
            icon: h.icon ?? DEFAULT_ICON,
          };
        }
      }
      return { title: DEFAULT_TITLE, icon: DEFAULT_ICON };
    };

    setMeta(compute());
    const unsub = router.subscribe?.(() => setMeta(compute()));
    return () => unsub?.();
  }, []);

  const isSvg = meta.icon.endsWith('.svg');
  return (
    <>
      <title>{meta.title}</title>
      <link rel="icon" type={isSvg ? 'image/svg+xml' : 'image/png'} href={meta.icon} />
    </>
  );
}
