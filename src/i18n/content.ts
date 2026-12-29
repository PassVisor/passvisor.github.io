export type Locale = "en" | "vi";

export interface SiteCopy {
  lang: Locale;
  nav: {
    features: string;
    security: string;
    download: string;
    privacy: string;
    toggleTheme: string;
    switchLang: string;
    switchLangHref: (path: string) => string;
  };
  home: {
    metaTitle: string;
    metaDesc: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    heroAlt: string;
    pillars: { title: string; body: string }[];
    totp: {
      title: string;
      body: string;
      alt: string;
    };
    sync: {
      title: string;
      body: string;
      providers: string[];
      alt: string;
    };
    mobile: {
      title: string;
      body: string;
      points: string[];
      alt: string;
    };
    closing: {
      title: string;
      body: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
  download: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    latestLabel: string;
    loadingVersion: string;
    directHint: string;
    windowsTitle: string;
    windowsInstaller: string;
    windowsInstallerNote: string;
    windowsMsi: string;
    windowsPortable: string;
    windowsPortableNote: string;
    androidTitle: string;
    androidApk: string;
    androidApkNote: string;
    androidPlay: string;
    extensionTitle: string;
    extensionDesc: string;
    extensionCta: string;
    verifyTitle: string;
    verifyDesc: string;
    copyBtn: string;
    copiedBtn: string;
    checksumFile: string;
    allReleases: string;
  };
  security: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    sections: { title: string; summary: string; details: string[] }[];
    reportTitle: string;
    reportBody: string;
    reportCta: string;
  };
  privacy: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  terms: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  footer: {
    tagline: string;
    credit: string;
    license: string;
    links: {
      download: string;
      security: string;
      privacy: string;
      terms: string;
      github: string;
    };
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  en: {
    lang: "en",
    nav: {
      features: "Overview",
      security: "Security",
      download: "Download",
      privacy: "Privacy",
      toggleTheme: "Switch color theme",
      switchLang: "VI",
      switchLangHref: (path) => (path === "/" ? "/vi/" : `/vi${path}`),
    },
    home: {
      metaTitle: "PassVisor — Keep every key safe",
      metaDesc:
        "A calm, local-first password manager, 2FA authenticator, and passkey vault for Windows and Android. No cloud account required.",
      headline: "Keep every key safe.",
      subtitle:
        "A calm, local-first password manager for Windows and Android. Your vault stays encrypted on your device — no account, no subscription, no tracking.",
      primaryCta: "Download for Windows",
      secondaryCta: "How security works",
      heroAlt: "PassVisor desktop vault showing saved logins, strong passwords, and a live 2FA code",
      pillars: [
        {
          title: "Stays on your device",
          body: "Everything is encrypted locally before it ever touches disk. There is no PassVisor server holding your vault.",
        },
        {
          title: "No account required",
          body: "Install and start immediately. No sign-up wall, no email verification, and no telemetry in the background.",
        },
        {
          title: "Open source, free forever",
          body: "Published under GPL-3.0 on GitHub so anyone can inspect the code, verify builds, or compile from source.",
        },
      ],
      totp: {
        title: "Passwords, passkeys, and 2FA in one quiet place.",
        body: "Generate strong passwords, sign in with passkeys, and view live 6-digit verification codes right beside each login — without juggling a separate authenticator app.",
        alt: "PassVisor 2FA Authenticator screen showing live 6-digit codes for seven accounts",
      },
      sync: {
        title: "Sync through storage you already trust.",
        body: "Keep your phone and computer in sync using your own cloud account or a shared folder. Every update is encrypted on your device first, so your storage provider only sees scrambled files.",
        providers: ["Google Drive", "OneDrive", "S3 / R2", "WebDAV", "Local Folder"],
        alt: "PassVisor Cloud Sync settings connected to Google Drive App Data",
      },
      mobile: {
        title: "Built for both Windows and Android.",
        body: "Unlock with Windows Hello or Android biometrics, autofill logins across apps and browsers, or carry the Windows True Portable edition on a USB drive without installing a thing.",
        points: [
          "Native Windows installer and zero-install True Portable ZIP",
          "Android 8.0+ with system Autofill and biometric unlock",
          "Companion browser extension for Chrome, Edge, Brave, and Firefox",
        ],
        alt: "PassVisor Android app showing a dark vault list with favorites and labels",
      },
      closing: {
        title: "Own your passwords again.",
        body: "Download PassVisor directly for Windows or Android and verify every release with SHA-256.",
        primaryCta: "Download PassVisor",
        secondaryCta: "Inspect source on GitHub",
      },
    },
    download: {
      metaTitle: "Download — PassVisor",
      metaDesc:
        "Download PassVisor directly for Windows (Installer, MSI, True Portable ZIP) and Android (APK). Verify every file with SHA-256.",
      title: "Download PassVisor",
      subtitle:
        "Direct downloads served from official GitHub Releases. Pick your platform below — no account required.",
      latestLabel: "Latest release",
      loadingVersion: "Checking latest release…",
      directHint: "Clicks start downloading the installer directly.",
      windowsTitle: "Windows (64-bit)",
      windowsInstaller: "Download Installer (.exe)",
      windowsInstallerNote: "Recommended for most users. Includes signed automatic updates.",
      windowsMsi: "MSI Package (.msi)",
      windowsPortable: "True Portable (.zip)",
      windowsPortableNote: "Runs from any folder or USB drive. Leaves nothing behind on the host PC.",
      androidTitle: "Android (8.0+)",
      androidApk: "Download Signed APK",
      androidApkNote: "Universal arm64-v8a release signed by MinkWungNe Studio.",
      androidPlay: "Google Play (Closed Testing)",
      extensionTitle: "Browser Extension",
      extensionDesc:
        "Connect Chrome, Edge, Brave, or Firefox to PassVisor Desktop for autofill and passkeys.",
      extensionCta: "View setup guide",
      verifyTitle: "Verify file integrity",
      verifyDesc:
        "Compare the SHA-256 checksum of any downloaded file against the official SHA256SUMS.txt published with each release.",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      checksumFile: "Download SHA256SUMS.txt",
      allReleases: "View all releases on GitHub",
    },
    security: {
      metaTitle: "Security — PassVisor",
      metaDesc:
        "Technical overview of PassVisor's zero-knowledge architecture: Argon2id, XChaCha20-Poly1305, offline WebView CSP, and memory hygiene.",
      title: "Security Architecture",
      subtitle:
        "Everything security researchers and power users need to know about how PassVisor protects your vault.",
      sections: [
        {
          title: "Zero-Knowledge Cryptography",
          summary: "Built in Rust using audited primitives with strict per-entry encryption.",
          details: [
            "Master key derived via Argon2id (RFC 9106): 64 MiB memory, 3 iterations, 2 lanes.",
            "Every vault entry, attachment, and sync envelope is encrypted independently with XChaCha20-Poly1305 (0x01 versioned AEAD) and a fresh 192-bit CSPRNG nonce.",
            "Passkeys use native ECDSA P-256 and RFC 8949 CBOR encoding inside the Rust core.",
          ],
        },
        {
          title: "Offline WebView & Memory Hygiene",
          summary: "The UI layer never makes network requests and sensitive buffers are zeroed on drop.",
          details: [
            "Strict Content Security Policy keeps the Tauri WebView 100% offline. Optional cloud sync and update checks run exclusively in Rust TLS or native platform APIs.",
            "Master keys and decrypted fields are wrapped in zeroize::Zeroizing with automatic background RAM sweeping, configurable auto-lock, and 30-second clipboard clearing.",
            "Exports require Master Password re-authentication for every format (.pvbackup, encrypted JSON, CSV).",
          ],
        },
        {
          title: "Hardware Unlock & Sync Safety",
          summary: "OS-backed key wrapping and conflict-safe encrypted sync deltas.",
          details: [
            "Biometric unlock binds to Windows Hello (TPM CNG / DPAPI), Windows FIDO2 security keys, and Android BiometricPrompt + AndroidKeyStore.",
            "BYOS Cloud Sync encrypts delta and checkpoint envelopes with AAD binding before uploading to Google Drive (appDataFolder), OneDrive (App Folder), S3/R2, WebDAV, or local folders.",
            "Android builds enforce FLAG_SECURE and android:allowBackup=\"false\".",
          ],
        },
      ],
      reportTitle: "Responsible Disclosure",
      reportBody:
        "Found a security issue? Please report it privately through GitHub Security Advisories instead of opening a public issue.",
      reportCta: "Report a vulnerability",
    },
    privacy: {
      metaTitle: "Privacy Policy — PassVisor",
      metaDesc:
        "PassVisor collects no telemetry, operates no backend servers, and never sees your passwords.",
      title: "Privacy Policy",
      updated: "Last updated: December 29, 2026",
      intro:
        "PassVisor is developed by MinkWungNe Studio as an offline-first, zero-knowledge password manager for Windows, Android (com.minkwungne.passvisor), and desktop browsers.",
      sections: [
        {
          heading: "1. No Servers, No Accounts, No Tracking",
          paragraphs: [
            "MinkWungNe Studio does not operate backend servers for PassVisor, does not create or host user accounts, and cannot access, read, or recover your Master Password, logins, passkeys, 2FA secrets, notes, or attachments.",
            "PassVisor contains zero analytics, zero advertising SDKs, and zero crash-reporting telemetry.",
          ],
        },
        {
          heading: "2. Local Storage & Optional Cloud Sync",
          paragraphs: [
            "All vault data is encrypted locally on your device using Argon2id and XChaCha20-Poly1305 before being saved to SQLite.",
            "If you choose to enable Cloud Sync (Google Drive, OneDrive, S3-compatible storage, WebDAV, or a synced folder), PassVisor uploads only end-to-end encrypted vault envelopes directly between your device and your chosen storage provider.",
            "For Google Drive, PassVisor requests only the restricted drive.appdata scope, which limits access strictly to a hidden app-specific folder and cannot read your personal Drive files. PassVisor's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
          ],
        },
        {
          heading: "3. Optional Network Features",
          paragraphs: [
            "Update Checks: When enabled in Settings, PassVisor Desktop checks official GitHub Releases metadata (PassVisor/PassVisor) to notify you of new versions, and PassVisor for Android uses Google Play In-App Updates. No vault data or personal identifiers are transmitted.",
            "Leak Checks (Opt-In): When you manually run a password leak check, PassVisor sends only the first 5 characters of a SHA-1 hash (k-Anonymity) to Have I Been Pwned from the Rust backend.",
          ],
        },
        {
          heading: "4. Contact",
          paragraphs: [
            "Developer: MinkWungNe Studio — Support: minkwungne.support@gmail.com",
            "Source code & issue tracker: https://github.com/PassVisor/PassVisor",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Terms of Use — PassVisor",
      metaDesc: "Open-source license and terms of use for PassVisor.",
      title: "Terms of Use",
      updated: "Last updated: December 29, 2026",
      intro:
        "PassVisor is free, open-source software released under the GNU General Public License v3.0 (GPL-3.0).",
      sections: [
        {
          heading: "1. Zero-Knowledge Responsibility",
          paragraphs: [
            "Because PassVisor stores and encrypts your vault solely under keys you control, MinkWungNe Studio cannot reset your Master Password or recover lost data.",
            "You are responsible for remembering your Master Password, storing your Recovery Key safely, and keeping regular encrypted backups.",
          ],
        },
        {
          heading: "2. Open-Source License & Warranty",
          paragraphs: [
            "PassVisor is provided \"as is\" without warranty of any kind, to the extent permitted by applicable law, as detailed in the GPL-3.0 license included in the repository.",
          ],
        },
        {
          heading: "3. Third-Party Storage Providers",
          paragraphs: [
            "If you connect Google Drive, OneDrive, S3, or WebDAV for optional cloud sync, your use of those services remains subject to their respective terms and privacy policies.",
          ],
        },
      ],
    },
    footer: {
      tagline: "Keep every key safe.",
      credit: "Built by MinkWungNe Studio",
      license: "Open Source · GPL-3.0",
      links: {
        download: "Download",
        security: "Security",
        privacy: "Privacy Policy",
        terms: "Terms",
        github: "GitHub",
      },
    },
  },
  vi: {
    lang: "vi",
    nav: {
      features: "Tổng quan",
      security: "Bảo mật",
      download: "Tải xuống",
      privacy: "Quyền riêng tư",
      toggleTheme: "Đổi giao diện sáng tối",
      switchLang: "EN",
      switchLangHref: (path) => {
        const clean = path.replace(/^\/vi/, "") || "/";
        return clean;
      },
    },
    home: {
      metaTitle: "PassVisor — Giữ mọi khóa luôn an toàn",
      metaDesc:
        "Trình quản lý mật khẩu, mã 2FA và Passkey ưu tiên ngoại tuyến cho Windows và Android. Không cần tài khoản đám mây.",
      headline: "Giữ mọi khóa luôn an toàn.",
      subtitle:
        "Trình quản lý mật khẩu gọn nhẹ, chạy ngay trên thiết bị cho Windows và Android. Dữ liệu luôn được khóa trên máy bạn — không cần tạo tài khoản, không thuê bao, không theo dõi.",
      primaryCta: "Tải cho Windows",
      secondaryCta: "Xem cách bảo mật",
      heroAlt: "Giao diện PassVisor trên máy tính hiển thị tài khoản, mật khẩu mạnh và mã 2FA trực tiếp",
      pillars: [
        {
          title: "Nằm trọn trên thiết bị của bạn",
          body: "Mọi dữ liệu được mã hóa ngay trên máy trước khi lưu xuống ổ đĩa. Không có máy chủ nào của chúng tôi giữ kho mật khẩu của bạn.",
        },
        {
          title: "Không cần tạo tài khoản",
          body: "Cài đặt và dùng ngay lập tức. Không bước đăng ký, không yêu cầu email, không thu thập dữ liệu ngầm.",
        },
        {
          title: "Mã nguồn mở, miễn phí mãi mãi",
          body: "Công khai mã nguồn theo giấy phép GPL-3.0 trên GitHub để bất kỳ ai cũng có thể kiểm tra và xác minh.",
        },
      ],
      totp: {
        title: "Mật khẩu, Passkey và mã 2FA gọn trong một nơi.",
        body: "Tạo mật khẩu mạnh, đăng nhập 1 chạm với Passkey và xem mã xác thực 6 số đếm ngược ngay cạnh từng tài khoản — không cần cài thêm ứng dụng Authenticator rời.",
        alt: "Màn hình 2FA Authenticator của PassVisor hiển thị mã 6 số trực tiếp cho nhiều tài khoản",
      },
      sync: {
        title: "Đồng bộ qua đám mây bạn đã tin dùng.",
        body: "Giữ dữ liệu đồng nhất giữa điện thoại và máy tính bằng chính tài khoản đám mây hoặc thư mục cá nhân của bạn. Mọi thay đổi đều được mã hóa trên máy trước khi tải lên.",
        providers: ["Google Drive", "OneDrive", "S3 / R2", "WebDAV", "Thư mục cục bộ"],
        alt: "Cài đặt đồng bộ đám mây PassVisor đang kết nối Google Drive App Data",
      },
      mobile: {
        title: "Đồng nhất trên cả Windows và Android.",
        body: "Mở khóa nhanh bằng Windows Hello hoặc vân tay trên Android, tự động điền mật khẩu trên ứng dụng và trình duyệt, hoặc chép bản Windows Portable vào USB để cắm máy nào dùng máy đó.",
        points: [
          "Bản cài đặt Windows chính thức và bản Portable (.zip) không cần cài",
          "Android 8.0+ hỗ trợ Tự động điền hệ thống & mở khóa sinh trắc học",
          "Tiện ích mở rộng cho trình duyệt Chrome, Edge, Brave và Firefox",
        ],
        alt: "Ứng dụng PassVisor trên Android hiển thị danh sách kho mật khẩu nền tối",
      },
      closing: {
        title: "Làm chủ hoàn toàn mật khẩu của bạn.",
        body: "Tải trực tiếp PassVisor cho Windows hoặc Android và dễ dàng kiểm tra tính toàn vẹn từng bản phát hành bằng mã SHA-256.",
        primaryCta: "Tải PassVisor",
        secondaryCta: "Xem mã nguồn trên GitHub",
      },
    },
    download: {
      metaTitle: "Tải xuống — PassVisor",
      metaDesc:
        "Tải trực tiếp PassVisor cho Windows (Installer, MSI, Portable ZIP) và Android (APK) từ GitHub Releases chính thức.",
      title: "Tải xuống PassVisor",
      subtitle:
        "Tải trực tiếp từ GitHub Releases chính thức. Chọn nền tảng bên dưới — không cần đăng nhập.",
      latestLabel: "Phiên bản mới nhất",
      loadingVersion: "Đang kiểm tra phiên bản mới nhất…",
      directHint: "Bấm nút sẽ tải thẳng bộ cài về máy.",
      windowsTitle: "Windows (64-bit)",
      windowsInstaller: "Tải bộ cài đặt (.exe)",
      windowsInstallerNote: "Khuyên dùng cho đa số người dùng. Có sẵn cập nhật tự động có chữ ký số.",
      windowsMsi: "Gói cài MSI (.msi)",
      windowsPortable: "Bản Portable (.zip)",
      windowsPortableNote: "Chạy ngay từ thư mục bất kỳ hoặc USB. Không để lại dấu vết trên máy mượn.",
      androidTitle: "Android (8.0+)",
      androidApk: "Tải file APK chính thức",
      androidApkNote: "Bản phát hành arm64-v8a có chữ ký số từ MinkWungNe Studio.",
      androidPlay: "Google Play (Đang thử nghiệm kín)",
      extensionTitle: "Tiện ích trình duyệt",
      extensionDesc:
        "Kết nối Chrome, Edge, Brave hoặc Firefox với PassVisor Desktop để tự điền mật khẩu và Passkey.",
      extensionCta: "Xem hướng dẫn cài",
      verifyTitle: "Xác minh tính toàn vẹn file (SHA-256)",
      verifyDesc:
        "Đối chiếu mã SHA-256 của file vừa tải với file SHA256SUMS.txt công bố kèm mỗi bản phát hành.",
      copyBtn: "Sao chép",
      copiedBtn: "Đã chép",
      checksumFile: "Tải SHA256SUMS.txt",
      allReleases: "Xem tất cả bản phát hành trên GitHub",
    },
    security: {
      metaTitle: "Bảo mật — PassVisor",
      metaDesc:
        "Tổng quan kỹ thuật kiến trúc Zero-Knowledge của PassVisor: Argon2id, XChaCha20-Poly1305, WebView CSP ngoại tuyến và làm sạch bộ nhớ.",
      title: "Kiến trúc Bảo mật",
      subtitle:
        "Thông số kỹ thuật dành cho người dùng chuyên sâu và chuyên gia đánh giá an toàn thông tin.",
      sections: [
        {
          title: "Mật mã Zero-Knowledge",
          summary: "Xây dựng bằng Rust với các thuật toán chuẩn hóa và mã hóa độc lập từng mục.",
          details: [
            "Dẫn xuất khóa chính bằng Argon2id (RFC 9106): 64 MiB RAM, 3 vòng lặp, 2 luồng.",
            "Từng mục lưu trữ, tệp đính kèm và gói đồng bộ được mã hóa độc lập bằng XChaCha20-Poly1305 (AEAD phiên bản 0x01) với nonce 192-bit ngẫu nhiên.",
            "Passkey xử lý chuẩn ECDSA P-256 và mã hóa CBOR (RFC 8949) ngay trong lõi Rust.",
          ],
        },
        {
          title: "WebView ngoại tuyến & Vệ sinh bộ nhớ RAM",
          summary: "Tầng giao diện không kết nối mạng và vùng nhớ nhạy cảm tự xóa sạch khi giải phóng.",
          details: [
            "Chính sách CSP khóa chặt WebView ngoại tuyến 100%. Đồng bộ đám mây và kiểm tra cập nhật chỉ chạy ở tầng Rust TLS hoặc API hệ thống.",
            "Khóa chính và dữ liệu giải mã bọc trong zeroize::Zeroizing, tự động quét RAM định kỳ, khóa tự động theo thời gian và xóa clipboard sau 30 giây.",
            "Mọi thao tác xuất dữ liệu (.pvbackup, JSON mã hóa, CSV) đều yêu cầu xác thực lại Mật khẩu chính.",
          ],
        },
        {
          title: "Mở khóa phần cứng & Đồng bộ an toàn",
          summary: "Bọc khóa bằng phần cứng thiết bị và đồng bộ dạng delta có xác thực AAD.",
          details: [
            "Hỗ trợ Windows Hello (TPM CNG / DPAPI), khóa cứng FIDO2 và Android BiometricPrompt + AndroidKeyStore.",
            "BYOS Cloud Sync mã hóa toàn bộ gói delta/checkpoint kèm AAD trước khi tải lên Google Drive (appDataFolder), OneDrive (App Folder), S3/R2, WebDAV hoặc thư mục cục bộ.",
            "Bản Android bật sẵn FLAG_SECURE và android:allowBackup=\"false\".",
          ],
        },
      ],
      reportTitle: "Báo cáo lỗ hổng có trách nhiệm",
      reportBody:
        "Phát hiện vấn đề bảo mật? Vui lòng gửi báo cáo riêng tư qua GitHub Security Advisories thay vì mở Issue công khai.",
      reportCta: "Gửi báo cáo bảo mật",
    },
    privacy: {
      metaTitle: "Chính sách Quyền riêng tư — PassVisor",
      metaDesc:
        "PassVisor không thu thập dữ liệu đo đạc, không vận hành máy chủ và không bao giờ thấy mật khẩu của bạn.",
      title: "Chính sách Quyền riêng tư",
      updated: "Cập nhật lần cuối: 29/12/2026",
      intro:
        "PassVisor được phát triển bởi MinkWungNe Studio dưới dạng ứng dụng quản lý mật khẩu ngoại tuyến, không biết dữ liệu người dùng (Zero-Knowledge) cho Windows, Android (com.minkwungne.passvisor) và tiện ích trình duyệt.",
      sections: [
        {
          heading: "1. Không máy chủ, không tài khoản, không theo dõi",
          paragraphs: [
            "MinkWungNe Studio không vận hành máy chủ lưu trữ cho PassVisor, không tạo tài khoản người dùng và không thể truy cập, đọc hay khôi phục Mật khẩu chính, thông tin đăng nhập, Passkey, mã 2FA, ghi chú hay tệp đính kèm của bạn.",
            "PassVisor không tích hợp công cụ phân tích hành vi, không SDK quảng cáo và không gửi báo cáo sự cố ngầm.",
          ],
        },
        {
          heading: "2. Lưu trữ cục bộ & Đồng bộ đám mây tùy chọn",
          paragraphs: [
            "Toàn bộ dữ liệu kho được mã hóa cục bộ trên thiết bị bằng Argon2id và XChaCha20-Poly1305 trước khi ghi vào SQLite.",
            "Khi bạn chủ động bật Đồng bộ đám mây (Google Drive, OneDrive, S3, WebDAV hoặc thư mục đồng bộ), PassVisor chỉ truyền các gói dữ liệu đã mã hóa đầu cuối trực tiếp giữa thiết bị của bạn và nhà cung cấp lưu trữ bạn chọn.",
            "Với Google Drive, PassVisor chỉ xin quyền giới hạn drive.appdata — chỉ truy cập thư mục ẩn riêng của ứng dụng và không thể đọc tệp cá nhân trên Drive của bạn, tuân thủ đầy đủ chính sách Google API Services User Data Policy (Limited Use).",
          ],
        },
        {
          heading: "3. Các kết nối mạng tùy chọn",
          paragraphs: [
            "Kiểm tra cập nhật: Khi bật trong Cài đặt, PassVisor Desktop đọc thông tin bản phát hành từ GitHub Releases chính thức (PassVisor/PassVisor), còn PassVisor Android dùng Google Play In-App Updates. Không gửi bất kỳ dữ liệu kho hay định danh cá nhân nào.",
            "Kiểm tra lộ mật khẩu (chủ động): Khi bạn bấm kiểm tra, PassVisor chỉ gửi 5 ký tự đầu của mã băm SHA-1 (k-Anonymity) tới Have I Been Pwned từ tầng Rust.",
          ],
        },
        {
          heading: "4. Liên hệ",
          paragraphs: [
            "Nhà phát triển: MinkWungNe Studio — Hỗ trợ: minkwungne.support@gmail.com",
            "Mã nguồn & theo dõi lỗi: https://github.com/PassVisor/PassVisor",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Điều khoản sử dụng — PassVisor",
      metaDesc: "Giấy phép mã nguồn mở và điều khoản sử dụng PassVisor.",
      title: "Điều khoản sử dụng",
      updated: "Cập nhật lần cuối: 29/12/2026",
      intro:
        "PassVisor là phần mềm mã nguồn mở miễn phí, phát hành theo giấy phép GNU General Public License v3.0 (GPL-3.0).",
      sections: [
        {
          heading: "1. Trách nhiệm trong mô hình Zero-Knowledge",
          paragraphs: [
            "Vì PassVisor mã hóa và lưu trữ kho mật khẩu hoàn toàn dưới khóa do bạn nắm giữ, MinkWungNe Studio không thể đặt lại Mật khẩu chính hoặc khôi phục dữ liệu đã mất.",
            "Bạn chịu trách nhiệm ghi nhớ Mật khẩu chính, cất giữ Khóa khôi phục an toàn và sao lưu định kỳ.",
          ],
        },
        {
          heading: "2. Giấy phép mã nguồn mở",
          paragraphs: [
            "PassVisor được cung cấp theo nguyên trạng (\"as is\") theo đúng các điều khoản của giấy phép GPL-3.0 đi kèm trong kho mã nguồn.",
          ],
        },
        {
          heading: "3. Dịch vụ lưu trữ bên thứ ba",
          paragraphs: [
            "Khi bạn kết nối Google Drive, OneDrive, S3 hoặc WebDAV để đồng bộ, việc sử dụng các dịch vụ đó tuân theo điều khoản và chính sách quyền riêng tư của từng nhà cung cấp.",
          ],
        },
      ],
    },
    footer: {
      tagline: "Giữ mọi khóa luôn an toàn.",
      credit: "Phát triển bởi MinkWungNe Studio",
      license: "Mã nguồn mở · GPL-3.0",
      links: {
        download: "Tải xuống",
        security: "Bảo mật",
        privacy: "Quyền riêng tư",
        terms: "Điều khoản",
        github: "GitHub",
      },
    },
  },
};
