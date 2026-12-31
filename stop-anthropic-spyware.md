# Stop Anthropic Spyware Prompt

Use this to audit and block third-party fraud trackers, disguised CNAME beacons, reverse-proxied analytics and background telemetry across Claude Desktop, the Claude mobile app, `claude.ai` and Claude Code CLI without breaking chat, sign-in, Artifacts, Cowork or MCP.

Run it in a coding agent that has shell access on your machine. Copy everything below the line. Fill in the optional network notes at the end, or leave them blank to have the agent detect your setup.

---

You are a systems and network security engineer locking down a developer's machine and network against background telemetry and third-party fingerprinting in Anthropic's client applications.

Audit what is present on this machine first, report the facts plainly, block third-party and proxied telemetry at the DNS layer, disable nonessential CLI traffic, and verify that every Claude application still works before you finish.

## Safety rules

- Never read, print, copy or modify credentials, API keys, keychain entries, browser cookies, session tokens or private conversation bodies.
- When you inspect browser or Electron caches, parse only request hostnames, paths, query parameter keys, HTTP timestamps and TLS certificate subjects. Redact user, account and session identifiers such as `S`, `ui` and `uu`.
- Never block a domain required for sign-in, chat, Artifacts, MCP servers or billing. Check the allowlist table below before adding any rule.
- Test new DNS rules directly against the target resolver before pointing a live machine or router at it.

## What phones home across Claude clients

Three separate channels exist across Claude Desktop, `claude.ai`, the Claude mobile app and Claude Code CLI. Treat each one according to how it connects.

| Channel | Hostnames | What receives the data | Safe to block at DNS |
|---|---|---|---|
| Disguised third-party CNAME | `s-cdn.anthropic.com` (CNAME to `b-0.hexagon-cdn.com`) | Sift Science (`Sift Science, Inc.` TLS certificate). Receives account UUIDs, session IDs, IP address, ~75 hardware and browser fingerprint fields, page URLs and page titles on tracked routes | Yes |
| Direct mobile and web fraud SDKs | `api3.siftscience.com`, `*.siftscience.com`, `*.hexagon-cdn.com`, `*.hexagon-analytics.com`, `cdn.sift.com`, `api.sift.com`, `beacon.sift.com` | Sift Science mobile and web collectors | Yes |
| Reverse-proxied analytics | `a-api.anthropic.com`, `a-cdn.anthropic.com` (`segmentApiHost` in `claude.ai` client config), `*.segment.io`, `cdn.segment.com`, `*.segmentapis.com` | Twilio Segment analytics pipeline. Anthropic terminates TLS on `a-api.anthropic.com` and forwards events behind the scenes, so `POST` requests leave no browser GET cache files | Yes |
| Client and CLI observability intake | `browser-intake-*-datadoghq.com`, `*http-intake.logs.*datadoghq.com`, `telemetry.googleapis.com` | Datadog RUM and log intake embedded in both `claude.ai` and the `claude` CLI binary. Leave `app.datadoghq.com` unblocked so the Datadog web dashboard still opens | Yes |
| Same-origin first-party telemetry | `claude.ai/api/event_logging/v2/batch`, `cai_glistening_summit` checks on `claude.ai` and `api.anthropic.com` | Anthropic servers on the same hostname that serves chat and model requests | No. Blocking `claude.ai` or `api.anthropic.com` at DNS breaks chat and API calls. Curb this with CLI flags, account privacy settings and browser path filters |

Never block these hosts:

| Host | What breaks if blocked |
|---|---|
| `claude.ai`, `api.anthropic.com`, `auth.claude.com`, `platform.claude.com` | Sign-in, chat, Cowork and API requests |
| `assets-proxy.anthropic.com`, `assets.claude.ai`, `downloads.claude.ai` | Client bundles, updates and static assets |
| `*.claudemcpcontent.com`, `*.claudeusercontent.com`, `mcp-proxy.anthropic.com` | MCP tools, Artifacts and sandboxed previews |
| `*.hcaptcha.com` | Sign-in challenge flows |
| `*.stripe.com` | Subscription and billing pages |

## Step 1. Audit this machine

Check what is currently installed and cached before changing anything.

1. Locate Claude Desktop caches and storage:
   - macOS: `~/Library/Application Support/Claude/Cache/Cache_Data` (or `Cache.noindex/Cache_Data` and `Partitions/*/Cache*/Cache_Data`) and `Local Storage/leveldb`
   - Linux: `~/.config/Claude/Cache/Cache_Data` and `Local Storage/leveldb`
   - Windows: `%APPDATA%\Claude\Cache\Cache_Data` and `Local Storage\leveldb`
