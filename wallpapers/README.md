# Fovea Wallpapers

Anti-halation, low-glare 16:9 minimalist wallpapers calibrated to the Fovea Dusk and Fovea Paper palettes, with wide calm negative space in the upper two-thirds for readable desktop icons.

| Fovea Dusk (`fovea-dusk.jpg`) | Fovea Paper (`fovea-paper.jpg`) |
| --- | --- |
| ![Fovea Dusk Wallpaper](fovea-dusk.jpg) | ![Fovea Paper Wallpaper](fovea-paper.jpg) |

## Recoloring Your Own Wallpapers

You can map any existing photo or illustration to Fovea's palette with [lutgen](https://github.com/ozwaldorf/lutgen-rs):

```bash
# Fovea Dusk
lutgen apply input.jpg -o output-dusk.png -- \
  211f1c 2a2723 332f2a 3d3832 dfd7cb 968d80 d8a05e 8eb08e 85aba5 c9b078 cf8b72 cf7470 b594a8

# Fovea Paper
lutgen apply input.jpg -o output-paper.png -- \
  f2ede4 e7e0d3 ddd4c4 cfc6b6 332f2a 736b5e 9e5d18 3f6b47 2f6a66 85641b a64d32 a63a3a 7a4c6b
```
