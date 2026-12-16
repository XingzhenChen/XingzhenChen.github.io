// 论文按简历顺序排列，书目信息来自各 DOI 的 Crossref 记录。
// id 用于页面内的链接，equalContribution 数字表示共同贡献的前几位作者。
const publications = [
  {
    "id": "filco",
    "conference": "DAC",
    "title": "FILCO: Flexible Composing Architecture with Real-Time Reconfigurability for DNN Acceleration",
    "authors": [
      "Xingzhen Chen",
      "Jinming Zhuang",
      "Zhuoping Yang",
      "Shixin Ji",
      "Sarah Schultz",
      "Zheng Dong",
      "Weisong Shi",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the 63rd ACM/IEEE Design Automation Conference",
    "doi": "10.1145/3770743.3804189",
    "pages": "1-7",
    "arxiv": "https://arxiv.org/abs/2604.07523",
    "project": "#overlays"
  },
  {
    "id": "pharos",
    "conference": "DAC",
    "title": "PHAROS: Pipelined Heterogeneous Accelerators for Real-time Safety-critical Systems With Deadline Compliance",
    "authors": [
      "Shixin Ji",
      "Jinming Zhuang",
      "Sarah Schultz",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Zheng Dong",
      "Alex Jones",
      "Yihui Ren",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the 63rd ACM/IEEE Design Automation Conference",
    "doi": "10.1145/3770743.3804091",
    "pages": "1-7",
    "arxiv": "https://arxiv.org/abs/2604.05308",
    "project": "#real-time"
  },
  {
    "id": "dora",
    "conference": "GLSVLSI",
    "title": "DORA: Dataflow-Instruction Orchestration Architecture for DNN Acceleration",
    "authors": [
      "Xingzhen Chen",
      "Zhuoping Yang",
      "Jinming Zhuang",
      "Shixin Ji",
      "Sarah Schultz",
      "Zheng Dong",
      "Weisong Shi",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the Great Lakes Symposium on VLSI 2026",
    "doi": "10.1145/3787109.3815288",
    "pages": "487-494",
    "arxiv": "https://arxiv.org/abs/2605.23833",
    "slides": "https://peipeizhou-eecs.github.io/publication/2026_glsvlsi_dora/20260712_GLSVLSI26_DORA_Final_ShareVersion.pdf",
    "project": "#overlays"
  },
  {
    "id": "orca",
    "conference": "GLSVLSI",
    "title": "μ-ORCA: Optimizing Acceleration for Microsecond-Scale Deep Neural Network Inference on ACAP",
    "authors": [
      "Shixin Ji",
      "Jinming Zhuang",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Wei Zhang",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the Great Lakes Symposium on VLSI 2026",
    "doi": "10.1145/3787109.3815309",
    "pages": "898-905",
    "arxiv": "https://arxiv.org/abs/2605.17683",
    "slides": "https://peipeizhou-eecs.github.io/publication/2026_glsvlsi_uorca/20260712_GLSVLSI26_uORCA_Final_ShareVersion.pdf",
    "repository": "https://github.com/arc-research-lab/u-ORCA"
  },
  {
    "id": "overlay",
    "conference": "IGSC",
    "title": "To Overlay or to Customize? Revisiting Architectural Choices in Heterogeneous Systems",
    "authors": [
      "Xingzhen Chen",
      "Shixin Ji",
      "Zheng Dong",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the 16th ACM International Green and Sustainable Computing Conference",
    "doi": "10.1145/3797248.3816189",
    "pages": "183-188",
    "equalContribution": 2,
    "arxiv": "https://arxiv.org/abs/2605.23630",
    "slides": "https://peipeizhou-eecs.github.io/publication/2026_igsc_ss/20260712_IGSC26_Overlay_Final_ShareVersion.pdf",
    "project": "#overlays"
  },
  {
    "id": "carbon",
    "conference": "IGSC",
    "title": "Advancing Environmental Sustainability in Data Centers via Carbon Depreciation Models",
    "authors": [
      "Shixin Ji",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Alex Jones",
      "Peipei Zhou"
    ],
    "year": 2026,
    "venue": "Proceedings of the 16th ACM International Green and Sustainable Computing Conference",
    "doi": "10.1145/3797248.3815412",
    "pages": "68-74",
    "award": "https://peipeizhou-eecs.github.io/post/2026-06-24-igsc26-bestpaperaward/",
    "arxiv": "https://arxiv.org/abs/2403.04976",
    "slides": "https://peipeizhou-eecs.github.io/publication/2026_igsc_bpa/20260712_IGSC26_BestPaperAward_Final_ShareVersion.pdf"
  },
  {
    "id": "derca",
    "conference": "RTSS",
    "title": "DERCA: DetERministic Cycle-Level Accelerator on Reconfigurable Platforms in DNN-Enabled Real-Time Safety-Critical Systems",
    "authors": [
      "Shixin Ji",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Wei Zhang",
      "Jinming Zhuang",
      "Alex K. Jones",
      "Zheng Dong",
      "Peipei Zhou"
    ],
    "year": 2025,
    "venue": "2025 IEEE Real-Time Systems Symposium (RTSS)",
    "doi": "10.1109/RTSS66672.2025.00039",
    "pages": "392-405",
    "pdf": "https://peipeizhou-eecs.github.io/publication/2025_rtss_clare/2025_rtss_clare.pdf",
    "slides": "https://peipeizhou-eecs.github.io/publication/2025_rtss_clare/20251205_DERCA_IEEE_RTSS_2025_ShareVersion.pdf",
    "repository": "https://github.com/arc-research-lab/DERCA",
    "project": "#real-time"
  },
  {
    "id": "agile",
    "conference": "SC",
    "title": "AGILE: Lightweight and Efficient Asynchronous GPU-SSD Integration",
    "authors": [
      "Zhuoping Yang",
      "Jinming Zhuang",
      "Xingzhen Chen",
      "Alex Jones",
      "Peipei Zhou"
    ],
    "year": 2025,
    "venue": "Proceedings of the International Conference for High Performance Computing, Networking, Storage and Analysis",
    "doi": "10.1145/3712285.3759778",
    "pages": "1028-1042",
    "arxiv": "https://arxiv.org/abs/2504.19365",
    "slides": "https://peipeizhou-eecs.github.io/publication/2025_sc_agile/20251119_SC25_AGILE_Final_ShareVersion.pdf",
    "repository": "https://github.com/arc-research-lab/AGILE"
  },
  {
    "id": "art",
    "conference": "GLSVLSI",
    "title": "ART: Customizing Accelerators for DNN-Enabled Real-Time Safety-Critical Systems",
    "authors": [
      "Shixin Ji",
      "Xingzhen Chen",
      "Jinming Zhuang",
      "Wei Zhang",
      "Zhuoping Yang",
      "Sarah Schultz",
      "Yukai Song",
      "Jingtong Hu",
      "Alex Jones",
      "Zheng Dong",
      "Peipei Zhou"
    ],
    "year": 2025,
    "venue": "Proceedings of the Great Lakes Symposium on VLSI 2025",
    "doi": "10.1145/3716368.3735215",
    "pages": "442-449",
    "equalContribution": 2,
    "slides": "https://peipeizhou-eecs.github.io/publication/2025_glsvlsi_art/ART_GLSVLSI25_ShareVersion.pdf",
    "project": "#real-time"
  },
  {
    "id": "scarif",
    "conference": "ISVLSI",
    "title": "SCARIF: Towards Carbon Modeling of Cloud Servers with Accelerators",
    "authors": [
      "Shixin Ji",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Stephen Cahoon",
      "Jingtong Hu",
      "Yiyu Shi",
      "Alex K. Jones",
      "Peipei Zhou"
    ],
    "year": 2024,
    "venue": "2024 IEEE Computer Society Annual Symposium on VLSI (ISVLSI)",
    "doi": "10.1109/ISVLSI61997.2024.00095",
    "pages": "496-501",
    "arxiv": "https://arxiv.org/abs/2401.06270",
    "pdf": "https://peipeizhou-eecs.github.io/publication/2024_isvlsi_scarif/2024_isvlsi_scarif.pdf",
    "slides": "https://peipeizhou-eecs.github.io/publication/2024_isvlsi_scarif/ISVLSI24_SCARIF_Final_Slides.pdf",
    "repository": "https://github.com/arc-research-lab/scarif"
  },
  {
    "id": "chiplets",
    "conference": "ASP-DAC",
    "title": "Challenges and Opportunities to Enable Large-Scale Computing via Heterogeneous Chiplets",
    "authors": [
      "Zhuoping Yang",
      "Shixin Ji",
      "Xingzhen Chen",
      "Jinming Zhuang",
      "Weifeng Zhang",
      "Dharmesh Jani",
      "Peipei Zhou"
    ],
    "year": 2024,
    "venue": "2024 29th Asia and South Pacific Design Automation Conference (ASP-DAC)",
    "doi": "10.1109/ASP-DAC58780.2024.10473961",
    "pages": "765-770",
    "arxiv": "https://arxiv.org/abs/2311.16417",
    "pdf": "https://peipeizhou-eecs.github.io/publication/2024_aspdac/2024_aspdac.pdf"
  },
  {
    "id": "refresh",
    "conference": "IGSC",
    "title": "REFRESH FPGAs: Sustainable FPGA Chiplet Architectures",
    "authors": [
      "Peipei Zhou",
      "Jinming Zhuang",
      "Stephen Cahoon",
      "Yue Tang",
      "Zhuoping Yang",
      "Xingzhen Chen",
      "Yiyu Shi",
      "Jingtong Hu",
      "Alex K. Jones"
    ],
    "year": 2023,
    "venue": "Proceedings of the 14th International Green and Sustainable Computing Conference",
    "doi": "10.1145/3634769.3634798",
    "pages": "1-3"
  }
];