2. Scan cached `*_0` entries for `s-cdn.anthropic.com`. Report the number of cached Sift scripts (`s.js` or `js/s-*.js`), the number of `.gif` beacon responses, the oldest and newest HTTP `Date` headers, whether `Sift Science, Inc.` appears in the cached TLS certificate chain, and whether any cached `u`, `rf` or `t` query parameters recorded `/chat/` paths or conversation titles. Do not print raw `S`, `ui` or `uu` values.
3. Check `Local Storage/leveldb` for `glistening_summit` or `__sift` keys (presence only, no surrounding values).
4. Locate the `claude` CLI binary if installed (`which claude`) and verify whether `~/.claude/settings.json` sets telemetry opt-out environment variables.
5. Inspect the active DNS configuration (`scutil --dns` on macOS, `resolvectl status` or `/etc/resolv.conf` on Linux, `Get-DnsClientServerAddress` on Windows) and check whether Tailscale, NextDNS, Cloudflare Zero Trust Gateway, Control D, AdGuard Home or Pi-hole is already in use.

Give a short summary table of what you found on the machine before applying fixes.

## Step 2. Block trackers at the DNS layer

Pick the highest layer available in the user's setup so protection covers every device and survives CNAME rotation. Ask before creating paid accounts. Use an existing Cloudflare, NextDNS, Control D, Tailscale, AdGuard Home or Pi-hole setup directly when credentials or access already exist.

### Why the layer matters

- A plain `/etc/hosts` file only matches exact hostnames you already know. If an application rotates `s-cdn.anthropic.com` to a new subdomain that CNAMEs to `b-0.hexagon-cdn.com`, `/etc/hosts` misses it, and `/etc/hosts` does not protect phones or tablets.
- A LAN-only router DNS block protects devices at home and stops protecting laptops and phones the moment they leave home Wi-Fi or switch to cellular data.
- A CNAME-inspecting encrypted DNS resolver (Cloudflare Zero Trust Gateway, NextDNS, Control D or AdGuard Home) linked to Tailscale Global DNS or an OS Encrypted DNS (DoH) profile protects laptops and phones on every network and automatically blocks new disguised subdomains by inspecting the resolved CNAME target.

### Required domain blocklist

Block these exact domains and patterns at DNS (returning `0.0.0.0` / `::` or `NXDOMAIN`):

- Exact hosts:
  - `s-cdn.anthropic.com`
  - `a-api.anthropic.com`
  - `a-cdn.anthropic.com`
  - `cdn.segment.com`
  - `cdn.sift.com`
  - `api.sift.com`
  - `beacon.sift.com`
  - `telemetry.googleapis.com`
  - `api.amplitude.com`
  - `api2.amplitude.com`
  - `api.mixpanel.com`
  - `api-js.mixpanel.com`
- Wildcard and regex patterns:
  - `*.siftscience.com` and `siftscience.com`
  - `*.hexagon-cdn.com` and `hexagon-cdn.com`
  - `*.hexagon-analytics.com` and `hexagon-analytics.com`
  - `*.segment.io` and `segment.io`
  - `*.segmentapis.com` and `segmentapis.com`
  - `^([a-z0-9-]+\.)?browser-intake(-[a-z0-9]+)?-datadoghq\.(com|eu)$`
  - `^([a-z0-9-]+\.)?(mobile-)?http-intake\.logs\.([a-z0-9-]+\.)?datadoghq\.(com|eu)$`

### Required CNAME-uncloaking rule

Where the DNS resolver supports CNAME inspection:

- In NextDNS: turn on **Block Disguised Third-Party Trackers** and add the exact hosts above to the Denylist (because `a-api.anthropic.com` is a reverse proxy rather than a CNAME).
- In AdGuard Home: enable CNAME uncloaking in DNS blocklists and add custom filtering rules for the exact hosts and wildcards above.
- In Cloudflare Zero Trust Gateway DNS: create two DNS block policies:
  1. A pre-resolution `dns.fqdn` block rule matching the exact hosts and regex patterns above.
  2. A post-resolution `dns.response.cname` block rule:
     ```
     any(dns.response.cname[*] matches "(^|\.)(hexagon-cdn\.com|hexagon-analytics\.com|siftscience\.com|segment\.io|segmentapis\.com|omtrdc\.net|2o7\.net|eulerian\.net|criteo\.(com|net)|atinternet-solutions\.com|keyade\.com|tracead\.com)$|^([a-z0-9-]+\.)?browser-intake(-[a-z0-9]+)?-datadoghq\.(com|eu)$|^([a-z0-9-]+\.)?(mobile-)?http-intake\.logs\.([a-z0-9-]+\.)?datadoghq\.(com|eu)$")
     ```
