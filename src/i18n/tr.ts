import type { Dict } from './en';

export const tr: Dict = {
  "code": "tr",
  "dir": "ltr",
  "path": "/tr/",
  "meta": {
    "title": "Podme: rootless Podman ile tek tıkla kendi uygulamalarınız",
    "description": "Podme, kendi uygulamalarınızı tek bir Linux makinesine tek tıkla kurar; rootless Podman, systemd ve otomatik Caddy ağ ve HTTPS yönetimi kullanır."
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
    "podman": "Podman ve Docker",
    "casaos": "CasaOS",
    "status": "Durum",
    "github": "GitHub",
    "goals": "Hedefler"
  },
  "hero": {
    "status": "pre-alfa sürüm",
    "title": "Rootless Podman üzerinde tek tıkla kendi uygulamalarınız.",
    "subHtml": "Podme, tek bir Linux makinesi için basit bir uygulama yöneticisidir. Uygulamaları tek mağazadan kurun; klasörleri, parolaları, paylaşılan veritabanlarını, ağı ve HTTPS'i <strong>rootless Podman</strong> ve <strong>Caddy</strong> ile Podme halleder.",
    "requires": "Debian 13+ veya AlmaLinux 10 · rootless Podman · systemd kullanıcı servisleri · Caddy",
    "note": "Tek komut Podme, Caddy ve web arayüzünü kurar. Pre-alfa yazılım: 1.0 öncesinde geriye dönük uyumluluk yoktur; üretimde kullanmayın.",
    "warning": "Podme erken pre-alfa aşamasındadır ve çok değişecektir; 1.0 öncesinde geriye dönük uyumluluk yoktur. Üretimde kullanmayın."
  },
  "unit": {
    "srOnly": "Oluşturulmuş bir systemd pod birimi",
    "file": "nextcloud.pod",
    "comment": "# uygulamanın compose dosyasından oluşturuldu",
    "unit": "[Unit]",
    "description": "Description=Podman nextcloud.pod",
    "wants": "Wants=network-online.target",
    "after": "After=network-online.target",
    "pod": "[Pod]",
    "port80": "PublishPort=127.0.0.1:9120:80",
    "install": "[Install]",
    "wanted": "WantedBy=default.target",
    "captionHtml": "Podme her uygulamayı bir systemd kullanıcı servisine çevirir. systemd açılışta başlatır ve gerektiğinde yeniden başlatır."
  },
  "interfaces": {
    "title": "Web arayüzünü veya CLI'yı kullanın",
    "leadHtml": "İkisi de tek bir ikili dosyada. Web arayüzünden tıklayın veya aynı işleri <code>podmecli</code> ile betikleyin.",
    "cliTitle": "Komut satırı",
    "cliBody": "Kurulum, başlatma, durdurma, kaldırma, yedekleme ve güncellemeyi terminalden yapın. Web arayüzündeki her işlem bir komuta karşılık gelir.",
    "cliCommand": "podmecli install nextcloud",
    "uiTitle": "Web arayüzü",
    "uiBodyHtml": "Web arayüzünü açın, bir uygulamada <strong>Install</strong> düğmesine tıklayın; çalışan varsayılanlarla başlar. Uygulamaları, ayarları, yedekleri ve güncellemeleri aynı sayfadan yönetin."
  },
  "why": {
    "title": "Kendi sunucunda barındırmak hafta sonu projesi olmamalı.",
    "p1": "Her kendi barındırılan uygulama kendi kurulum adımlarını, portlarını, ters vekil kurallarını ve yedekleme ayrıntılarını getirir. Bunları bir araya getirmek zaman alır ve altı ay sonra neyin değiştiğini hatırlamak zordur.",
    "p2": "Podme bu kurulumu bir kez sahiplenir: tek mağaza, tek alan adı, otomatik HTTPS, paylaşılan veritabanı servisleri ve uygulamaları başlatıp durduracağınız, yedekleyeceğiniz veya kaldıracağınız tek yer."
  },
  "casaos": {
    "title": "CasaOS'tan mı geliyorsunuz?",
    "lead": "Podme aynı tür kullanıcı için yapıldı: basit bir uygulama mağazası ve tek tıkla kurulum isteyen bir ev sunucusu kullanıcısı. Ana fark altta çalışan sistemdir.",
    "note": "Podme erken pre-alfa aşamasındadır ve tek kullanıcı ile tek Linux makinesine odaklanır. Rootless Podman ana makineyi korur, ancak uygulamalar yine aynı kullanıcı hesabını paylaşır; güvenmediğiniz uygulamaları ayrı bir makinede çalıştırın.",
    "table": {
      "caption": "CasaOS ve Podme farkları",
      "casaos": "CasaOS",
      "podme": "Podme",
      "rows": [
        {
          "label": "uygulama deneyimi",
          "casaos": "Uygulama mağazası ve tek tıkla kurulum içeren web arayüzü.",
          "podme": "Tek mağazalı web arayüzü ve CLI, tek tıkla kurulum. Uygulamalar mantıklı varsayılanlarla otomatik başlar."
        },
        {
          "label": "konteyner çalışma zamanı",
          "casaos": "Genellikle root yetkileriyle çalışan Docker Engine servisi.",
          "podme": "Rootless Podman. Root servisi yok; konteynerler Linux kullanıcınız olarak çalışır."
        },
        {
          "label": "başlangıç ve yeniden başlatma",
          "casaos": "Docker yeniden başlatma kuralları servis tarafından uygulanır.",
          "podme": "Kullanıcı systemd servisleri systemd tarafından yönetilir ve açılışta başlayacak şekilde etkinleştirilir."
        },
        {
          "label": "ağ ve HTTPS",
          "casaos": "Uygulamalar ve ters vekil veya TLS kurulumu ayrı ayrı yapılandırılır.",
          "podme": "Caddy dahildir. Her uygulama otomatik olarak https://<app>.<domain> adresinde yayınlanır."
        },
        {
          "label": "yapılandırma",
          "casaos": "Uygulamalar, klasörler, parolalar ve servisler tek tek ayarlanır.",
          "podme": "Varsayılan klasörler, parolalar, paylaşılan veritabanları ve ağ sizin için oluşturulur."
        }
      ]
    }
  },
  "podman": {
    "title": "Docker yerine neden Podman?",
    "lead": "Podman, Docker ile aynı OCI konteynerlerini çalıştırır. Fark çalışma biçimidir: Podman'da root servisi yoktur ve normal bir Linux kullanıcı hesabı ile systemd ile uyumludur.",
    "table": {
      "caption": "Podme için önemli Docker ve Podman farkları",
      "docker": "Docker",
      "podman": "Podman",
      "rows": [
        {
          "label": "süreç modeli",
          "dockerHtml": "<code>dockerd</code> root olarak çalışır ve tüm konteynerleri sahiplenir",
          "podman": "servis yok; her konteyner systemd tarafından başlatılır ve denetlenir"
        },
        {
          "label": "yetkiler",
          "dockerHtml": "varsayılan olarak root; <code>docker</code> grubu root ile eşdeğer",
          "podman": "kullanıcı ad alanları ve alt kullanıcı kimlikleriyle varsayılan olarak rootless"
        },
        {
          "label": "yeniden başlatma ve açılış",
          "docker": "yeniden başlatma kurallarını servis uygular",
          "podmanHtml": "systemd bunları <code>~/.config/containers/systemd</code> altındaki Quadlet dosyalarıyla uygular"
        },
        {
          "label": "ana makine durumu",
          "dockerHtml": "imajlar ve konteynerler root sahipliğinde <code>/var/lib/docker</code> altında",
          "podman": "ev dizininizde, sizin ve alt kullanıcı aralığınızın sahipliğinde"
        },
        {
          "label": "entegrasyon",
          "docker": "compose eklentisi ve soket API'si; systemd genellikle bir sarmalayıcı ister",
          "podmanHtml": "<code>podlet</code> compose dosyalarını yerel systemd birimlerine çevirir"
        }
      ]
    },
    "rootlessTitle": "Rootless neden önemli?",
    "rootless": [
      {
        "lead": "Root servisi yok.",
        "body": "Docker normalde tüm konteynerleri yöneten root yetkili bir servis çalıştırır. Podme rootless Podman kullanır; korunması gereken sürekli açık bir root süreci yoktur."
      },
      {
        "lead": "Konteynerler siz olarak çalışır.",
        "bodyHtml": "Konteyner içindeki root, normal Linux kullanıcınıza eşlenir. Dosyalar root sahipliğinde değil, ev dizininizde kalır."
      },
      {
        "lead": "systemd uygulamaları denetler.",
        "body": "Her uygulama bir kullanıcı servisidir. Açılışta başlar, gerektiğinde yeniden başlar ve systemctl --user ile incelenebilir."
      },
      {
        "lead": "Ayrıcalıklı port yok.",
        "body": "Caddy 1212 ve 1213 numaralı ayrıcalıksız portları dinler. Güvenlik duvarınız 80 ve 443 portlarını bunlara yönlendirir."
      }
    ],
    "limitHtml": "<strong>Rootless, uygulamalar arasında bir korumalı alan değildir.</strong> Tüm uygulamalar aynı Linux kullanıcısı olarak çalışır; ele geçirilen bir uygulama, Podman veya uygulama izinleriyle yalıtılmayan kullanıcı dosyalarınıza ve verilerinize yine erişebilir. Podme her uygulamaya kendi sıkı izole ağını ve kapsamlı paylaşılan servis kimlik bilgilerini verir, ancak güvenmediğiniz uygulamaları ayrı bir makinede veya VM'de çalıştırın."
  },
  "how": {
    "title": "Kurulum nasıl çalışır?",
    "lead": "Podme'yi bir kez ayarlayın. Sonrasında bir uygulamayı kurmak web arayüzünde tek tıkla veya tek komutla olur.",
    "steps": [
      {
        "cmd": "podmecli setup --domain example.com --timezone Europe/Istanbul",
        "text": "Alan adınızı ve saat diliminizi kaydedin. Podme Caddy'yi kurar ve varsayılan olarak yerel HTTPS ayarlar; --tls acme ile Let's Encrypt kullanılır."
      },
      {
        "cmd": "podmecli update",
        "text": "Uygulama mağazasını indirin veya yenileyin. Mağaza her uygulamayı, imajını, portunu ve varsayılan klasörlerini listeler."
      },
      {
        "cmd": "podmecli install jellyfin",
        "text": "Bir uygulama seçin. Podme imajlarını çeker, varsayılan klasörleri oluşturur, parolaları üretir, gereken paylaşılan veritabanını hazırlar ve uygulamayı başlatır."
      },
      {
        "cmd": "systemctl --user",
        "text": "Her uygulama bir kullanıcı systemd servisi olarak çalışır. Yeniden başlatmadan sonra tekrar başlar ve diğer servisler gibi durdurulup başlatılabilir."
      },
      {
        "cmd": "caddy reload",
        "text": "Caddy yeni yolu alır ve uygulamayı HTTPS hazır halde https://<app>.<domain> adresinde sunar."
      }
    ]
  },
  "store": {
    "title": "Tek mağaza, 190 uygulama",
    "leadHtml": "Resmi mağazada <strong>190 kendi barındırılan uygulama</strong> bulunur. Çoğu LinuxServer.io imajı kullanır; Immich, Karakeep ve Linkwarden gibi uygulamalar resmi üst kaynak imajlarını kullanır.",
    "noteHtml": "<code>podmecli update</code> mağazayı yeniler. Çalışanları değiştiren tek komut <code>podmecli install</code>'dır; gereken ana klasörler varsayılan yollarla otomatik oluşturulur.",
    "appsLabel": "Mağazadan seçili uygulamalar",
    "apps": [
      {
        "name": "nextcloud",
        "role": "dosyalar ve eşitleme"
      },
      {
        "name": "immich",
        "role": "fotoğraf ve video"
      },
      {
        "name": "karakeep",
        "role": "aramalı yer imleri"
      },
      {
        "name": "linkwarden",
        "role": "yer imi yöneticisi"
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
        "name": "homeassistant",
        "role": "ev otomasyonu"
      },
      {
        "name": "rustdesk",
        "role": "uzak masaüstü"
      }
    ]
  },
  "lifecycle": {
    "title": "Yedekler, güncellemeler ve kaldırma",
    "items": [
      {
        "cmd": "podmecli backup export",
        "bodyHtml": "Tutarlı bir anlık görüntü için uygulamaları durdurur ve birimlerini ve ayarlarını kaydeder. <code>backup import</code> arşivi doğrular ve geri yükler. Ana klasörler silinmez."
      },
      {
        "cmd": "podmecli upgrade",
        "bodyHtml": "En son sürümü indirir, sağlama toplamını doğrular, ikili dosyayı değiştirir ve gerektiğinde etkin web servisini yeniden başlatır. Uygulamalar kendi kendine güncellenmez."
      },
      {
        "cmd": "podmecli uninstall myapp --all",
        "bodyHtml": "Uygulamayı ve kendi birimlerini durdurup kaldırır. Diğer uygulamaların verileri, paylaşılan servis birimleri ve ana klasörler korunur."
      }
    ]
  },
  "inside": {
    "title": "İncelemesi kolay",
    "leftTitle": "Tek ikili, düz dosyalar",
    "left": [
      "CLI ve web arayüzü tek bir Go ikilisidir. Tarayıcı, uygulamalarınızı yöneten aynı süreçle konuşur.",
      "Ayarlarınız ev dizininizde düz JSON dosyalarıdır; okumak ve yedeklemek kolaydır.",
      "Web trafiğini ve HTTPS'i Caddy yönetir. Başlatma ve yeniden başlatmayı systemd yapar."
    ],
    "pathsTitle": "Dosyalar nerede?",
    "paths": [
      {
        "value": "~/.config/podme",
        "label": "yapılandırma, kimlik doğrulama, Caddy siteleri"
      },
      {
        "value": "~/.config/podme/apps/<app>.json",
        "label": "uygulama başına ana klasörleri ve env değerleri"
      },
      {
        "value": "~/.cache/podme",
        "label": "mağaza kopyası, uygulama önbelleği, birim kaydı"
      },
      {
        "value": "~/.config/containers/systemd",
        "label": "oluşturulan Quadlet birimleri"
      },
      {
        "value": "~/Podme/<app>",
        "label": "varsayılan ana klasörleri"
      },
      {
        "value": "podme-<app>",
        "label": "adlandırılmış birimler"
      }
    ],
    "rightTitle": "Varsayılan güvenlik",
    "right": [
      "Parola korumalı web arayüzü; bcrypt özeti ve imzalı oturum çerezi kullanır.",
      "Giriş denemeleri sınırlandırılır; bir dakikada beş hata kısa süreli kilit başlatır.",
      "API varsayılan olarak loopback dinler; değiştiren istekler özel bir başlık ister, böylece başka bir web sitesi bunları tetikleyemez.",
      "Günlükler makinenizde kalır. İstek gövdeleri, çerezler ve parolalar kaydedilmez."
    ]
  },
  "targets": {
    "builtTitle": "Kimler için",
    "built": [
      "Tek kullanıcı ve tek Linux makinesi: ev sunucusu, mini PC, VPS veya küçük ofis makinesi.",
      "CasaOS veya Docker Compose'dan gelip rootless Podman üzerinde tek tıkla uygulama isteyenler.",
      "x86_64 üzerinde Debian 13+ ve AlmaLinux 10.",
      "Otomatik varsayılanlarla 190 uygulamalık seçilmiş bir mağaza."
    ],
    "notTitle": "Kimler için değil",
    "not": [
      "Kümeler, birden çok sunucu veya zamanlama.",
      "Çok kiracılı barındırma.",
      "macOS veya Windows ana makineleri.",
      "Aynı makinede güvenilmeyen uygulamalar: uygulama başına ağlar yanal hareketi azaltır, ancak rootless Podman uygulamaları kullanıcı hesabınızdan yalıtmaz."
    ]
  },
  "status": {
    "title": "Durum",
    "p1": "Podme erken pre-alfa aşamasındadır ve çok değişecektir; 1.0 öncesinde geriye dönük uyumluluk yoktur. Üretimde kullanmayın.",
    "p2": "Şimdiden içerilenler: tek tıkla kurulum ve otomatik başlatma, rootless Podman, otomatik Caddy yönlendirmesi ve HTTPS, Debian 13+ ve AlmaLinux 10 kurulum betikleri, 190 uygulamalık mağaza, yedekler, paylaşılan veritabanı servisleri, düzenlenebilir uygulama ayarları ve web arayüzü.",
    "cta": "GitHub'da README'yi okuyun"
  },
  "footer": {
    "alphaHtml": "<strong>Pre-alfa.</strong> Podme erken pre-alfa aşamasındadır ve çok değişecektir; 1.0 öncesinde geriye dönük uyumluluk yoktur. Üretimde kullanmayın.",
    "source": "Kaynak",
    "store": "Uygulama mağazası",
    "adding": "Uygulama ekleme",
    "docs": "Belgeler"
  },
  "features": {
    "title": "Neler alırsınız?",
    "lead": "Varsayılanlar kurulum işini halleder, böylece uygulamaları kullanmaya başlayabilirsiniz.",
    "items": [
      {
        "title": "Tek tıkla kurulum",
        "body": "Web arayüzünde bir uygulama seçin veya podmecli install çalıştırın. İndirilir, yapılandırılır ve otomatik başlatılır."
      },
      {
        "title": "Tek mağazada 190 uygulama",
        "body": "Sabitlenmiş imajlar, simgeler, portlar ve ana klasörü kurallarıyla seçilmiş bir katalog."
      },
      {
        "title": "Otomatik HTTPS ve alan adları",
        "body": "Caddy her uygulamayı yerel CA veya Let's Encrypt ile https://<app>.<domain> adresinde yayınlar."
      },
      {
        "title": "Neredeyse sıfır yapılandırma",
        "body": "Varsayılan klasörler, üretilen parolalar ve paylaşılan veritabanı bilgileri sizin için oluşturulur."
      },
      {
        "title": "Varsayılan olarak rootless",
        "body": "Root servisi yok. Uygulamalar Linux kullanıcınız olarak çalışır ve systemd tarafından yönetilir."
      },
      {
        "title": "Yedekler ve güvenli güncellemeler",
        "body": "Birimleri ve ayarları yedekleyip geri yükleyin. Sağlama toplamı doğrulanan sürümler ikili dosyayı değiştirir ve etkin web servisini yeniden başlatır."
      }
    ]
  },
  "goals": {
    "title": "Proje hedefleri",
    "lead": "Podme'nin kolaylaştırmaya çalıştığı şeyler.",
    "items": [
      {
        "title": "Tek tıkla uygulama kurulumu",
        "body": "Mağazadan kurun; klasörleri, parolaları, veritabanlarını, ağı ve başlatmayı Podme halletsin."
      },
      {
        "title": "Varsayılan olarak rootless",
        "body": "Her şeyi rootless Podman ve systemd kullanıcı servisleriyle Linux kullanıcınız olarak çalıştırın."
      },
      {
        "title": "Varsayılan olarak basit, gerektiğinde yapılandırılabilir",
        "body": "Mantıklı varsayılanlarla çalışır; alan adı, TLS, port, klasör ve ortam değişkenleri için seçenekler sunar."
      },
      {
        "title": "Otomatik ağ yönetimi",
        "body": "Caddy her uygulamayı <app>.<domain> adresine yönlendirir ve HTTPS'i sizin için yönetir."
      },
      {
        "title": "Tek ikili, CLI ve web arayüzü",
        "body": "Günlük işler için web arayüzünü kullanın veya aynı işleri terminalden betikleyin."
      },
      {
        "title": "Güvenli yaşam döngüsü",
        "body": "Yedekler, doğrulanan geri yükleme, sağlama toplamlı sürümler, net güncellemeler ve ana klasörlere dokunmayan kaldırma."
      }
    ]
  }
};
