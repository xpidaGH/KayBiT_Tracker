# Multi-Platform CI/CD & Production Code Signing (`GitHub_Actions.md`)

This guide documents the complete GitHub Actions workflow (`.github/workflows/release-multiplatform.yml`) to build, sign, version, and distribute **KayBiT_Tracker** across **iOS (`.ipa`)**, **Android (`.apk` / `.aab`)**, **macOS Universal (`.dmg` / `.app`)**, **Windows (`.msi` / `.exe`)**, and **Linux (`.deb` / `.AppImage` with PipeWire)** using a parallel 3-runner Build Matrix.

---

## 1. Secure Credential Encoding (Base64) — Bash & PowerShell

Never commit raw `.p12` certificates, `.mobileprovision` profiles, or Android `.jks`/`.keystore` files to GitHub. Convert them into Base64 strings locally, store them in **GitHub Repository Secrets**, and decode them on the fly in runner memory/temp directories during CI execution.

### A. Encoding Locally Before Uploading to GitHub Secrets

#### Bash (macOS / Linux)
```bash
# Encode Apple Distribution Certificate (.p12)
base64 -i ios_distribution.p12 | pbcopy   # macOS (copies to clipboard)
base64 -w 0 ios_distribution.p12          # Linux (single-line output)

# Encode Apple Provisioning Profile (.mobileprovision)
base64 -w 0 KayBiT_AppStore.mobileprovision

# Generate & Encode Android Release Keystore (.jks)
keytool -genkeypair -v -keystore kaybit-release.jks -alias kaybit_key \
  -keyalg RSA -keysize 2048 -validity 10000
base64 -w 0 kaybit-release.jks
```

#### PowerShell Equivalent (Windows)
```powershell
# Encode Apple Distribution Certificate (.p12)
[Convert]::ToBase64String([IO.File]::ReadAllBytes(".\ios_distribution.p12")) | Set-Clipboard

# Encode Apple Provisioning Profile (.mobileprovision)
[Convert]::ToBase64String([IO.File]::ReadAllBytes(".\KayBiT_AppStore.mobileprovision")) | Set-Clipboard

# Generate & Encode Android Release Keystore (.jks)
keytool -genkeypair -v -keystore kaybit-release.jks -alias kaybit_key `
  -keyalg RSA -keysize 2048 -validity 10000
[Convert]::ToBase64String([IO.File]::ReadAllBytes(".\kaybit-release.jks")) | Set-Clipboard
```

### B. Decoding On-the-Fly Inside Runner Memory / Temp

#### Bash (macOS / Linux Runners)
```bash
# Decode Base64 secret into runner temp directory
echo "$ANDROID_KEYSTORE_BASE64" | base64 --decode > "$RUNNER_TEMP/kaybit-release.jks"
```

#### PowerShell Equivalent (Windows Runner)
```powershell
# Decode Base64 secret into runner temp directory
[IO.File]::WriteAllBytes(
  "$env:RUNNER_TEMP\kaybit-release.jks",
  [Convert]::FromBase64String($env:ANDROID_KEYSTORE_BASE64)
)
```

---

## 2. Required GitHub Repository Secrets

Configure the following secrets under **Settings → Secrets and variables → Actions**:

| Secret Name | Platform | Description |
| :--- | :--- | :--- |
| `APPLE_CERT_BASE64` | iOS / macOS | Base64-encoded `.p12` Distribution Certificate |
| `APPLE_CERT_PASSWORD` | iOS / macOS | Password for the `.p12` certificate |
| `APPLE_PROVISION_BASE64` | iOS | Base64-encoded `.mobileprovision` App Store profile |
| `APPLE_TEAM_ID` | iOS / macOS | 10-character Apple Developer Team ID |
| `APPLE_BUNDLE_ID` | iOS / macOS | Bundle identifier (e.g., `com.kaybit.tracker`) |
| `APPLE_PROFILE_NAME` | iOS | Exact Provisioning Profile name |
| `APPLE_API_KEY_ID` | iOS TestFlight | App Store Connect API Key ID |
| `APPLE_API_ISSUER_ID` | iOS TestFlight | App Store Connect Issuer UUID |
| `APPLE_API_PRIVATE_KEY` | iOS TestFlight | Contents of `AuthKey_<ID>.p8` |
| `ANDROID_KEYSTORE_BASE64` | Android | Base64-encoded `.jks` release keystore |
| `ANDROID_KEYSTORE_PASSWORD` | Android | Keystore store password |
| `ANDROID_KEY_ALIAS` | Android | Key alias (`kaybit_key`) |
| `ANDROID_KEY_PASSWORD` | Android | Key password |
| `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | Android Play | JSON key for Google Play Developer API |
| `SLACK_WEBHOOK_URL` | Notifications | Incoming Slack Webhook URL |
| `DISCORD_WEBHOOK_URL` | Notifications | Incoming Discord Webhook URL |
| `SMTP_SERVER` / `SMTP_USER` / `SMTP_PASSWORD` | Notifications | SMTP credentials for team email alerts |