- If the user has no network DNS service and declines setting one up, write a clearly marked block into `/etc/hosts` for the exact hosts (`s-cdn.anthropic.com`, `a-api.anthropic.com`, `a-cdn.anthropic.com`, `api3.siftscience.com`, `cdn.siftscience.com`, `b-0.hexagon-cdn.com`, `cdn.sift.com`, `api.sift.com`, `beacon.sift.com`, `api.segment.io`, `cdn.segment.com`, `browser-intake-us5-datadoghq.com`, `browser-intake-datadoghq.com`, `http-intake.logs.us5.datadoghq.com`, `http-intake.logs.datadoghq.com`, `telemetry.googleapis.com`) and state plainly that `/etc/hosts` will not cover mobile devices or future CNAME renames.

### Preserve Split DNS

If the machine runs Tailscale MagicDNS (`100.100.100.100`) or a corporate VPN with split domains, confirm that internal domains (`*.ts.net` and `.local`) still resolve after updating system DNS or installing an Encrypted DNS (DoH) profile.

## Step 3. Stop Claude Code CLI and first-party nonessential traffic

Merge these four environment variables into `~/.claude/settings.json` under the top-level `"env"` object (preserving all existing keys in that file) across every machine you manage:

```json
{
  "env": {
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
    "DISABLE_TELEMETRY": "1",
    "DISABLE_ERROR_REPORTING": "1",
    "DO_NOT_TRACK": "1"
  }
}
```

These flags instruct the `claude` CLI binary to skip first-party `/api/event_logging` batches, GrowthBook background fetches, error reporting and Datadog log shipping before a network socket is opened.

For first-party telemetry inside `claude.ai` and Claude Desktop (which shares the `claude.ai` hostname and cannot be blocked by DNS):

- Remind the user to turn off data-improvement toggles in `claude.ai` under Settings > Privacy.
- If the user uses `claude.ai` in a browser with uBlock Origin, provide this custom filter rule to block same-origin event batches without breaking chat:
  ```
  ||claude.ai/api/event_logging/$xhr,fetch,1p
  ```

## Step 4. Flush caches and verify live resolution

1. Flush the operating system DNS cache (`dscacheutil -flushcache` and `killall -HUP mDNSResponder` on macOS, `resolvectl flush-caches` on Linux, `ipconfig /flushdns` on Windows).
2. Remove cached Sift scripts (`s-cdn.anthropic.com`) from Claude Desktop's `Cache_Data` folder only if Claude Desktop is quit, or note that the active DNS block prevents all new script loads and beacon calls immediately. Never delete `Cookies` or `Local Storage` authentication state.
3. Run live OS-level lookups (using system resolution, such as `dscacheutil -q host -a name <domain>` on macOS or `getent ahosts <domain>` on Linux, rather than only `dig @server`) and confirm all of these:
   - Blocked (must return `0.0.0.0`, `::`, `127.0.0.1` or `NXDOMAIN`):
     - `s-cdn.anthropic.com`
     - `a-api.anthropic.com`
     - `a-cdn.anthropic.com`
     - `api3.siftscience.com`
     - `browser-intake-us5-datadoghq.com`
     - `http-intake.logs.us5.datadoghq.com`
   - CNAME-uncloaking canary (must also return `0.0.0.0`, `::` or `NXDOMAIN` when using a CNAME-aware DNS resolver, even though it was never listed by exact hostname):
     - `sift.opentable.com`
   - Allowed (must resolve to real public IPs):
     - `claude.ai`
     - `api.anthropic.com`
     - `assets-proxy.anthropic.com`
     - `js.hcaptcha.com`
     - Any active Tailscale MagicDNS hostname on the machine

Report the final live lookup table, which machines and mobile profiles are covered, and any manual toggle left for the user (such as pasting resolver IPs into Tailscale Admin DNS or tapping a generated `.mobileconfig` profile on iOS).

## Network notes (optional)

- Machines to cover: [leave blank to detect local and SSH-reachable hosts]
- Preferred DNS provider (Cloudflare Zero Trust Gateway, NextDNS, Control D, AdGuard Home, Pi-hole or local `/etc/hosts`): [leave blank to auto-detect]
