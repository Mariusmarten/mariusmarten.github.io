---
order: 2
title: '6Img-to-3D: Few-Image Large-Scale Outdoor Novel View Synthesis'
authors: T. Gieruc, Marius Kästingschäfer, S. Bernhard, M. Salzmann
venue: IEEE IV 2025
authors_full: Théo Gieruc, Marius Kästingschäfer, Sebastian Bernhard, Mathieu Salzmann
image: /assets/pubs/img-to-3d.gif
links:
- label: project page
  url: https://6img-to-3d.github.io/
- label: paper
  url: https://arxiv.org/abs/2404.12378
- label: code
  url: https://github.com/continental/6Img-to-3D
- label: video
  url: https://www.youtube.com/watch?v=dLJRgjtmlYU
- label: slides
  url: https://6img-to-3d.github.io/figures/slides.pdf
abstract: Current 3D reconstruction techniques struggle to infer unbounded scenes from a few images faithfully. Specifically, existing methods have high computational demands, require detailed pose information, and cannot reconstruct occluded regions reliably. We introduce 6Img-to-3D, an efficient, scalable transformer-based encoder-renderer method for single-shot image to 3D reconstruction. Our method outputs a 3D-consistent parameterized triplane from only six outward-facing input images for large-scale, unbounded outdoor driving scenarios. We take a step towards resolving existing shortcomings by combining contracted custom cross- and self-attention mechanisms for triplane parameterization, differentiable volume rendering, scene contraction, and image feature projection. We showcase that six surround-view vehicle images from a single timestamp without global pose information are enough to reconstruct 360$^{\circ}$ scenes during inference time, taking 395 ms. Our method allows, for example, rendering third-person images and birds-eye views. Our code is available at https://github.com/continental/6Img-to-3D, and more examples can be found at our website here https://6Img-to-3D.GitHub.io/.
bibtex: "@INPROCEEDINGS{11097387,\n  author={Gieruc, Théo and Kästingschäfer, Marius and Bernhard, Sebastian and Salzmann, Mathieu},\n  booktitle={2025 IEEE Intelligent Vehicles Symposium (IV)},\n  title={6Img-to-3D: Few-Image Large-Scale Outdoor Novel View Synthesis},\n  year={2025},\n  volume={},\n  number={},\n  pages={2122-2129},\n  doi={10.1109/IV64158.2025.11097387}}\n"
---
