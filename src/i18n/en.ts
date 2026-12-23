export const en = {
  "code": "en",
  "dir": "ltr",
  "path": "/",
  "meta": {
    "title": "Podme: self-hosted apps as systemd services",
    "description": "Podme turns linuxserver.io apps into user systemd units, publishes them at app.yourdomain with HTTPS, mounts your host folders, and keeps CLI and web UI in one binary."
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
    "podman": "Podman",
    "status": "Status",
    "github": "GitHub",
    "goals": "Goals"
  },
  "hero": {
    "status": "alpha release",
    "title": "Self-hosted apps as systemd services.",
    "subHtml": "Podme reads a compose file, hands it to <code>podlet</code>, and leaves you with user units you can inspect with <code>systemctl</code>. 186 LinuxServer.io apps, declared host folders, and one binary with a CLI and a web UI, running as your user account.",
    "requires": "Linux · rootless podman · podlet · systemd --user · linger",
    "note": "Installer: AlmaLinux 10 x86_64. Other distributions are untested."
  },
  "unit": {
    "srOnly": "A generated systemd pod unit",
    "file": "nextcloud.pod",
    "comment": "# from podman-compose.yml",
    "unit": "[Unit]",
    "description": "Description=Podman nextcloud.pod",
    "wants": "Wants=network-online.target",
    "after": "After=network-online.target",
    "pod": "[Pod]",
    "port80": "PublishPort=9120:80",
    "install": "[Install]",
    "wanted": "WantedBy=default.target",
    "captionHtml": "Written by <code>podlet</code> from the app's compose file. One pod, one unit systemd starts. Host-network apps are plain containers."
  },
  "interfaces": {
    "title": "CLI or web UI, same binary",
    "leadHtml": "Podme ships as one static binary. The command is <code>podmecli</code>; the web UI is that same binary serving a page for the operations you would rather click.",
    "cliTitle": "Command line",
    "cliBody": "Install, start, stop, uninstall, back up, and upgrade from a shell. Scriptable, and every action in the web UI maps to one of these commands.",
    "cliCommand": "podmecli install nextcloud",
    "uiTitle": "Web UI",
    "uiBodyHtml": "<code>podmecli serve</code> serves a password-protected single-page UI on the bare domain. The installer (or serve) prompts for the UI password before the server starts, and the first signed-in visit asks for a timezone; the home page shows installed apps and live host resources, Apps opens the store and install flow in a modal, and Settings covers domain, TLS, bind, timezone, store refresh, updates, backup and purge in a modal."
  },
  "why": {
    "title": "Self-hosting is glue work.",
    "p1": "Every app brings its own install script, its own port, its own reverse-proxy snippet, and its own way of coming back after a reboot. The hard part is keeping that glue consistent, and remembering how it was configured six months later.",
    "p2": "Podme owns the glue once: a git-backed store, one domain, one TLS story, one upgrade path, and one place to look when something is down. Apps arrive as compose files and leave as systemd units you can inspect with the tools you already know."
  },
  "podman": {
    "title": "Why Podman, not Docker",
    "lead": "Docker is a good container runtime. It just puts a root daemon at the centre of the host. This project is about running apps as your own user on a box you also use, so the runtime has to fit that model. Images are the same OCI images, and the store files are ordinary compose files.",
    "table": {
      "caption": "Differences between Docker and Podman that matter for Podme",
      "docker": "Docker",
      "podman": "Podman",
      "rows": [
        {
          "label": "process model",
          "dockerHtml": "<code>dockerd</code> runs as root and owns every container",
          "podman": "no daemon; each container is a child process, started and supervised by systemd"
        },
        {
          "label": "privileges",
          "dockerHtml": "root by default; the <code>docker</code> group is root-equivalent",
          "podman": "rootless by default through user namespaces and subordinate IDs"
        },
        {
          "label": "restarts and boot",
          "docker": "the daemon applies restart policies",
          "podmanHtml": "systemd applies them through Quadlet units under <code>~/.config/containers/systemd</code>"
        },
        {
          "label": "host state",
          "dockerHtml": "images and containers under <code>/var/lib/docker</code>, owned by root",
          "podman": "under your home directory, owned by you and your subuid range"
        },
        {
          "label": "integration",
          "docker": "compose plugin, socket API, systemd needs a wrapper or generated unit",
          "podmanHtml": "<code>podlet</code> turns compose into native units; pods share a network namespace"
        }
      ]
    },
    "rootlessTitle": "Rootless, concretely",
    "rootless": [
      {
        "lead": "Container root is your user.",
        "body": "The kernel maps UID 0 inside the container to your UID outside it. A process that believes it is root still cannot touch files you do not own."
      },
      {
        "lead": "No root-owned files on the host.",
        "bodyHtml": "Services write through bind mounts as you, and images and containers live under <code>~/.local/share/containers</code> instead of <code>/var/lib</code>."
      },
      {
        "lead": "No daemon to protect.",
        "body": "There is no root-owned socket whose group membership equals host control. The only long-running processes are the ones systemd started for you."
      },
      {
        "lead": "Privileged ports are handled elsewhere.",
        "body": "Ports under 1024 are never bound: Caddy listens on 1212 and 1213, and your firewall forwards 80 and 443 to them."
      }
    ],
    "limitHtml": "<strong>Rootless is not a sandbox against you.</strong> Every app runs as the same user, so one compromised app can read another app's data and your files. Podme reduces what a container can do to the host; it does not isolate apps from each other. Put untrusted apps on a separate host or VM."
  },
  "how": {
    "title": "How an install works",
    "lead": "Six steps, each one a command you can rerun by hand.",
    "steps": [
      {
        "cmd": "podmecli setup --domain example.com --timezone Europe/Istanbul",
        "text": "Saves the domain and timezone, installs Caddy as a user unit on loopback ports, and asks for the timezone on a terminal when omitted. TLS is a local CA by default, or Let’s Encrypt with --tls acme."
      },
      {
        "cmd": "podmecli update",
        "text": "Clones the 186-app store from git into ~/.cache/podme. Each app is a directory: a compose file, metadata and an icon."
      },
      {
        "cmd": "podmecli install jellyfin",
        "text": "Reads compose and the Env values in podme-app.json, creates ~/Podme/jellyfin/media, pulls every image once, generates secrets or provisions a shared database service when needed, and starts the app."
      },
      {
        "cmd": "podlet compose",
        "text": "Converts compose into Quadlet files under ~/.config/containers/systemd. systemd becomes the supervisor instead of a shell script."
      },
      {
        "cmd": "systemctl --user",
        "text": "The app runs as one pod, restarts on failure, and carries [Install] WantedBy=default.target so it returns after a reboot."
      },
      {
        "cmd": "caddy reload",
        "text": "Writes conf.d/<app>.caddy, proxies to 127.0.0.1, and reloads over a unix socket. The app answers on https://nextcloud.example.com."
      }
    ]
  },
  "store": {
    "title": "The store is a generated git repository",
    "leadHtml": "186 linuxserver.io apps live in one manifest. <code>podmecli store gen</code> renders every compose file, <code>podme-app.json</code> (including its <code>Env</code> map) and icon; edit the manifest, not the generated files.",
    "noteHtml": "<code>podmecli update</code> fetches new versions. <code>podmecli install</code> is the only command that changes what runs; required host folders get default paths and are created automatically.",
    "appsLabel": "Selected apps from the store",
    "apps": [
      {
        "name": "nextcloud",
        "role": "files and sync"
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
        "name": "calibre-web",
        "role": "ebook library"
      },
      {
        "name": "homeassistant",
        "role": "home automation"
      },
      {
        "name": "code-server",
        "role": "remote VS Code"
      },
      {
        "name": "mariadb",
        "role": "database"
      },
      {
        "name": "rustdesk",
        "role": "remote desktop"
      }
    ]
  },
  "lifecycle": {
    "title": "Backups, upgrades, removal",
    "items": [
      {
        "cmd": "podmecli backup export",
        "bodyHtml": "Stops every app first for a consistent snapshot and leaves them stopped. <code>podmecli backup import</code> restores it; host folders are not deleted."
      },
      {
        "cmd": "podmecli upgrade",
        "bodyHtml": "Verifies the release checksum, replaces the binary with the latest tagged release and keeps the previous one as <code>podmecli.old</code>. Apps are never upgraded on their own."
      },
      {
        "cmd": "podmecli uninstall myapp --all",
        "bodyHtml": "Removes the unit, the cache directory, and the <code>podme-</code> volumes; host folders are left alone."
      }
    ]
  },
  "inside": {
    "title": "Under the hood",
    "leftTitle": "One binary, real files",
    "left": [
      "A Go binary with the Nuxt SPA embedded. The browser talks to the same process that installed your apps.",
      "Echo API on loopback, Caddy on 1212 and 1213, and an admin socket on a unix socket instead of a TCP port.",
      "Nothing lives in a database. State is files you can read, back up, and delete."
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
    "rightTitle": "What protects it",
    "right": [
      "bcrypt password hash plus an HMAC session cookie, signed with a secret rotated on password change.",
      "Five failed sign-ins per minute globally, then a 429.",
      "The API binds to loopback by default, and mutations need an X-Podme-Request header so a random website cannot post to it.",
      "One journald line per request, failures at warn and error, no bodies or cookies."
    ]
  },
  "targets": {
    "builtTitle": "Built for",
    "built": [
      "One user, one Linux host: a homelab box, a VPS, a small office server.",
      "Rootless podman and systemctl --user. Nothing runs as root, and no privileged port is bound.",
      "People who read a unit file before trusting it.",
      "A curated store: 186 LinuxServer.io apps pinned to exact tags, generated from one manifest, with declared host-folder slots."
    ],
    "notTitle": "Not for",
    "not": [
      "Clusters, scheduling, or anything that needs more than one machine.",
      "Multi-tenant hosting. Every app shares one user and one network namespace per pod.",
      "macOS or Windows hosts. The whole lifecycle is user systemd.",
      "A marketplace. Apps come from one store, and update only reports versions."
    ]
  },
  "status": {
    "title": "Status",
    "p1": "Alpha. Releases are tagged, built as a static binary, and published on GitHub. Configuration, on-disk layout, and volume names can change between releases without a migration, so back up before you upgrade.",
    "p2": "What is already there: a password-protected web UI with a password prompt before serving and a timezone wizard, TLS through Caddy, a 186-app catalogue, automatic host folders, generated secrets, one shared service per supported database engine (MariaDB, PostgreSQL, MongoDB, Redis and Valkey), install-time image pulls and auto-start, backup export, reboot-safe Quadlet units, checksummed releases, rollback copy on upgrade, and a store drift check.",
    "cta": "Read the README on GitHub"
  },
  "footer": {
    "alphaHtml": "<strong>Alpha.</strong> Breaking changes and data loss are possible; back up your data. You are responsible for how you run, expose, and secure it. No warranty, no liability.",
    "source": "Source",
    "store": "App store",
    "adding": "Adding an app",
    "docs": "Documentation"
  },
  "features": {
    "title": "Built for a real home server",
    "lead": "Small conveniences that save the first evening of setup.",
    "items": [
      {
        "title": "186 pinned apps",
        "body": "Generated from one linuxserver.io manifest: exact image tags, ports, icons and host-folder declarations."
      },
      {
        "title": "Single-click install",
        "body": "Install pulls images, creates folders, generates secrets, provisions shared database services when needed and starts the app."
      },
      {
        "title": "Timezone once",
        "body": "First run asks for your timezone in the web UI or setup; install and update refuse until it is stored."
      },
      {
        "title": "Auto folders",
        "body": "Declared host folders are created under ~/Podme/<app>/<folder>; override with --mount /path."
      },
      {
        "title": "Generated secrets",
        "body": "APP_KEY and DB credentials are generated, saved under ~/.config/podme/apps and shown in the UI."
      },
      {
        "title": "Safe updates",
        "body": "Releases are checksummed, upgrade keeps podmecli.old, and the installer replaces itself with the tagged copy."
      }
    ]
  },
  "goals": {
    "title": "Project goals",
    "lead": "What Podme is trying to make true for self-hosted apps.",
    "items": [
      {
        "title": "Zero-config installs",
        "body": "One click or one command: images pulled, folders created, secrets generated, databases provisioned and the app started."
      },
      {
        "title": "Rootless by default",
        "body": "Everything runs as your user through rootless podman and systemd --user; no root daemon and no privileged port."
      },
      {
        "title": "One binary, two interfaces",
        "body": "CLI and web UI share one static binary and the same store, config and app files."
      },
      {
        "title": "Generated, pinned catalogue",
        "body": "186 LinuxServer.io apps generated from one manifest with pinned image tags and drift checks."
      },
      {
        "title": "Safe lifecycle",
        "body": "Checksummed releases, rollback copy, backups, explicit updates and uninstall that never touches host folders."
      },
      {
        "title": "Plain files, inspectable state",
        "body": "No hidden database: config, mounts, env values and generated units live on disk where you can read them."
      }
    ]
  }
};

export type Dict = typeof en;
