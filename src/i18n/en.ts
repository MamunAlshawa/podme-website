export const en = {
  "code": "en",
  "dir": "ltr",
  "path": "/",
  "meta": {
    "title": "Podme: one-click self-hosted apps with rootless Podman",
    "description": "Podme installs self-hosted apps on one Linux machine in one click with rootless Podman, systemd, and automatic Caddy networking and HTTPS."
  },
  "labels": {
    "skip": "Skip to content",
    "theme": "Toggle color theme",
    "copy": "Copy",
    "copied": "Copied",
    "selectCopy": "Select and copy",
    "language": "Language",
    "mainNav": "Main"
  },
  "nav": {
    "why": "Why",
    "features": "Features",
    "store": "Store",
    "how": "How it works",
    "podman": "Podman vs Docker",
    "casaos": "CasaOS",
    "status": "Status",
    "github": "GitHub",
    "goals": "Goals"
  },
  "hero": {
    "status": "pre-alpha release",
    "title": "Self-hosted apps in one click, on rootless Podman.",
    "subHtml": "Podme is a simple app manager for one Linux machine. Install apps from one store, and Podme handles folders, passwords, shared databases, networking and HTTPS through <strong>rootless Podman</strong> and <strong>Caddy</strong>.",
    "requires": "Debian 13+ or AlmaLinux 10 · rootless Podman · systemd user services · Caddy",
    "note": "One command installs Podme, Caddy and the web UI. Pre-alpha software: no backward compatibility before 1.0; do not use in production.",
    "warning": "Podme is early pre-alpha and will change a lot, with no backward compatibility before 1.0. Do not use them in production."
  },
  "unit": {
    "srOnly": "A generated systemd pod unit",
    "file": "nextcloud.pod",
    "comment": "# generated from the app's compose file",
    "unit": "[Unit]",
    "description": "Description=Podman nextcloud.pod",
    "wants": "Wants=network-online.target",
    "after": "After=network-online.target",
    "pod": "[Pod]",
    "port80": "PublishPort=127.0.0.1:9120:80",
    "install": "[Install]",
    "wanted": "WantedBy=default.target",
    "captionHtml": "Podme turns each app into a systemd user service. systemd starts it at boot and restarts it when needed."
  },
  "interfaces": {
    "title": "Use the web UI or the CLI",
    "leadHtml": "Both are in one binary. Click through the web UI or script the same jobs with <code>podmecli</code>.",
    "cliTitle": "Command line",
    "cliBody": "Install, start, stop, uninstall, back up and upgrade from a terminal. Every action in the web UI maps to a command.",
    "cliCommand": "podmecli install nextcloud",
    "uiTitle": "Web UI",
    "uiBodyHtml": "Open the web UI, click <strong>Install</strong> on an app, and it starts with working defaults. Manage apps, settings, backups and updates from the same page."
  },
  "why": {
    "title": "Self-hosting should not be a weekend project.",
    "p1": "Every self-hosted app brings its own install steps, ports, reverse-proxy rules and backup quirks. Fitting them together takes time, and six months later it is hard to remember what was changed.",
    "p2": "Podme owns that setup once: one app store, one domain, automatic HTTPS, shared database services and one place to start, stop, back up or remove apps."
  },
  "casaos": {
    "title": "Coming from CasaOS?",
    "lead": "Podme is made for the same kind of user: someone who wants a home server with a simple app store and one-click installs. The main difference is what runs underneath.",
    "note": "Podme is early pre-alpha and focuses on one user and one Linux host. Rootless Podman protects the host, but apps still share your user account; run untrusted apps on a separate machine.",
    "table": {
      "caption": "CasaOS and Podme differences",
      "casaos": "CasaOS",
      "podme": "Podme",
      "rows": [
        {
          "label": "app experience",
          "casaos": "Web UI with an app store and one-click installs.",
          "podme": "Web UI and CLI with one store and one-click installs. Apps start automatically with sensible defaults."
        },
        {
          "label": "container runtime",
          "casaos": "Docker Engine daemon, usually with root privileges.",
          "podme": "Rootless Podman. No root daemon; containers run as your Linux user."
        },
        {
          "label": "startup and reboot",
          "casaos": "Docker restart policies managed by the daemon.",
          "podme": "User systemd services managed by systemd and enabled to start at boot."
        },
        {
          "label": "networking and HTTPS",
          "casaos": "Apps and the proxy or TLS setup are configured separately.",
          "podme": "Caddy is included. Each app is published at https://<app>.<domain> automatically."
        },
        {
          "label": "configuration",
          "casaos": "Apps, folders, passwords and services are configured individually.",
          "podme": "Default folders, secrets, shared databases and networking are created for you."
        }
      ]
    }
  },
  "podman": {
    "title": "Why Podman instead of Docker?",
    "lead": "Podman runs the same OCI containers as Docker. The difference is how it runs them: Podman has no root daemon and fits a normal Linux user account and systemd.",
    "table": {
      "caption": "Docker and Podman differences that matter for Podme",
      "docker": "Docker",
      "podman": "Podman",
      "rows": [
        {
          "label": "process model",
          "dockerHtml": "<code>dockerd</code> runs as root and owns every container",
          "podman": "no daemon; each container is started and supervised by systemd"
        },
        {
          "label": "privileges",
          "dockerHtml": "root by default; the <code>docker</code> group is root-equivalent",
          "podman": "rootless by default through user namespaces and subordinate IDs"
        },
        {
          "label": "restarts and boot",
          "docker": "the daemon applies restart policies",
          "podmanHtml": "systemd applies them through Quadlet files under <code>~/.config/containers/systemd</code>"
        },
        {
          "label": "host state",
          "dockerHtml": "images and containers under <code>/var/lib/docker</code>, owned by root",
          "podman": "under your home directory, owned by you and your subuid range"
        },
        {
          "label": "integration",
          "docker": "compose plugin and socket API; systemd usually needs a wrapper",
          "podmanHtml": "<code>podlet</code> turns compose files into native systemd units"
        }
      ]
    },
    "rootlessTitle": "Why rootless matters",
    "rootless": [
      {
        "lead": "No root daemon.",
        "body": "Docker normally runs a root service that controls every container. Podme uses rootless Podman, so there is no always-on root process to protect."
      },
      {
        "lead": "Containers run as you.",
        "bodyHtml": "Container root is mapped to your normal Linux user. Files stay in your home directory instead of being owned by root."
      },
      {
        "lead": "systemd supervises apps.",
        "body": "Each app is a user service. It starts at boot, restarts when needed, and can be inspected with systemctl --user."
      },
      {
        "lead": "No privileged ports.",
        "body": "Caddy listens on unprivileged ports 1212 and 1213. Your firewall forwards ports 80 and 443 to them."
      }
    ],
    "limitHtml": "<strong>Rootless is not a sandbox between apps.</strong> Every app runs as the same Linux user, so one compromised app can still read your user's files and data that is not isolated by Podman or app permissions. Podme gives each app its own strictly isolated network and scoped shared-service credentials, but put untrusted apps on a separate host or VM."
  },
  "how": {
    "title": "How an install works",
    "lead": "Set up Podme once. After that, installing an app is one click in the web UI or one command.",
    "steps": [
      {
        "cmd": "podmecli setup --domain example.com --timezone Europe/Istanbul",
        "text": "Save your domain and timezone. Podme installs Caddy and sets up local HTTPS by default, or Let's Encrypt with --tls acme."
      },
      {
        "cmd": "podmecli update",
        "text": "Download or refresh the app store. The store lists every app, its image, port and default folders."
      },
      {
        "cmd": "podmecli install jellyfin",
        "text": "Choose an app. Podme pulls its images, creates default folders, generates secrets, prepares any shared database and starts it."
      },
      {
        "cmd": "systemctl --user",
        "text": "Each app runs as a user systemd service. It starts again after reboot and can be stopped or restarted like any other service."
      },
      {
        "cmd": "caddy reload",
        "text": "Caddy gets the new route and serves the app at https://<app>.<domain> with HTTPS already working."
      }
    ]
  },
  "store": {
    "title": "One store, 190 apps",
    "leadHtml": "The official store lists <strong>190 self-hosted apps</strong>. Most use LinuxServer.io images; apps such as Immich, Karakeep and Linkwarden use official upstream images.",
    "noteHtml": "<code>podmecli update</code> refreshes the store. <code>podmecli install</code> is the only command that changes what runs; required host folders get default paths and are created automatically.",
    "appsLabel": "Selected apps from the store",
    "apps": [
      {
        "name": "nextcloud",
        "role": "files and sync"
      },
      {
        "name": "immich",
        "role": "photos and videos"
      },
      {
        "name": "karakeep",
        "role": "bookmarks with search"
      },
      {
        "name": "linkwarden",
        "role": "bookmark manager"
      },
      {
        "name": "jellyfin",
        "role": "media server"
      },
      {
        "name": "sonarr",
        "role": "TV automation"
      },
      {
        "name": "radarr",
        "role": "movie automation"
      },
      {
        "name": "qbittorrent",
        "role": "downloads"
      },
      {
        "name": "homeassistant",
        "role": "home automation"
      },
      {
        "name": "rustdesk",
        "role": "remote desktop"
      }
    ]
  },
  "lifecycle": {
    "title": "Backups, updates and removal",
    "items": [
      {
        "cmd": "podmecli backup export",
        "bodyHtml": "Stops apps for a consistent snapshot and saves their volumes and settings. <code>backup import</code> validates and restores the archive. Host folders are not deleted."
      },
      {
        "cmd": "podmecli upgrade",
        "bodyHtml": "Downloads the latest release, verifies its checksum, replaces the binary and restarts the active web service when needed. Apps are never upgraded on their own."
      },
      {
        "cmd": "podmecli uninstall myapp --all",
        "bodyHtml": "Stops and removes the app and its own volumes. Other apps' data, shared service volumes and host folders stay untouched."
      }
    ]
  },
  "inside": {
    "title": "Simple to inspect",
    "leftTitle": "One binary, plain files",
    "left": [
      "The CLI and web UI are one Go binary. The browser talks to the same process that manages your apps.",
      "Your settings are plain JSON files in your home directory, easy to read and back up.",
      "Caddy handles web traffic and HTTPS. systemd handles startup and restarts."
    ],
    "pathsTitle": "Where things live",
    "paths": [
      {
        "value": "~/.config/podme",
        "label": "config, auth, Caddy sites"
      },
      {
        "value": "~/.config/podme/apps/<app>.json",
        "label": "host folders and env values per app"
      },
      {
        "value": "~/.cache/podme",
        "label": "store clone, app cache, unit record"
      },
      {
        "value": "~/.config/containers/systemd",
        "label": "generated Quadlet units"
      },
      {
        "value": "~/Podme/<app>",
        "label": "default host folders"
      },
      {
        "value": "podme-<app>",
        "label": "named volumes"
      }
    ],
    "rightTitle": "Default security",
    "right": [
      "Password-protected web UI with a bcrypt hash and a signed session cookie.",
      "Login attempts are rate-limited; five failures in a minute trigger a short lockout.",
      "The API listens on loopback by default, and changing requests need a custom header so another website cannot trigger them.",
      "Logs stay on your machine. Request bodies, cookies and passwords are not logged."
    ]
  },
  "targets": {
    "builtTitle": "Made for",
    "built": [
      "One user and one Linux host: a home server, mini PC, VPS or small office machine.",
      "People coming from CasaOS or Docker Compose who want one-click apps on rootless Podman.",
      "Debian 13+ and AlmaLinux 10 on x86_64.",
      "A curated store of 190 apps with automatic defaults."
    ],
    "notTitle": "Not made for",
    "not": [
      "Clusters, multiple servers or scheduling.",
      "Multi-tenant hosting.",
      "macOS or Windows hosts.",
      "Untrusted apps on the same host: per-app networks reduce lateral movement, but rootless Podman does not isolate apps from your user account."
    ]
  },
  "status": {
    "title": "Status",
    "p1": "Podme is early pre-alpha and will change a lot, with no backward compatibility before 1.0. Do not use them in production.",
    "p2": "Already included: one-click install and automatic start, rootless Podman, automatic Caddy routing and HTTPS, Debian 13+ and AlmaLinux 10 installers, a 190-app store, backups, shared database services, editable app options and a web UI.",
    "cta": "Read the README on GitHub"
  },
  "footer": {
    "alphaHtml": "<strong>Pre-alpha.</strong> Podme is early pre-alpha and will change a lot, with no backward compatibility before 1.0. Do not use them in production.",
    "source": "Source",
    "store": "App store",
    "adding": "Adding an app",
    "docs": "Documentation"
  },
  "features": {
    "title": "What you get",
    "lead": "The defaults handle the setup work so you can start using apps.",
    "items": [
      {
        "title": "One-click installs",
        "body": "Pick an app in the web UI or run podmecli install. It is downloaded, configured and started automatically."
      },
      {
        "title": "190 apps in one store",
        "body": "A curated catalogue with pinned images, icons, ports and host-folder rules."
      },
      {
        "title": "Automatic HTTPS and domains",
        "body": "Caddy publishes each app at https://<app>.<domain> with a local CA or Let's Encrypt."
      },
      {
        "title": "Near-zero configuration",
        "body": "Default folders, generated secrets and shared database credentials are created for you."
      },
      {
        "title": "Rootless by default",
        "body": "No root daemon. Apps run as your Linux user and are managed by systemd."
      },
      {
        "title": "Backups and safe updates",
        "body": "Back up and restore volumes and settings. Checksummed releases replace the binary and restart the active web service."
      }
    ]
  },
  "goals": {
    "title": "Project goals",
    "lead": "What Podme is trying to make easy.",
    "items": [
      {
        "title": "One-click app installs",
        "body": "Install from the store and let Podme handle folders, secrets, databases, networking and startup."
      },
      {
        "title": "Rootless by default",
        "body": "Run everything as your Linux user through rootless Podman and systemd user services."
      },
      {
        "title": "Simple by default, configurable when needed",
        "body": "Works with sensible defaults, with options for domains, TLS, ports, folders and environment variables."
      },
      {
        "title": "Automatic networking",
        "body": "Caddy routes each app to <app>.<domain> and manages HTTPS for you."
      },
      {
        "title": "One binary, CLI and web UI",
        "body": "Use the web UI for everyday work or script the same jobs from the terminal."
      },
      {
        "title": "Safe lifecycle",
        "body": "Backups, validated restore, checksummed releases, clear updates and uninstall that leaves host folders alone."
      }
    ]
  }
};

export type Dict = typeof en;
