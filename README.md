# ReWildDart · 归野种镖

[Visit the bilingual website](https://rewilddart.supportivemorningglory256.chatgpt.site/)

ReWildDart GY–02F is a proposed foldable seed carrier for aerial reseeding of degraded sandy grassland. The website presents its mechanism, design estimates, field validation plan and team. Capacity, deployment and burial targets remain to be validated in prototype and field trials.

## Run locally

Open `index.html` in a modern browser, or serve the folder with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/). No build, API key or package installation is needed. The website opens in English. Choose **中文** to switch to Chinese.

## Files

- `index.html` and `style.css` contain the page structure, inline diagrams and responsive styles.
- `main.js` manages language switching, the comparison slider, evidence panels, the hopper calculator and the moisture model.
- `wind.js` draws interactive seeds and synthesizes optional ambient audio.
- `film.html` includes the complete WebGL animation, Three.js, textures and playback logic. Open it with `?lang=zh` for Chinese captions.
- `motion-0.webp` through `motion-5.webp` are six frames from the animation for browsers without WebGL.
- `mark.svg` is the ReWildDart brand mark.

## Sources and credits

Data citations are linked in the website. The comparison photographs show different landscapes. Neither shows a ReWildDart trial result.

- [Sand dunes by Saban Onay](https://unsplash.com/photos/orange-sand-dunes-with-desert-shrubs-Ca_aL6T_AIw)
- [Grassland by Nick Night](https://unsplash.com/photos/rolling-green-hills-bathed-in-soft-sunlight-AI5xGNAJdYo)
- [Deadvlei by NIR HIMI](https://unsplash.com/photos/a-lone-figure-stands-on-a-sand-dune-at-sunset-gzxxKNmrwHY)
- [Unsplash License](https://unsplash.com/license)
- Manrope is supplied under the [SIL Open Font License](Manrope-license.txt).
- Three.js is bundled under the MIT license in `film.html`.

## 中文说明

本仓库收录归野种镖中英文官网的完整静态源码和运行素材。可直接打开 `index.html`，也可按照上面的命令启动本地预览。首屏可拖动比较两种真实地貌，动画支持分段播放。交互计算器显示的是预计合格展开数，入土率和幼苗存活率仍待验证。
