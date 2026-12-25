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

The consequences compound as the family of formats grows. A pixel-buffer library written against PNG's colour types cannot represent a DIB's device palette without a special case; a validator written for one format cannot answer a question about another; and a test corpus built for one implementation has to be rebuilt for the next. The shared object that would let a reader, a converter and a validator all talk about the same image is missing.

## The model

eikopixel is that model for raster images. It is the Eikogram Pixel Model, the raster super-model of the claricle package map, and it is published on crates.io at 0.1.0 from the eikogram/eikogram-emf-ruby repository. The crate provides a format-free representation of a raster image and the traits that connect the format models to it.

The central type is the `Surface`. A Surface carries a pixel buffer together with its width and height, its stride, its palette, its colour space and its alpha. These are the parts of a raster image that are common to every raster format: the pixels themselves, the geometry of the buffer, the colour table where a format uses one, the colour space of the values, and the representation of transparency.

A Surface is a decoded, format-free value. Its pixel layout is a colour type (`rgba8`, and the other types a format can declare), its colour space is named, and its pixel buffer is kept row-major with an explicit stride — the number of bytes from the start of one row to the start of the next — so that a padded row from one format and a tightly packed row from another are the same thing once projected. Where a format uses a palette, the palette travels with the Surface; where a format expresses transparency in its alpha, the Surface records the alpha. Nothing in the type is specific to a chunk layout or to a header variant.

Two Surfaces are the same when their extents, pixel buffers, palettes, colour spaces and alpha semantics agree. That may sound like a small property, but it is what makes the model usable as the meeting point of independent implementations: a test can compare two format models by projecting both onto a Surface and comparing the values, without knowing either format's serialization.

## The projection contract

The projection traits are `ToSurface` and `FromSurface`. A format model implements `ToSurface` to project its own model onto a Surface, and `FromSurface` to construct its model from a Surface. Both traits share the `LossReport`, through which a projection reports what it could not carry across. The traits and the report are defined by eikopixel, and their implementation lives in the format model's own crate.

The shape of the contract is deliberately small:

- `ToSurface` reads the format model's own vocabulary and produces a `Surface`. The format model keeps its options, its chunks and its header variants; the projection produces the format-free pixels.
- `FromSurface` takes a `Surface` and builds the format model, which can then serialize its format.
- Every projection returns a `LossReport` alongside its result. A `LossReport` is empty when the projection was faithful. When it is not, the report carries one entry per item the projection could not carry across — an unsupported channel layout, a palette that cannot be represented, a colour-space hint that has no place to go in the target.

The report type is the part of the design that matters most in practice. Two encodings of the same image can differ without either being a bug: a DIB is not obliged to carry every hint a PNG can, and a PNG may express in chunks something that a DIB expresses in a header field. If a conversion dropped the difference silently, a caller could not tell a faithful conversion from a lossy one, and neither could a test. With a shared `LossReport`, "faithful or loud" becomes a property of the API: every projection says which it was.

The traits are defined once and implemented by the format model, so the super-model stays free of format vocabulary while every implementor reports loss in the same terms. A new format model needs only to implement the traits; no change to eikopixel is required to add it to the package map.

## The boundary

The boundary of eikopixel is stated in the crate itself: it declares no format-specific vocabulary and does no format I/O. It does not know a chunk from a header, and it does not read or write a file. The format vocabulary and the bytes of a format stay in the format model's crate, where the parser, the pixel decode and the serializer of that format live. The super-model holds the shared meaning, the Surface and the two traits, and the format models project through them.

This division has a practical consequence. A format model can be added to the package map without changing eikopixel, because a new implementor needs only to implement the traits; and a reader of the model can work with pixels without depending on any format crate.

It also has a consequence for who owns correctness. The PNG format model is responsible for PNG's chunk tree, its filtering and its CRC rules; the DIB format model is responsible for DIB's header variants and pixel array. eikopixel is responsible for the shared meaning those models project into — the Surface, its invariants, and the traits. A defect in a format's parser is a defect in the format model; a defect in what "the same image" means is a defect in the super-model. That separation is what allows the family to grow without the super-model turning into a directory of special cases.

## The implementors

Two format models implement the traits in their own crates: eikopixel-png lives in the eikopixel/eikopixel-png repository, and eikopixel-dib is published from the eikogram/eikogram-emf-ruby repository.

`eikopixel-png` is the Eikopixel PNG chunk-tree model. It provides strict decode, a pixel surface and a byte-faithful serializer, and it is published on crates.io at 0.2.0. The Rust core validates the eight-octet PNG signature, reads every chunk into typed views, verifies the stored CRC-32 against the computed one and flags mismatches without refusing the stream, decodes the transport header and the palette, and keeps the raw bytes so that a parsed stream round-trips byte-for-byte. Its declared limits are part of its interface: the inflate-and-validate pass over the compressed image data, the ancillary chunk views beyond the palette, and the APNG animation chunks are listed as not yet done rather than left to be discovered.

The Ruby gem of the same name is the pure-Ruby PNG validator in the eikopixel/eikopixel-png-ruby repository. `Eikopixel::Png` validates file structure, chunk validity, CRC checksums, chunk ordering and profile conformance for PNG files, with 47 chunk validators across PNG, APNG, MNG and JNG chunks, PNG 3rd Edition support for the HDR chunks, CRC-32 verification with detailed error reporting, six validation profiles (minimal, web, print, archive, strict and default), and text, YAML and JSON output modes. It also provides a layered raster input model (`Eikopixel::Png::Model`) that reads a PNG file into a typed document of chunks and writes the same bytes back, with typed views for 21 chunk types and an inspection API for geometry, palette, transparency, resolution, textual metadata and embedded profiles.

