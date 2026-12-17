---
layout: ../../components/GuideLayout.astro
title: "Getting started"
description: "The published eikopixel crates install with Cargo; crate names and versions are the ones on crates.io."
---

The eikopixel crates are Rust packages published on crates.io and live in the claricle/emf repository. They install with Cargo, and each crate installs independently.

## Installation

The super-model and its two format models install with Cargo:

```sh
cargo add eikopixel
cargo add claricle-png
cargo add claricle-dib
```

`eikopixel` is published at 0.1.0, `claricle-png` at 0.2.0 and `claricle-dib` at 0.1.0. The crates.io pages are linked from the [projects page](/projects/) and from the home page quickstart.

## What the crates are

`eikopixel` is the Eikogram Pixel Model: the format-free raster Surface, the ToSurface and FromSurface projection traits, and the shared LossReport. `claricle-png` is the Claricle PNG chunk-tree model, with strict decode, a pixel surface and a byte-faithful serializer. `claricle-dib` is the Claricle Windows DIB model, with its header zoo, pixel decode and serializer.

## Where to go next

The [Surface page](/guide/surface/) describes the pixel surface that the traits project into, and the [projection traits page](/guide/traits/) describes ToSurface, FromSurface and the shared LossReport. The vector sibling eikogram is at [eikogram.org](https://www.eikogram.org/).
