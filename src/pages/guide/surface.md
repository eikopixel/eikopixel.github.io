---
layout: ../../components/GuideLayout.astro
title: "The Surface"
description: "The Surface is the format-free raster type of eikopixel: a pixel buffer with width and height, stride, palette, colour space and alpha."
---

The Surface is the central type of eikopixel. It is a format-free representation of a raster image, and every format model that implements the projection traits projects its pixels into it or reads them from it.

## What the Surface carries

A Surface carries a pixel buffer together with its width and height, its stride, its palette, its colour space and its alpha. These are the parts of a raster image that the surface keeps independent of any format: the pixels themselves, the geometry of the buffer, the colour table where a format uses one, the colour space of the values, and the way transparency is represented.

## Boundaries

The crate declares no format-specific vocabulary and does no format I/O. It holds the Surface and the projection traits only; the chunks of PNG and the headers of Windows DIB belong to the format models, which implement the traits in their own crates. A projection that cannot carry every detail reports the loss through the shared LossReport described on the [projection traits page](/guide/traits/).

## Where the Surface is implemented

`eikopixel-png` and `eikopixel-dib` are the first format models that implement the traits against the Surface. The [projects page](/projects/) lists both crates with their repositories and crates.io pages.
