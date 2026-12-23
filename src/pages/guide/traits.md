---
layout: ../../components/GuideLayout.astro
title: "Projection traits"
description: "ToSurface and FromSurface are the projection traits that connect a format model to the eikopixel Surface; the shared LossReport records the losses a projection incurred."
---

The projection traits connect a format model to the format-free raster Surface. A format model implements them in its own crate, so the format vocabulary stays with the format and the super-model stays free of it.

## ToSurface and FromSurface

`ToSurface` projects a format model onto the eikopixel Surface: the model reads its own format, and the projection produces a Surface. `FromSurface` projects a Surface back into the format model, which can then serialize its format. Both traits are defined by `eikopixel`; the implementation lives in the format model's crate.

## The shared LossReport

A projection does not always carry every detail across. The shared `LossReport` is the type through which the traits report those losses; it is shared by the projection traits, so every format model reports loss in the same terms.

## The implementors

`eikopixel-png` and `eikopixel-dib` are the first format models that implement the traits in their own crates. `eikopixel-png` is the Eikopixel PNG chunk-tree model — strict decode, pixel surface, byte-faithful serializer — published on crates.io at 0.2.0. `eikopixel-dib` is the Eikopixel Windows DIB model — header zoo, pixel decode, serializer — published on crates.io at 0.1.0. The super-model itself is published on crates.io at `eikopixel` 0.1.0. The eikopixel-png crate lives in the eikopixel/eikopixel-png repository, the eikopixel and eikopixel-dib crates live in the eikogram/eikogram-emf-ruby repository, and the Ruby gem of the same name, the pure-Ruby PNG validator, lives in the eikopixel/eikopixel-png-ruby repository.

## The vector sibling

eikogram, the Eikogram Drawing Model, is the vector super-model and the sibling of eikopixel. Its site is [eikogram.org](https://www.eikogram.org/); the two super-models stand side by side, one for vector drawings and one for pixel surfaces.
