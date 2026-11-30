---
key: sshelf
order: 4
title: 'sshelf: Single-shot Hierarchical Extrapolation of Latent Features for 3D Reconstruction from Sparse Views'
authors: E. Najafli*, Marius Kästingschäfer*, S. Bernhard, T. Brox, A. Geiger
author_note: '* joint first authors'
venue: GCPR 2025 (Oral)
detail: /sshelf/
authors_full: Eyvaz Najafli*, Marius Kästingschäfer*, Sebastian Bernhard, Thomas Brox, Andreas Geiger
image: /assets/pubs/sshelf.png
links:
- label: paper
  url: https://arxiv.org/abs/2502.04318
abstract: 'Reconstructing unbounded outdoor scenes from sparse outward-facing views poses significant challenges due to minimal view overlap. Previous methods often lack cross-scene understanding and their primitive-centric formulations overload local features to compensate for missing global context, resulting in blurriness in unseen parts of the scene. We propose sshELF, a fast, single-shot pipeline for sparse-view 3D scene reconstruction via hierarchal extrapolation of latent features. Our key insights is that disentangling information extrapolation from primitive decoding allows efficient transfer of structural patterns across training scenes. Our method: (1) learns cross-scene priors to generate intermediate virtual views to extrapolate to unobserved regions, (2) offers a two-stage network design separating virtual view generation from 3D primitive decoding for efficient training and modular model design, and (3) integrates a pre-trained foundation model for joint inference of latent features and texture, improving scene understanding and generalization. sshELF can reconstruct 360 degree scenes from six sparse input views and achieves competitive results on synthetic and real-world datasets. We find that sshELF faithfully reconstructs occluded regions, supports real-time rendering, and provides rich latent features for downstream applications. The code will be released.'
bibtex: "@misc{najafli2025sshelf,\n  title         = {sshELF: Single-Shot Hierarchical Extrapolation of Latent Features for 3D Reconstruction from Sparse-Views},\n  author        = {Najafli, Eyvaz and Kästingschäfer, Marius and Bernhard, Sebastian and Brox, Thomas and Geiger, Andreas},\n  year          = {2025},\n  eprint        = {2502.04318},\n  archivePrefix = {arXiv}\n}\n"
---