`eikopixel-dib` is the Eikopixel Windows DIB model. It provides the header zoo, pixel decode and a serializer, and it is published on crates.io at 0.1.0.

The EMF vector model, eikogram-emf, is not one of them: it projects through the eikogram drawing model rather than through eikopixel.

## The raster family

A super-model is only useful when there are implementors on both sides of it, and the eikopixel organisation carries the family that makes the model concrete.

The Rust crates `eikopixel`, `eikopixel-png` and `eikopixel-dib` are the core. The **command** side is the `eikopixel` gem in the eikopixel/eikopixel-ruby repository: the Ruby package of the Eikogram Pixel Model and the `eikopixel` command for the raster family. The pixel model in Ruby is the native binding to the `eikopixel` Rust crate, and the `eikopixel` command wraps the `eikopixel-png` conformance validator to validate PNG, MNG and JNG streams from the command line, reporting the checks that ran. A Ruby caller can build a Surface directly:

```ruby
require "eikopixel"

surface = Eikopixel::Surface.from_rgba8(2, 1, "\x07\x00\x00\xff\x07\x00\x00\xff".b)
surface.width        # => 2
surface.height       # => 1
surface.stride       # => 8
surface.pixels       # => "\x07\x00\x00\xFF\x07\x00\x00\xFF"
surface.palette      # => []
surface.color_type   # => :rgba8
surface.color_space  # => :srgb
```

The same Surface model is exposed through the Python bindings in eikopixel/eikopixel-png-py. The bindings follow the family pattern used across the claricle package map: one engine in Rust, thin native bindings per language, and a shared meaning that is independent of the language a program happens to use.

The **test suites** are part of the family too. eikopixel-png-testsuite is the cross-platform, cross-language PNG test suite — the shared binary-encoding corpus and expectations for `eikopixel-png`, the `png_conform` gem and every other consumer — and eikopixel-dib-testsuite is the corresponding Windows DIB corpus. A format model is measured against the shared corpus, not against its own idea of what the format says, which is the same principle the super-model applies at the semantic layer.

## The siblings

eikogram, the Eikogram Drawing Model, is the vector super-model of the same package map, and eikopixel is its raster peer. eikogram holds the vector drawing model and has its own site at [eikogram.org](https://www.eikogram.org/); eikopixel holds the pixel surface. The hub and tool of the package map is claricle at [github.com/claricle](https://github.com/claricle), and the eikopixel organisation at [github.com/eikopixel](https://github.com/eikopixel) carries the raster family — the super-model, the format models and this site. The vector family lives in the eikogram organisation at [github.com/eikogram](https://github.com/eikogram), matrix symbols in the eikomatrix organisation, and linear bar codes in the eikobar organisation.

The relation between the super-models is a division of subject matter rather than a hierarchy. A drawing is not a raster image and a raster image is not a drawing, but both appear in the same documents and the same tools; a vector model that can tell you the geometry of a path and a pixel model that can tell you the colour of a pixel are complementary projections of the same markup. Keeping them separate keeps each model honest about what it claims — a Surface does not know about paths, and a Drawing does not know about scanlines — while the package map gives a program both.

The matrix and bar-code organisations follow the same pattern for their own subjects: a format-free model at the centre, format models that project through it, and shared corpora that pin them. eikopixel is the raster member of that family, and its model is the one that every other raster format in the family projects through.

## The register

The register of this site states what each project is, and the projects page links every crate to its repository and its crates.io page.

| Crate | Role | Published |
|-------|------|-----------|
| eikopixel | Super-model: the Surface, ToSurface and FromSurface, LossReport | 0.1.0 |
| eikopixel-png | Format model: PNG chunk-tree model | 0.2.0 |
| eikopixel-dib | Format model: Windows DIB model | 0.1.0 |

The register is a statement of what exists, not a roadmap. Each entry names a repository, a package where one is published, and a status; the projects page is the source of truth for the current list. When a format model is added to the family it is added to the register, and the guide describes the model it projects through.

## Getting started

Each crate installs independently with Cargo. The super-model and its two implementors are added with:

```sh
cargo add eikopixel
cargo add eikopixel-png
cargo add eikopixel-dib
```

The guide describes the [Surface](/guide/surface/) and the [projection traits](/guide/traits/), and the projects page presents the full register with status and links for every project.

## Status and boundaries

eikopixel is early, and the site says so. The super-model crate is published at 0.1.0, the PNG model at 0.2.0 and the DIB model at 0.1.0; the PNG crate's own README lists what it does today and what it does not do yet, and the DIB model's header zoo is still growing. The interfaces are small because the model is small, but a 0.x version is a statement about maturity, not about permanence.

That is deliberate. The work that decides whether the model is right is the work of building more format models against it — a format model that does not fit is the most useful kind of feedback. The boundary is what makes that possible without breaking the things that already work.

eikopixel is the format-free surface and nothing more: it does not read or write a format, it declares no format-specific vocabulary, and it does not implement the traits for any format. Those boundaries are deliberate, because they are what lets the Surface stay the shared meaning of a growing set of raster format models. This post introduces the program and its purpose; it does not document the interfaces of the crates, which are documented in their respective repositories.