---

## 3. `exportOptions.plist` Layout & Dynamic Secret Injection

Xcode requires an `exportOptions.plist` file to package an `.ipa` for App Store / TestFlight distribution. Keep a template (`ios/exportOptions.template.plist`) in your repo with placeholders, and inject secrets dynamically during the workflow so `TEAM_ID`, `BUNDLE_ID`, and `PROVISIONING_PROFILE_NAME` never appear in source control.

### `ios/exportOptions.template.plist`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>app-store</string>
  <key>teamID</key>
  <string>__APPLE_TEAM_ID__</string>
  <key>uploadBitcode</key>
  <false/>
  <key>uploadSymbols</key>
  <true/>
  <key>signingStyle</key>
  <string>manual</string>
  <key>provisioningProfiles</key>
  <dict>
    <key>__APPLE_BUNDLE_ID__</key>
    <string>__APPLE_PROFILE_NAME__</string>
  </dict>
</dict>
</plist>
```

---

## 4. Complete GitHub Actions Workflow (`.github/workflows/release-multiplatform.yml`)

```yaml
name: KayBiT_Tracker Multi-Platform Build & Release

on:
  push:
    branches:
      - main
    tags:
      - 'v*.*.*'
  release:
    types: [created]
  workflow_dispatch:

env:
  BUILD_NUMBER: ${{ github.run_number }}

