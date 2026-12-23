<p align="center">
  <img src="assets/pausa128.png" width="80" height="80" alt="">
</p>

<h1 align="center">Pausa</h1>

<p align="center"><strong>A pause for a fresh start.</strong></p>

<p align="center">
  <a href="https://pausa-psi-nine.vercel.app/en.html">Website</a> ·
  <a href="https://pausa-psi-nine.vercel.app/pausa-brave.zip">Download for Brave</a> ·
  <a href="https://pausa-psi-nine.vercel.app/privacy.html">Privacy</a> ·
  <a href="README.md">Português</a>
</p>

**Pausa** is a free extension for Brave on desktop. When it blocks an adult site, it offers a Bible reflection, a prayer and a practical next step. You can also start a pause whenever you need one.

![Pausa showing five reflection themes and a practical step](assets/en1.webp)

## Features

| Feature | What you can do |
| --- | --- |
| Browsing protection | Block domains, manage exceptions and schedule additional protection. |
| Quick help | Choose **I need help now** for guided breathing, reflection and prayer. |
| Daily devotional | Explore 50 readings across five themes, save favorites and set a discreet reminder on the toolbar icon. |
| My journey | Follow a 30-day plan, keep a journal and track progress at your own pace. |
| Personalization | Choose English or Portuguese, light or dark themes and optional instrumental music. |

<details>
<summary>Preview the devotional and 30-day plan</summary>

![Daily devotional](assets/en2.webp)
![Restoration plan](assets/en5.webp)

</details>

## Install in Brave

**Version 2.7.0** · Desktop · Manual installation · Manifest V3

1. [Download the extension ZIP](https://pausa-psi-nine.vercel.app/pausa-brave.zip) and extract it to a permanent location.
2. Open `brave://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `pausa` folder containing `manifest.json`.
4. Choose **English** in the welcome guide and pin Pausa to the toolbar.

> **Missing manifest?** Open the extracted folder and select the directory containing `manifest.json` directly.

**Test the filter.** Open **Settings → Protection**, enable **Test blocking** and save. Visit [example.com](https://example.com/) to confirm the redirect. Then turn the test off and save again.

**Updates.** Replace the files in the same folder and click **Reload** in `brave://extensions`. Check that protection is active.

<details>
<summary>Check the integrity of the 2.7.0 ZIP</summary>

Compare the SHA-256 of `pausa-brave.zip` against this value.

```text
e4ff215b6c7f265159f7248f472dd037c3fb05cbe3e68de573519e93666eec76
```

</details>

## Privacy and limits

Filtering and image analysis run on your device. Pausa requires no account and does not log attempted visits. Brave manages its own browsing history.

- Journal entries have no separate encryption. Anyone with access to your browser profile can read them.
- The optional PIN protects sensitive settings. Brave still lets you disable or uninstall the extension.
- Filters can miss explicit content or hide legitimate material. Image analysis is experimental and does not classify videos.

The [privacy policy](https://pausa-psi-nine.vercel.app/privacy.html) explains what is stored and how to delete it.

## Source and contributions

This repository contains the static website deployed on Vercel and [pausa-brave.zip](./pausa-brave.zip), which includes the editable extension source.

| Path | Contents |
| --- | --- |
| `index.html`, `en.html` | Portuguese and English homepages |
| `site.css`, `site.js`, `assets/` | Styling, interactions, fonts and images |
| `privacidade.html`, `privacy.html` | Privacy policies |
| `pausa-brave.zip → pausa/` | Manifest, filters, interface, readings and licenses |
| `pausa/fonte-modelo/` inside the ZIP | Build source for the on-device classifier |

Read the [contribution guide in Portuguese](CONTRIBUTING.md) for setup, testing and commit conventions. Use fictional data and remove personal information from screenshots when [reporting issues](https://github.com/chrysto1/pausa/issues).

## License and credits

Copyright © 2026 [chrysto1](https://github.com/chrysto1). The original website and extension code is distributed under the [GNU GPL version 3 only](LICENSE) (`GPL-3.0-only`), without warranty. When redistributing modified versions, preserve copyright and license notices, document changes and provide the corresponding source under the GPL.

The name and logo identify the official project. The code license does not grant trademark rights or endorsement. Independent photographs and devotional texts are outside the code license.

Pausa uses HaGeZi NSFW, NSFWJS, TensorFlow.js, Lucide, Lora and DM Sans. See [assets](assets/) and the ZIP for third-party licenses, including details in `pausa/BASE.txt` and `pausa/AVISOS.txt`.

**[Buy me a coffee on Ko-fi](https://ko-fi.com/chrysto)** · Support is voluntary. All features are free.
