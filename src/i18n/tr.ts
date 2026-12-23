import type { Dict } from './en';

export const tr: Dict = {
  "code": "tr",
  "dir": "ltr",
  "path": "/tr/",
  "meta": {
    "title": "Podme: systemd servisleri olarak kendi uygulamalarınız",
    "description": "Podme linuxserver.io uygulamalarını kullanıcı systemd birimlerine çevirir, app.alanadiniz adresinde HTTPS ile yayınlar, host klasörlerinizi bağlar ve CLI ile web arayüzünü tek ikili dosyada tutar."
  },
  "labels": {
    "skip": "İçeriğe geç",
    "theme": "Renk temasını değiştir",
    "copy": "Kopyala",
    "copied": "Kopyalandı",
    "selectCopy": "Seç ve kopyala",
    "language": "Dil",
    "mainNav": "Ana"
  },
  "nav": {
    "why": "Neden",
    "features": "Özellikler",
    "store": "Mağaza",
    "how": "Nasıl çalışır",
    "podman": "Podman",
    "status": "Durum",
    "github": "GitHub",
    "goals": "Hedefler"
  },
  "hero": {
    "status": "alfa sürüm",
    "title": "Kendi uygulamalarınız, systemd servisleri olarak.",
    "subHtml": "Podme compose dosyasını okur, <code>podlet</code>'e verir ve <code>systemctl</code> ile inceleyebileceğiniz kullanıcı birimleri bırakır. 186 LinuxServer.io uygulaması, bildirilen ana klasörler ve CLI ile web arayüzünü içeren tek ikili dosya, kendi kullanıcı hesabınızda çalışır.",
    "requires": "Linux · rootless podman · podlet · systemd --user · linger",
    "note": "Kurulum: AlmaLinux 10 x86_64. Diğer dağıtımlar denenmedi."
  },
  "unit": {
    "srOnly": "Oluşturulmuş bir systemd pod birimi",
    "file": "nextcloud.pod",
    "comment": "# podman-compose.yml dosyasından",
    "unit": "[Unit]",
    "description": "Description=Podman nextcloud.pod",
    "wants": "Wants=network-online.target",
    "after": "After=network-online.target",
    "pod": "[Pod]",
    "port80": "PublishPort=9120:80",
    "install": "[Install]",
    "wanted": "WantedBy=default.target",
    "captionHtml": "Uygulamanın compose dosyasından <code>podlet</code> tarafından yazılır. Tek pod, systemd’nin başlattığı tek birim. Host ağını kullanan uygulamalar düz konteynerdir."
  },
  "interfaces": {
    "title": "CLI veya web arayüzü, aynı ikili",
    "leadHtml": "Podme tek bir statik ikili olarak gelir. Komut <code>podmecli</code>; web arayüzü, tıklamayı tercih ettiğiniz işlemler için aynı ikilinin sunduğu sayfa.",
    "cliTitle": "Komut satırı",
    "cliBody": "Kabuktan kurun, başlatın, durdurun, kaldırın, yedekleyin ve yükseltin. Betiklenebilir; web arayüzündeki her işlem bu komutlardan birine karşılık gelir.",
    "cliCommand": "podmecli install nextcloud",
    "uiTitle": "Web arayüzü",
    "uiBodyHtml": "<code>podmecli serve</code> çıplak alan adında parola korumalı tek sayfalık bir arayüz sunar. Kurulum betiği (veya serve) sunucu başlamadan önce arayüz parolasını sorar; ilk oturum açışta timezone sorulur. Ana sayfa kurulu uygulamaları ve canlı sunucu kaynaklarını gösterir, Apps mağazayı ve kurulum akışını bir pencerede açar, Settings ise alan adı, TLS, bind, timezone, mağaza yenileme, güncellemeler, yedekleme ve purge işlemlerini bir pencerede kapsar."
  },
  "why": {
    "title": "Kendi sunucunda barındırmak tutkal işidir.",
    "p1": "Her uygulama kendi kurulum betiğini, kendi portunu, kendi ters vekil ayarını ve yeniden başlatmadan sonra geri gelme yöntemini getirir. Zor olan, bu tutkalı tutarlı tutmak ve altı ay sonra nasıl yapılandırıldığını hatırlamak.",
    "p2": "Podme tutkalı bir kez sahiplenir: git tabanlı bir mağaza, tek alan adı, tek TLS hikayesi, tek yükseltme yolu ve bir şey bozulduğunda bakılacak tek yer. Uygulamalar compose dosyası olarak gelir, bildiğiniz araçlarla inceleyebileceğiniz systemd birimleri olarak kalır."
  },
  "podman": {
    "title": "Neden Docker değil Podman",
    "lead": "Docker iyi bir konteyner çalışma zamanıdır; yalnızca sunucunun merkezine root bir daemon koyar. Bu proje, uygulamaları kendi kullanıcınız olarak, birlikte kullandığınız bir makinede çalıştırmakla ilgili; çalışma zamanı bu modele uymak zorunda. İmajlar aynı OCI imajları, mağaza dosyaları da sıradan compose dosyaları.",
    "table": {
      "caption": "Podme için önemli olan Docker ve Podman farkları",
      "docker": "Docker",
      "podman": "Podman",
      "rows": [
        {
          "label": "süreç modeli",
          "dockerHtml": "<code>dockerd</code> root olarak çalışır ve tüm konteynerleri sahiplenir",
          "podman": "daemon yok; her konteyner systemd tarafından başlatılan ve denetlenen bir alt süreç"
        },
        {
          "label": "yetkiler",
          "dockerHtml": "varsayılan olarak root; <code>docker</code> grubu root ile eşdeğer",
          "podman": "kullanıcı ad alanları ve alt kimlikler sayesinde varsayılan olarak rootless"
        },
        {
          "label": "yeniden başlatma",
          "docker": "yeniden başlatma politikalarını daemon uygular",
          "podmanHtml": "<code>~/.config/containers/systemd</code> altındaki Quadlet birimleriyle systemd uygular"
        },
        {
          "label": "sunucu durumu",
          "dockerHtml": "<code>/var/lib/docker</code> altında, root sahipliğinde imajlar ve konteynerler",
          "podman": "ev dizininiz altında, sizin ve subuid aralığınızın sahipliğinde"
        },
        {
          "label": "entegrasyon",
          "docker": "compose eklentisi, socket API’si, systemd için sarmalayıcı veya üretilmiş birim gerekir",
          "podmanHtml": "<code>podlet</code> compose’u yerel birimlere çevirir; podlar ağ ad alanını paylaşır"
        }
      ]
    },
    "rootlessTitle": "Rootless, somut olarak",
    "rootless": [
      {
        "lead": "Konteynerdeki root sizsiniz.",
        "body": "Çekirdek, konteyner içindeki UID 0’ı dışarıda sizin UID’nize eşler. Kendini root sanan bir süreç, sahibi olmadığınız dosyalara yine dokunamaz."
      },
      {
        "lead": "Sunucuda root sahipli dosya kalmaz.",
        "bodyHtml": "Servisler bağlama noktalarına sizin olarak yazar; imajlar ve konteynerler <code>/var/lib</code> yerine <code>~/.local/share/containers</code> altında durur."
      },
      {
        "lead": "Korunacak bir daemon yok.",
        "body": "Grup üyeliği sunucu denetimi anlamına gelen root sahipli bir socket yok. Uzun süre çalışan tek süreçler, systemd’nin sizin için başlattıkları."
      },
      {
        "lead": "Ayrıcalıklı portlar başka yerde halledilir.",
        "body": "1024 altındaki portlar hiç bağlanmaz: Caddy 1212 ve 1213’ü dinler, güvenlik duvarınız 80 ve 443’ü oraya yönlendirir."
      }
    ],
    "limitHtml": "<strong>Rootless, size karşı bir sandbox değildir.</strong> Her uygulama aynı kullanıcı olarak çalışır; ele geçirilen bir uygulama diğerinin verilerini ve sizin dosyalarınızı okuyabilir. Podme konteynerin sunucuya yapabileceklerini azaltır, uygulamaları birbirinden ayırmaz. Güvenmediğiniz uygulamaları ayrı bir sunucuya veya sanal makineye koyun."
  },
  "how": {
    "title": "Bir kurulum nasıl işler",
    "lead": "Altı adım, her biri elle yeniden çalıştırabileceğiniz bir komut.",
    "steps": [
      {
        "cmd": "podmecli setup --domain example.com --timezone Europe/Istanbul",
        "text": "Alan adını ve timezone değerini kaydeder, Caddy’yi loopback portlarında kullanıcı birimi olarak kurar ve atlanırsa terminalde timezone sorar. TLS varsayılan olarak yerel CA, --tls acme ile Let’s Encrypt."
      },
      {
        "cmd": "podmecli update",
        "text": "186 uygulamalı mağazayı git ile ~/.cache/podme içine klonlar. Her uygulama bir dizindir: compose dosyası, meta veri ve simge."
      },
      {
        "cmd": "podmecli install jellyfin",
        "text": "Compose dosyasını ve podme-app.json içindeki Env değerlerini okur, ~/Podme/jellyfin/media klasörünü oluşturur, tüm imajları bir kez çeker, gerektiğinde sır üretir veya paylaşılan bir veritabanı servisi hazırlar ve uygulamayı başlatır."
      },
      {
        "cmd": "podlet compose",
        "text": "Compose’u ~/.config/containers/systemd altında Quadlet dosyalarına çevirir. Kabuk betiği yerine systemd denetleyici olur."
      },
      {
        "cmd": "systemctl --user",
        "text": "Uygulama tek pod olarak çalışır, hata durumunda yeniden başlar ve [Install] WantedBy=default.target taşıdığı için yeniden açılıştan sonra geri gelir."
      },
      {
        "cmd": "caddy reload",
        "text": "conf.d/<app>.caddy yazar, 127.0.0.1’e vekillik eder ve unix socket üzerinden yeniden yükler. Uygulama https://nextcloud.example.com adresinde yanıt verir."
      }
    ]
  },
  "store": {
    "title": "Mağaza üretilen bir git deposudur",
    "leadHtml": "186 linuxserver.io uygulaması tek manifestte yaşar. <code>podmecli store gen</code> her compose dosyasını, <code>Env</code> eşlemesiyle birlikte <code>podme-app.json</code> dosyasını ve simgeyi üretir; üretilen dosyaları değil manifesti düzenleyin.",
    "noteHtml": "<code>podmecli update</code> yeni sürümleri getirir. Çalışanı değiştiren tek komut <code>podmecli install</code>; gerekli host klasörleri varsayılan yolla otomatik oluşturulur.",
    "appsLabel": "Mağazadan seçili uygulamalar",
    "apps": [
      {
        "name": "nextcloud",
        "role": "dosya ve eşitleme"
      },
      {
        "name": "jellyfin",
        "role": "medya sunucusu"
      },
      {
        "name": "sonarr",
        "role": "dizi otomasyonu"
      },
      {
        "name": "radarr",
        "role": "film otomasyonu"
      },
      {
        "name": "qbittorrent",
        "role": "indirmeler"
      },
      {
        "name": "calibre-web",
        "role": "e-kitap kütüphanesi"
      },
      {
        "name": "homeassistant",
        "role": "ev otomasyonu"
      },
      {
        "name": "code-server",
        "role": "uzak VS Code"
      },
      {
        "name": "mariadb",
        "role": "veritabanı"
      },
      {
        "name": "rustdesk",
        "role": "uzak masaüstü"
      }
    ]
  },
  "lifecycle": {
    "title": "Yedekleme, yükseltme, kaldırma",
    "items": [
      {
        "cmd": "podmecli backup export",
        "bodyHtml": "Tutarlı anlık görüntü için önce tüm uygulamaları durdurur ve durdurulmuş bırakır. <code>podmecli backup import</code> geri yükler; host klasörleri silinmez."
      },
      {
        "cmd": "podmecli upgrade",
        "bodyHtml": "Sürüm checksum’ını doğrular, ikiliyi en son etiketli sürümle değiştirir ve öncekini <code>podmecli.old</code> olarak saklar. Uygulamalar kendiliğinden asla yükseltilmez."
      },
      {
        "cmd": "podmecli uninstall myapp --all",
        "bodyHtml": "Birimi, önbellek dizinini ve <code>podme-</code> disk birimlerini kaldırır; host klasörlerine dokunulmaz."
      }
    ]
  },
  "inside": {
    "title": "Kaputun altında",
    "leftTitle": "Tek ikili, gerçek dosyalar",
    "left": [
      "Nuxt SPA’sı gömülü bir Go ikili dosyası. Tarayıcı, uygulamalarınızı kuran süreçle konuşur.",
      "Loopback’te Echo API’si, 1212 ve 1213’te Caddy, TCP portu yerine unix socket üzerinde yönetim soketi.",
      "Hiçbir şey veritabanında durmaz. Durum, okuyabileceğiniz, yedekleyebileceğiniz ve silebileceğiniz dosyalardır."
    ],
    "pathsTitle": "Neler nerede",
    "paths": [
      {
        "value": "~/.config/podme",
        "label": "yapılandırma, kimlik, Caddy siteleri"
      },
      {
        "value": "~/.config/podme/apps/<app>.json",
        "label": "uygulama başına host klasörleri ve env değerleri"
      },
      {
        "value": "~/.cache/podme",
        "label": "mağaza klonu, uygulama önbelleği, birim kaydı"
      },
      {
        "value": "~/.config/containers/systemd",
        "label": "üretilen Quadlet birimleri"
      },
      {
        "value": "~/Podme/<app>",
        "label": "varsayılan host klasörleri"
      },
      {
        "value": "podme-<app>",
        "label": "adlandırılmış disk birimleri"
      }
    ],
    "rightTitle": "Onu ne korur",
    "right": [
      "bcrypt parola özeti ve parola değişince döndürülen bir sırla imzalanan HMAC oturum çerezi.",
      "Dakikada beş başarısız giriş (genel), sonra 429.",
      "API varsayılan olarak loopback’e bağlanır; değişiklikler X-Podme-Request başlığı ister, böylece rastgele bir site ona istek gönderemez.",
      "İstek başına tek journald satırı; hatalar warn ve error seviyesinde, gövde veya çerez yok."
    ]
  },
  "targets": {
    "builtTitle": "Kimin için",
    "built": [
      "Tek kullanıcı, tek Linux sunucu: ev laboratuvarı, VPS, küçük ofis sunucusu.",
      "Rootless podman ve systemctl --user. Hiçbir şey root olarak çalışmaz, ayrıcalıklı port bağlanmaz.",
      "Bir birim dosyasını güvenmeden önce okuyanlar.",
      "Küratörlü mağaza: kesin etiketlere sabitlenmiş 186 LinuxServer.io uygulaması tek manifestten üretilir ve host klasörü yuvalarını bildirir."
    ],
    "notTitle": "Kimin için değil",
    "not": [
      "Kümeler, zamanlama veya birden fazla makine gerektiren her şey.",
      "Çok kiracılı barındırma. Her uygulama tek kullanıcıyı ve pod başına tek ağ ad alanını paylaşır.",
      "macOS veya Windows sunucular. Tüm yaşam döngüsü kullanıcı systemd’si.",
      "Pazar yeri. Uygulamalar tek mağazadan gelir ve update yalnızca sürümleri bildirir."
    ]
  },
  "status": {
    "title": "Durum",
    "p1": "Alfa. Sürümler etiketlenir, statik ikili olarak derlenir ve GitHub’da yayınlanır. Yapılandırma, disk yerleşimi ve birim adları sürümler arasında geçiş yapılmadan değişebilir; yükseltmeden önce yedek alın.",
    "p2": "Şimdiden olanlar: sunucu başlamadan önce parola soran ve timezone sihirbazı olan parola korumalı web arayüzü, Caddy üzerinden TLS, 186 uygulamalı katalog, otomatik host klasörleri, üretilen sırlar, desteklenen her veritabanı motoru için tek paylaşılan servis (MariaDB, PostgreSQL, MongoDB, Redis ve Valkey), kurulumda imaj çekme ve otomatik başlatma, yedek dışa aktarma, yeniden açılışa dayanıklı Quadlet birimleri, checksum’lı sürümler, yükseltmede geri dönüş kopyası ve mağaza kayma kontrolü.",
    "cta": "GitHub’da README’yi okuyun"
  },
  "footer": {
    "alphaHtml": "<strong>Alfa.</strong> Kırıcı değişiklikler ve veri kaybı olabilir; verilerinizi yedekleyin. Nasıl çalıştırdığınız, açtığınız ve güvenceye aldığınız sizin sorumluluğunuzdadır. Garanti yok, sorumluluk yok.",
    "source": "Kaynak",
    "store": "Uygulama mağazası",
    "adding": "Uygulama ekleme",
    "docs": "Belgeler"
  },
  "features": {
    "title": "Gerçek bir ev sunucusu için",
    "lead": "İlk kurulum akşamını kurtaran küçük kolaylıklar.",
    "items": [
      {
        "title": "186 sabitlenmiş uygulama",
        "body": "Tek bir linuxserver.io manifestinden üretilir: kesin imaj etiketleri, portlar, simgeler ve host klasörü tanımları."
      },
      {
        "title": "Tek tık kurulum",
        "body": "Kurulum imajları çeker, klasörleri oluşturur, sırları üretir, gerektiğinde paylaşılan veritabanı servislerini hazırlar ve uygulamayı başlatır."
      },
      {
        "title": "Timezone bir kez",
        "body": "İlk açılış web arayüzünde veya setup sırasında timezone sorar; kaydedilene kadar install ve update reddeder."
      },
      {
        "title": "Otomatik klasörler",
        "body": "Bildirilen host klasörleri ~/Podme/<app>/<klasör> altında oluşturulur; --mount /yol ile değiştirilebilir."
      },
      {
        "title": "Üretilen sırlar",
        "body": "APP_KEY ve DB bilgileri üretilir, ~/.config/podme/apps altında saklanır ve arayüzde gösterilir."
      },
      {
        "title": "Güvenli güncellemeler",
        "body": "Sürümler checksum ile gelir, upgrade podmecli.old dosyasını saklar ve kurucu kendini etiketli kopyayla değiştirir."
      }
    ]
  },
  "goals": {
    "title": "Proje hedefleri",
    "lead": "Podme’nin self-hosted uygulamalarda gerçek kılmaya çalıştığı şeyler.",
    "items": [
      {
        "title": "Sıfır yapılandırma kurulum",
        "body": "Tek tık veya tek komut: imajlar çekilir, klasörler oluşturulur, sırlar üretilir, veritabanları hazırlanır ve uygulama başlatılır."
      },
      {
        "title": "Varsayılan olarak rootless",
        "body": "Her şey kullanıcınız olarak rootless podman ve systemd --user ile çalışır; root daemon ve ayrıcalıklı port yok."
      },
      {
        "title": "Tek ikili, iki arayüz",
        "body": "CLI ve web arayüzü aynı statik ikiliyi, aynı mağaza, yapılandırma ve uygulama dosyalarını paylaşır."
      },
      {
        "title": "Üretilen, sabitlenmiş katalog",
        "body": "186 LinuxServer.io uygulaması tek manifestten sabitlenmiş imaj etiketleri ve kayma kontrolleriyle üretilir."
      },
      {
        "title": "Güvenli yaşam döngüsü",
        "body": "Checksum’lı sürümler, geri dönüş kopyası, yedekler, açık güncellemeler ve host klasörlerine dokunmayan kaldırma."
      },
      {
        "title": "Düz dosyalar, incelenebilir durum",
        "body": "Gizli veritabanı yok: yapılandırma, mount’lar, env değerleri ve üretilen birimler diskte okunabilir dosyalardır."
      }
    ]
  }
};
