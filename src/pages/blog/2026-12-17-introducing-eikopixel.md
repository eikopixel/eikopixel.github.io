---
layout: ../../components/BlogPostLayout.astro
title: "Introducing eikopixel: the Eikogram Pixel Model"
date: 2026-12-17
description: "eikopixel is the format-free raster super-model: a pixel Surface, the ToSurface and FromSurface projection traits, and the shared LossReport. This post introduces the model, its first implementors eikopixel-png and eikopixel-dib, and the boundary between the surface and the formats."
authors:
  - Eikopixel Team
---

## The problem

Raster formats share a simple subject, a grid of pixels, and disagree about almost everything else. Portable Network Graphics (PNG) stores an image as a tree of chunks. Windows device-independent bitmap (DIB) stores an image behind one of a family of headers and a pixel array. The two formats describe the same kind of surface in vocabularies that have almost nothing in common, and a tool that reads one of them has no object in which the pixels can be handed to a reader of the other.

A tool that treats raster files as opaque byte streams can copy them and re-encode them, but it has no object that represents the image. Every conversion must be written again for every pair of formats, and every conversion is a translation between two encodings without a shared meaning. When a conversion loses information, because a palette cannot be expressed or a colour space does not survive the trip, nothing in the byte stream records what was lost.

A third failure mode is structural. Most graphics tools give one format the role of the hub, the form through which every other format passes, and the capabilities of the whole system become bounded by the features of that one format. The alternative is to put the shared meaning in a model of its own and to keep each format's vocabulary in the crate that owns the format.

## The model

eikopixel is that model for raster images. It is the Eikogram Pixel Model, the raster super-model of the claricle package map, and it is published on crates.io at 0.1.0 from the eikogram/eikogram-emf-ruby repository. The crate provides a format-free representation of a raster image and the traits that connect the format models to it.

The central type is the `Surface`. A Surface carries a pixel buffer together with its width and height, its stride, its palette, its colour space and its alpha. These are the parts of a raster image that are common to every raster format: the pixels themselves, the geometry of the buffer, the colour table where a format uses one, the colour space of the values, and the representation of transparency.

The projection traits are `ToSurface` and `FromSurface`. A format model implements `ToSurface` to project its own model onto a Surface, and `FromSurface` to construct its model from a Surface. Both traits share the `LossReport`, through which a projection reports what it could not carry across. The traits and the report are defined by eikopixel, and their implementation lives in the format model's own crate.

## The boundary

The boundary of eikopixel is stated in the crate itself: it declares no format-specific vocabulary and does no format I/O. It does not know a chunk from a header, and it does not read or write a file. The format vocabulary and the bytes of a format stay in the format model's crate, where the parser, the pixel decode and the serializer of that format live. The super-model holds the shared meaning, the Surface and the two traits, and the format models project through them.

This division has a practical consequence. A format model can be added to the package map without changing eikopixel, because a new implementor needs only to implement the traits; and a reader of the model can work with pixels without depending on any format crate.

## The implementors

Two format models implement the traits in their own crates: eikopixel-png lives in the eikopixel/eikopixel-png repository, and eikopixel-dib is published from the eikogram/eikogram-emf-ruby repository.

`eikopixel-png` is the Eikopixel PNG chunk-tree model. It provides strict decode, a pixel surface and a byte-faithful serializer, and it is published on crates.io at 0.2.0. The Ruby gem of the same name is the pure-Ruby PNG validator in the eikopixel/eikopixel-png-ruby repository.

`eikopixel-dib` is the Eikopixel Windows DIB model. It provides the header zoo, pixel decode and a serializer, and it is published on crates.io at 0.1.0.

The EMF vector model, eikogram-emf, is not one of them: it projects through the eikogram drawing model rather than through eikopixel.

## The sibling

eikogram, the Eikogram Drawing Model, is the vector super-model of the same package map, and eikopixel is its raster peer. eikogram holds the vector drawing model and has its own site at [eikogram.org](https://www.eikogram.org/); eikopixel holds the pixel surface. The hub and tool of the package map is claricle at [github.com/claricle](https://github.com/claricle), and the eikopixel organisation at [github.com/eikopixel](https://github.com/eikopixel) carries the raster family — the super-model, the format models and this site. The vector family lives in the eikogram organisation at [github.com/eikogram](https://github.com/eikogram), matrix symbols in the eikomatrix organisation, and linear bar codes in the eikobar organisation.

## The register

The register of this site states what each project is, and the projects page links every crate to its repository and its crates.io page.

| Crate | Role | Published |
|-------|------|-----------|
| eikopixel | Super-model: the Surface, ToSurface and FromSurface, LossReport | 0.1.0 |
| eikopixel-png | Format model: PNG chunk-tree model | 0.2.0 |
| eikopixel-dib | Format model: Windows DIB model | 0.1.0 |

## Getting started

Each crate installs independently with Cargo. The super-model and its two implementors are added with:

```sh
cargo add eikopixel
cargo add eikopixel-png
cargo add eikopixel-dib
```

The guide describes the [Surface](/guide/surface/) and the [projection traits](/guide/traits/), and the projects page presents the full register with status and links for every project.

## Boundaries

eikopixel is the format-free surface and nothing more: it does not read or write a format, it declares no format-specific vocabulary, and it does not implement the traits for any format. Those boundaries are deliberate, because they are what lets the Surface stay the shared meaning of a growing set of raster format models. This post introduces the program and its purpose; it does not document the interfaces of the crates, which are documented in their respective repositories.
