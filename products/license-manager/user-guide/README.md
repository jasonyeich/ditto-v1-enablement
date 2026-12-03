# License Manager User Guide

Review Draft 01, authored 3 December 2026. The guide covers the operator workflow in License Manager 2.0.0 and the supplied offline delivery bundle. It is not a record of product or distribution approval.

From the enablement repository root:

```sh
npm run build -- license-manager-user-guide
npm run check
```

The editable source is `guide.md`; images are in `assets/`. The generated PDF and HTML preview are under `dist/01-user-guides/05-license-manager-user-guide/` and are ignored by Git.

See [review.md](review.md) for source evidence, limitations and pending validation. See [assets/README.md](assets/README.md) for screenshot provenance and instructions to regenerate fictional data. Keep the demo database, credential exports and temporary application copy outside the repository.