jobs:
  # =========================================================================
  # 1. BUILD MATRIX: macOS/iOS, Windows, and Linux/Android
  # =========================================================================
  build-matrix:
    name: Build (${{ matrix.platform }})
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        include:
          - platform: macos-ios
            os: macos-latest
          - platform: windows
            os: windows-latest
          - platform: linux-android
            os: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install Frontend Dependencies
        run: npm ci

      - name: Increment Continuous Build Integer (${{ github.run_number }})
        shell: bash
        run: |
          echo "Setting continuous build integer to ${{ github.run_number }}"
          node -e "
            const fs = require('fs');
            const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
            const base = pkg.version.split('-')[0];
            pkg.version = base + '+${{ github.run_number }}';
            fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
          "

      # ---------------------------------------------------------------------
      # macOS-latest: iOS (.ipa) via Capacitor/Xcode + macOS Universal (.dmg)
      # ---------------------------------------------------------------------
      - name: Install Rust & Universal macOS Targets
        if: matrix.os == 'macos-latest'
        run: |
          rustup target add aarch64-apple-darwin x86_64-apple-darwin

      - name: Import Apple Code-Signing Certificates & Provisioning Profile
        if: matrix.os == 'macos-latest'
        uses: apple-actions/import-codesign-certs@v2
        with:
          p12-file-base64: ${{ secrets.APPLE_CERT_BASE64 }}
          p12-password: ${{ secrets.APPLE_CERT_PASSWORD }}

      - name: Install iOS Provisioning Profile & Generate exportOptions.plist
        if: matrix.os == 'macos-latest'
        env:
          APPLE_TEAM_ID: ${{ secrets.APPLE_TEAM_ID }}
          APPLE_BUNDLE_ID: ${{ secrets.APPLE_BUNDLE_ID }}
          APPLE_PROFILE_NAME: ${{ secrets.APPLE_PROFILE_NAME }}
        run: |
          mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles"
          echo "${{ secrets.APPLE_PROVISION_BASE64 }}" | base64 --decode > "$HOME/Library/MobileDevice/Provisioning Profiles/kaybit.mobileprovision"

          sed -e "s|__APPLE_TEAM_ID__|$APPLE_TEAM_ID|g" \
              -e "s|__APPLE_BUNDLE_ID__|$APPLE_BUNDLE_ID|g" \
              -e "s|__APPLE_PROFILE_NAME__|$APPLE_PROFILE_NAME|g" \
              ios/exportOptions.template.plist > "$RUNNER_TEMP/exportOptions.plist"

      - name: Build & Archive iOS (.ipa) via Capacitor & Xcode
        if: matrix.os == 'macos-latest'
        run: |
          npm run build
          npx cap sync ios
          agvtool new-version -all ${{ github.run_number }} || true
          xcodebuild -workspace ios/App/App.xcworkspace \
            -scheme App \
            -configuration Release \
            -archivePath "$RUNNER_TEMP/KayBiT.xcarchive" \
            archive
          xcodebuild -exportArchive \
            -archivePath "$RUNNER_TEMP/KayBiT.xcarchive" \
            -exportOptionsPlist "$RUNNER_TEMP/exportOptions.plist" \
            -exportPath "$RUNNER_TEMP/ios-export"

      - name: Upload iOS .ipa to TestFlight
        if: matrix.os == 'macos-latest'
        uses: apple-actions/upload-testflight-build@v1
        with:
          app-path: ${{ runner.temp }}/ios-export/App.ipa
          issuer-id: ${{ secrets.APPLE_API_ISSUER_ID }}
          api-key-id: ${{ secrets.APPLE_API_KEY_ID }}
          api-private-key: ${{ secrets.APPLE_API_PRIVATE_KEY }}

      - name: Build macOS Universal Binary (.dmg & .app) via Tauri
        if: matrix.os == 'macos-latest'
        uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          args: --target universal-apple-darwin

      # ---------------------------------------------------------------------
      # windows-latest: Rust + WiX/NSIS -> Windows .exe & .msi via Tauri
      # Note: Unsigned .msi installers trigger Windows SmartScreen; add an EV
      # code-signing certificate or TAURI_SIGNING_PRIVATE_KEY when ready.
      # ---------------------------------------------------------------------
      - name: Setup Rust Toolchain & WiX/NSIS (Windows)
        if: matrix.os == 'windows-latest'
        uses: dtolnay/rust-toolchain@stable

      - name: Build Windows Installers (.exe & .msi) via Tauri
        if: matrix.os == 'windows-latest'
        uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      # ---------------------------------------------------------------------
      # ubuntu-latest: Android (.apk/.aab) + Linux (.deb/.AppImage + PipeWire)
      # ---------------------------------------------------------------------
      - name: Install Linux Tauri & PipeWire Dependencies
        if: matrix.os == 'ubuntu-latest'
        run: |
          sudo apt-get update
          sudo apt-get install -y \
            libwebkit2gtk-4.1-dev \
            build-essential \
            curl \
            wget \
            file \
            libxdo-dev \
            libssl-dev \
            libayatana-appindicator3-dev \
            librsvg2-dev \
            libpipewire-0.3-dev \
            libspa-0.2-dev \
            pkg-config

      - name: Setup Java 17 & Android SDK / NDK
        if: matrix.os == 'ubuntu-latest'
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Setup Android SDK
        if: matrix.os == 'ubuntu-latest'
        uses: android-actions/setup-android@v3

      - name: Build Android .apk & .aab
        if: matrix.os == 'ubuntu-latest'
        run: |
          npm run build
          npx cap sync android
          cd android
          ./gradlew assembleRelease bundleRelease -PversionCode=${{ github.run_number }}

      - name: Sign Android Production .aab
        if: matrix.os == 'ubuntu-latest'
        uses: r0adkll/sign-android-release@v1
        id: sign_app
        with:
          releaseDirectory: android/app/build/outputs/bundle/release
          signingKeyBase64: ${{ secrets.ANDROID_KEYSTORE_BASE64 }}
          alias: ${{ secrets.ANDROID_KEY_ALIAS }}
          keyStorePassword: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          keyPassword: ${{ secrets.ANDROID_KEY_PASSWORD }}

      - name: Publish Signed .aab to Google Play Internal Testing Track
        if: matrix.os == 'ubuntu-latest'
        uses: r0adkll/upload-google-play@v1
        with:
          serviceAccountJsonPlainText: ${{ secrets.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON }}
          packageName: ${{ secrets.APPLE_BUNDLE_ID }}
          releaseFiles: ${{ steps.sign_app.outputs.signedReleaseFile }}
          track: internal
          status: completed

      - name: Build Linux .deb & .AppImage (with PipeWire) via Tauri
        if: matrix.os == 'ubuntu-latest'
        uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      # ---------------------------------------------------------------------
      # Upload Desktop Artifacts for GitHub Release Job
      # ---------------------------------------------------------------------
      - name: Upload Desktop Installers to Workflow Artifacts
        uses: actions/upload-artifact@v4
        with:
          name: desktop-installers-${{ matrix.platform }}
          path: |
            src-tauri/target/**/release/bundle/dmg/*.dmg
            src-tauri/target/**/release/bundle/msi/*.msi
            src-tauri/target/**/release/bundle/nsis/*.exe
            src-tauri/target/**/release/bundle/deb/*.deb
            src-tauri/target/**/release/bundle/appimage/*.AppImage
          if-no-files-found: ignore

  # =========================================================================
  # 2. DESKTOP GITHUB RELEASE & AUTOMATED CHANGELOG GENERATOR
  # =========================================================================
  publish-desktop-release:
    name: Publish Desktop Release & Changelog
    needs: build-matrix
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Download All Desktop Installers
        uses: actions/download-artifact@v4
        with:
          path: release-assets
          merge-multiple: true

      - name: Generate Automated Changelog from Commit Messages
        id: changelog
        run: |
          PREV_TAG=$(git describe --tags --abbrev=0 HEAD^ 2>/dev/null || echo "")
          if [ -z "$PREV_TAG" ]; then
            NOTES=$(git log -n 20 --pretty=format:"- %s (%h)" )
          else
            NOTES=$(git log ${PREV_TAG}..HEAD --pretty=format:"- %s (%h)")
          fi
          echo "CHANGELOG<<EOF" >> $GITHUB_OUTPUT
          echo "## KayBiT_Tracker Build #${{ github.run_number }}" >> $GITHUB_OUTPUT
          echo "" >> $GITHUB_OUTPUT
          echo "### Changes in this Release" >> $GITHUB_OUTPUT
          echo "$NOTES" >> $GITHUB_OUTPUT
          echo "EOF" >> $GITHUB_OUTPUT

      - name: Publish Desktop Assets (.msi, .dmg, .AppImage) to GitHub Releases
        uses: softprops/action-gh-release@v2
        with:
          tag_name: v1.0.${{ github.run_number }}
          name: KayBiT_Tracker v1.0.${{ github.run_number }}
          body: ${{ steps.changelog.outputs.CHANGELOG }}
          files: |
            release-assets/**/*.msi
            release-assets/**/*.dmg
            release-assets/**/*.AppImage
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

  # =========================================================================
  # 3. TEAM NOTIFICATIONS (Slack, Discord & Email on Success or Failure)
  # =========================================================================
  notify-team:
    name: Notify Team (Slack, Discord, Email)
    needs: [build-matrix, publish-desktop-release]
    if: always()
    runs-on: ubuntu-latest
    steps:
      - name: Determine Build Status
        id: status
        run: |
          if [ "${{ needs.build-matrix.result }}" == "success" ] && [ "${{ needs.publish-desktop-release.result }}" == "success" ]; then
            echo "emoji=✅" >> $GITHUB_OUTPUT
            echo "label=SUCCEEDED" >> $GITHUB_OUTPUT
            echo "color=#10B981" >> $GITHUB_OUTPUT
          else
            echo "emoji=❌" >> $GITHUB_OUTPUT
            echo "label=FAILED" >> $GITHUB_OUTPUT
            echo "color=#EF4444" >> $GITHUB_OUTPUT
          fi

      - name: Send Slack Notification
        if: env.SLACK_WEBHOOK_URL != ''
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
        run: |
          curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"${{ steps.status.outputs.emoji }} *KayBiT_Tracker* Build #${{ github.run_number }} *${{ steps.status.outputs.label }}* on \`${{ github.ref_name }}\` (<${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Run>)\"}" \
            "$SLACK_WEBHOOK_URL"

      - name: Send Discord Notification
        if: env.DISCORD_WEBHOOK_URL != ''
        env:
          DISCORD_WEBHOOK_URL: ${{ secrets.DISCORD_WEBHOOK_URL }}
        run: |
          curl -X POST -H 'Content-type: application/json' \
            --data "{\"content\":\"${{ steps.status.outputs.emoji }} **KayBiT_Tracker** Build #${{ github.run_number }} **${{ steps.status.outputs.label }}** (\`${{ github.ref_name }}\`) — ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}\"}" \
            "$DISCORD_WEBHOOK_URL"

      - name: Send Email Notification
        if: env.SMTP_SERVER != ''
        uses: dawidd6/action-send-mail@v3
        env:
          SMTP_SERVER: ${{ secrets.SMTP_SERVER }}
        with:
          server_address: ${{ secrets.SMTP_SERVER }}
          server_port: 587
          username: ${{ secrets.SMTP_USER }}
          password: ${{ secrets.SMTP_PASSWORD }}
          subject: "${{ steps.status.outputs.emoji }} KayBiT_Tracker Build #${{ github.run_number }} ${{ steps.status.outputs.label }}"
          to: engineering@kaybit-tracker.internal
          from: ci-bot@kaybit-tracker.internal
          body: |
            KayBiT_Tracker multi-platform build #${{ github.run_number }} has ${{ steps.status.outputs.label }}.
            Branch/Tag: ${{ github.ref_name }}
            Commit: ${{ github.sha }}
            Workflow Run: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
```
