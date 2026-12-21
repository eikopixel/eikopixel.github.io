---
layout: ../../components/GuideLayout.astro
title: "The eikopixel guide"
description: "The guide explains the Eikogram Pixel Model: the raster Surface, the ToSurface and FromSurface projection traits, the shared LossReport, and the format models that implement them."
---

The guide documents eikopixel role by role. Each page covers one part of the raster super-model, states what it provides, names the projects that provide it, and points at their repositories for interface documentation.

## The roles

The register assigns every project exactly one role. eikopixel is the super-model: it holds the format-free raster Surface and the projection traits. eikopixel-png and eikopixel-dib are the format models: they implement the traits in their own crates and own the format vocabulary and the bytes of their formats. The hub and tool of the package map is claricle.

| Role | Provides | Projects |
|------|----------|----------|
| Super-model | The format-free raster Surface, the ToSurface and FromSurface traits, the shared LossReport | eikopixel |
| Format models | Format-specific crates that implement the traits | eikopixel-png, eikopixel-dib |

## Where to start

The getting-started page covers the published crates and how they are installed. Readers who want the model itself begin with the Surface page; readers who implement a format model begin with the projection traits page. The complete register, with status and links for every project, is on the [projects page](/projects/).
