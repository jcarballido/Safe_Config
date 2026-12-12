# Demo mode

Demo mode runs the configured viewer without Supabase, the API server, or the
Cloudflare asset worker. All metadata and assets are bundled by Vite.

## Entering demo mode

- Click **Explore demo without signing in** on the login screen. This bypasses
  login for the current browser session and can be exited from the app header.
- Or run a build where demo mode is always on:
  ```bash
  pnpm dev:demo    # local demo dev server
  pnpm build:demo  # static demo build in packages/client/dist
  ```

The always-on mode is enabled by `packages/client/.env.demo`
(`VITE_DEMO_MODE=true`). The demo catalog is lazy-loaded, so normal production
use does not download any demo assets.

## Assets

`demoAssets.ts` is the single source of truth for the demo catalog:

- `demoAssetMetadata` lists the CAD models (`Body`, `Entry`, `Handle`).
- `demoConfigurations` lists every supported combination. `signature` must be
  the three asset IDs in the same sorted order the app uses for lookup.
- `demoImageAssetMetadata` maps rendered images to a configuration.

The bundled files live in `assets/`. To use real assets, drop the files there
and update the imports and metadata. `storageKey` intentionally holds the
bundled URL, which is how demo mode avoids the worker request.

CAD models must expose these node names for the viewer to work:

- `Body_Hinge_Pivot-1`
- `Large_Door_w_Mount`
- `Keypad_Mount_Door-1`
- `Drop_Handle_Mount-1`

The checked-in placeholders can be regenerated with:

```bash
pnpm --filter client exec node scripts/generate-demo-models.mjs
```
