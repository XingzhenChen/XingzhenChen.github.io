// 修改此处的个人信息即可更新页面。论文保存在 publications.js。
// 简介等段落支持 **加粗** 和 [文字](链接)。校名和邮箱会自动生成链接。
const profile = {
  name: "Xingzhen Chen",
  avatar: "xingzhen-chen.jpg",
  role: "Ph.D. Student",
  department: "Electrical and Computer Engineering",
  university: "Brown University",
  universityUrl: "https://engineering.brown.edu/",
  email: "xingzhen_chen@brown.edu",
  scholar: "https://scholar.google.com/citations?user=Bv-mTN0AAAAJ&hl=en",
  github: "https://github.com/XingzhenChen",
  linkedin: "https://www.linkedin.com/in/chenxingzhen/",
  cv: "Xingzhen-Chen-CV.pdf",

  biography: [
    "I am a Ph.D. student in Electrical and Computer Engineering at {university}, where I work with [Prof. Peipei Zhou](https://peipeizhou-eecs.github.io/) in the [Customized Computer Architecture Research Lab](https://peipeizhou-eecs.github.io/people/). I earned my B.S. in Electrical and Electronic Engineering from Huazhong University of Science and Technology (HUST) in 2022.",
    "My research focuses on **AI accelerators** and **high-performance computing (HPC)**. I study **hardware/software co-design** on heterogeneous platforms, with an emphasis on FPGAs and NPUs.",
    "One question that guides my work is how to adapt accelerators to different neural networks while meeting real-time constraints. I explore how hardware architectures and scheduling algorithms can work together to reduce data movement and inference latency. I also develop AI agents that help engineers generate and optimize code for accelerators.",
    "You can find more details in [my résumé (PDF)](Xingzhen-Chen-CV.pdf).",
    "I’m seeking a **summer internship** from May through August 2027."
  ],
  interests: [
    "High-performance computing",
    "FPGA and NPU acceleration",
    "AI agents for hardware design",
    "Real-time systems"
  ],
  education: [
    { degree: "Ph.D. in ECE, Sep 2024–May 2028 (expected)", school: "Brown University" },
    { degree: "Doctoral studies in ECE, 2023–2024", school: "University of Pittsburgh" },
    { degree: "B.S. in Electrical and Electronic Engineering, 2022", school: "Huazhong University of Science and Technology" }
  ],
  publications,
  skills: [
    "FPGA high-level synthesis (HLS)",
    "AMD AI Engine programming",
    "GPU programming with CUDA",
    "C, C++, and Python"
  ],
  projects: [
    {
      id: "fusion",
      name: "Kernel Fusion and On-Chip Forwarding",
      period: "2026–present",
      summary: "We developed a multi-level roofline model for FPGAs and NPUs to predict when passing intermediate results directly between kernels is faster than writing them back to memory.",
      image: "assets/fusion.svg"
    },
    {
      id: "ai-engine",
      name: "AI Agents for AMD AI Engine Design",
      period: "2026–present",
      summary: "We built a dataset and an agent-based toolchain that uses language models to compile, optimize, and combine AI Engine kernels. It connects high-level synthesis with AI Engine programming on adaptive computing platforms.",
      image: "assets/toolchain.svg"
    },
    {
      id: "overlays",
      name: "Reconfigurable Overlays for DNN Acceleration",
      period: "2024–2026",
      summary: "We designed an architecture that can reorganize its compute units at runtime. A dataflow instruction set controls how each neural network layer moves data, performs computations, and synchronizes tasks.",
      image: "assets/overlay.svg",
      links: { "FILCO": "#filco", "DORA": "#dora", "Overlay study": "#overlay" }
    },
    {
      id: "real-time",
      name: "Real-Time DNN Accelerators",
      period: "2023–2024",
      summary: "We co-designed FPGA and ACAP accelerators that can pause a running task for a more urgent one. We combined the hardware design with scheduling analysis to check whether inference tasks could meet their deadlines.",
      image: "assets/realtime.svg",
      links: { "ART": "#art", "DERCA": "#derca", "PHAROS": "#pharos" }
    }
  ],
  experience: [
    {
      title: "Teaching Assistant",
      organization: "Brown University",
      period: "2025", location: "Providence, RI",
      description: "ENGN 2911X · Reconfigurable Computing"
    },
    {
      title: "Teaching Assistant",
      organization: "University of Pittsburgh",
      period: "2024", location: "Pittsburgh, PA",
      description: "ECE 0201 · Digital Circuits and Systems"
    },
    {
      title: "Teaching Assistant",
      organization: "University of Pittsburgh",
      period: "2023", location: "Pittsburgh, PA",
      description: "ECE 0401 · Analytical Methods"
    }
  ],
  service: [
    { title: "Journal reviewer", text: "TCAD, TC, TPDS, CSUR, TECS, CAL" },
    { title: "Conference reviewer", text: "DAC, ICCAD, DATE, FPGA, FCCM, SC, MLSys, DATA, EMSOFT" }
  ]
};
