---
layout: ../../components/GuideLayout.astro
title: "Getting started"
description: "The published eikopixel crates install with Cargo; crate names and versions are the ones on crates.io."
---

The eikopixel crates are Rust packages published on crates.io. The eikopixel-png crate lives in the eikopixel/eikopixel-png repository; the eikopixel and eikopixel-dib crates live in the eikogram/eikogram-emf-ruby repository. They install with Cargo, and each crate installs independently. The Ruby gem eikopixel-png, the pure-Ruby PNG validator of the same name, lives in the eikopixel/eikopixel-png-ruby repository.

## Installation

The super-model and its two format models install with Cargo:

```sh
cargo add eikopixel
cargo add eikopixel-png
cargo add eikopixel-dib
```

`eikopixel` is published at 0.1.0, `eikopixel-png` at 0.2.0 and `eikopixel-dib` at 0.1.0. The crates.io pages are linked from the [projects page](/projects/) and from the home page quickstart.

## What the crates are

`eikopixel` is the Eikogram Pixel Model: the format-free raster Surface, the ToSurface and FromSurface projection traits, and the shared LossReport. `eikopixel-png` is the Eikopixel PNG chunk-tree model, with strict decode, a pixel surface and a byte-faithful serializer. `eikopixel-dib` is the Eikopixel Windows DIB model, with its header zoo, pixel decode and serializer.

## Where to go next

The [Surface page](/guide/surface/) describes the pixel surface that the traits project into, and the [projection traits page](/guide/traits/) describes ToSurface, FromSurface and the shared LossReport. The vector sibling eikogram is at [eikogram.org](https://www.eikogram.org/).
