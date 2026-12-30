import { useEffect, useRef, useState } from 'react'
import { CardSwap, Card } from './components/CardSwap'

const NAME = 'B. Tharun Bala'
const HANDLE = 'Hackb07'
const ROLE = 'Digital Imaging & Vision Engineer'
const TAGLINE =
  'From pixels to decisions: image acquisition, processing, detection, and on-device visual intelligence.'
const LOCATION = 'Hosur, India'
const EMAIL = 'balat4880@gmail.com'
const GITHUB = 'https://github.com/Hackb07'
const LINKEDIN = 'https://www.linkedin.com/in/b-tharun-bala-hackb07'
const PYPI = 'https://pypi.org/project/lunofetch/'
const RESUME_URL = `${import.meta.env.BASE_URL}Tharun_Resume.pdf`

const TYPEWRITER_TEXT =
  'I work across the full digital imaging chain — capture, preprocessing, enhancement, detection, and verifiable output.'

const NAV_LINKS = [
  { label: 'Imaging Work', href: '#imaging' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'About', href: '#about' },
  { label: 'Notes', href: '#notes' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const PROOF = [
  { value: '9.16', label: 'CGPA, B.Tech AI & DS (2023–2027)' },
  { value: '4th', label: 'TN-IMPACT 2026 — ScanFix (offline vision)' },
  { value: 'Top 5', label: 'Meta Global AI Hackathon' },
  { value: '5', label: 'Detailed digital imaging case studies' },
]

const IMAGING_FILTERS = ['All', 'Inspection', 'Detection', 'Remote Sensing', 'Interpretability'] as const
type ImagingFilter = (typeof IMAGING_FILTERS)[number]

const IMAGING_CASE_STUDIES = [
  {
    slug: 'scanfix',
    category: 'Machine Vision · Inspection',
    filter: 'Inspection',
    name: 'ScanFix',
    context: 'TN-IMPACT 2026 · 4th Prize · Android / CameraX / LiteRT',
    problem:
      'Surface defect inspection on the shop floor, where cloud inference is not an option and image data should not have to leave the device.',
    approach:
      'A fully offline Android inspection app combining CameraX capture, OpenCV preprocessing, and quantized TensorFlow Lite / LiteRT inference, with a Room database and on-device analytics dashboard for inspection history.',
    stages: [
      { label: 'Capture', text: 'CameraX frame intake built around industrial framing, handling, and illumination constraints.' },
      { label: 'Prepare', text: 'OpenCV preprocessing and normalization aligned to the quantized model input contract.' },
      { label: 'Infer', text: 'Local TensorFlow Lite / LiteRT execution with zero network dependency and no cloud round-trip.' },
      { label: 'Persist', text: 'Room database stores inspections and an on-device analytics dashboard surfaces detection trends over time.' },
    ],
    constraints: [
      'No network or cloud dependency',
      'Mobile compute, memory, and battery budget',
      'Operator-in-the-loop inspection workflow',
    ],
    outcome: 'Awarded 4th Prize at TN-IMPACT 2026 for offline industrial defect detection.',
    stack: ['Kotlin', 'CameraX', 'OpenCV', 'TensorFlow Lite', 'LiteRT', 'Room'],
  },
  {
    slug: 'capsule-ai',
    category: 'Detection · Visual Analysis',
    filter: 'Detection',
    name: 'Capsule AI',
    context: 'Research prototype · Capsule endoscopy · YOLO11n + ONNX Runtime',
    problem:
      'Turning capsule-endoscopy frames into structured, reviewable decision support without heavyweight cloud GPUs or overstating what the system can guarantee.',
    approach:
      'An edge-friendly YOLO11n detector served through ONNX Runtime for abnormality detection and image classification, paired with multiple AI agents for reporting, recommendations, consistency checking, severity assessment, and automated PDF report generation.',
    stages: [
      { label: 'Input', text: 'Endoscopy frames prepared for a compact detector rather than a cloud-scale model.' },
      { label: 'Detect', text: 'YOLO11n inference through ONNX Runtime for abnormality detection and image classification.' },
      { label: 'Report', text: 'Multiple AI agents assemble findings, check consistency, assess severity, and generate a PDF report.' },
      { label: 'Scope', text: 'Explicitly positioned as a research prototype that has not undergone clinical validation.' },
    ],
    constraints: [
      'Edge-friendly model footprint',
      'Runtime portability via ONNX',
      'Honest disclosure of non-clinical scope',
    ],
    outcome: 'Detection-to-report decision-support prototype built with automated PDF reporting, documented clearly as not clinically validated.',
    stack: ['YOLO11n', 'ONNX Runtime', 'AI Agents', 'PDF Generation', 'Python'],
  },
  {
    slug: 'anpr-v1',
    category: 'Image Understanding · OCR',
    filter: 'Detection',
    name: 'ANPR-V1',
    context: 'Computer Vision · Python / OpenCV / Machine Learning',
    problem:
      'Reading vehicle registration plates from everyday scene imagery where scale, angle, lighting, and background clutter vary from frame to frame.',
    approach:
      'A classical computer-vision pipeline using OpenCV for plate localization and preparation, followed by machine-learning-based character recognition.',
    stages: [
      { label: 'Localize', text: 'Plate region detection in scene imagery using OpenCV-based computer vision techniques.' },
      { label: 'Normalize', text: 'Region extraction and conditioning to give the recognizer a consistent, legible input.' },
      { label: 'Recognize', text: 'Machine-learning classification of plate characters into a readable registration string.' },
    ],
    constraints: [
      'Variable real-world capture conditions',
      'Background clutter and competing text',
      'Inspectable intermediate CV stages for debugging',
    ],
    outcome: 'End-to-end automatic number plate recognition system built as an applied computer vision project.',
    stack: ['Python', 'OpenCV', 'Computer Vision', 'Machine Learning'],
  },
  {
    slug: 'satellite-anomaly',
    category: 'Remote Sensing · Geospatial Imaging',
    filter: 'Remote Sensing',
    name: 'Satellite Imagery Anomaly Detection',
    context: 'ICAEM 2026 satellite imagery work · AI Hack ’25 Top 10 Finalist',
    problem:
      'Screening large volumes of satellite imagery and telemetry for anomalous patterns that manual review cannot keep up with.',
    approach:
      'A hybrid CNN–LSTM architecture combining convolutional spatial feature extraction from imagery with sequence modeling for anomaly detection.',
    stages: [
      { label: 'Acquire', text: 'Satellite imagery and telemetry feeds as the input source for automated screening.' },
      { label: 'Spatial', text: 'Convolutional feature extraction to surface visual structure and localized patterns.' },
      { label: 'Sequential', text: 'LSTM modeling to capture context across observations over time.' },
      { label: 'Review', text: 'Anomaly flagging designed to support human verification rather than unattended decisions.' },
    ],
    constraints: [
      'Large, imbalanced geospatial datasets',
      'Context across sequential captures',
      'Human-in-the-loop verification of flagged regions',
    ],
    outcome:
      "Top 10 Finalist at AI Hack ’25 for the Autonomous Satellite Anomaly Detection System; ICAEM 2026 satellite imagery work.",
    stack: ['CNN', 'LSTM', 'Satellite Imagery', 'Deep Learning', 'Python'],
  },
  {
    slug: 'cnn-visualizer',
    category: 'Interpretability · Open Source',
    filter: 'Interpretability',
    name: 'CNN Visualizer Contributions',
    context: 'Open source · Vision model interpretability tooling',
    problem:
      'Making convolutional vision models inspectable so a prediction can be traced to the image features that actually drove it.',
    approach:
      'Active contributions to cnn-visualizer, improving tools for visualizing intermediate activations and feature maps for the community.',
    stages: [
      { label: 'Inspect', text: 'Surface intermediate activations from convolutional layers of vision models.' },
      { label: 'Visualize', text: 'Render feature maps so the visual evidence behind a prediction can be examined.' },
      { label: 'Debug', text: 'Use interpretability output to identify shortcut learning, weak inputs, and failure modes.' },
    ],
    constraints: [
      'Faithfulness to real model activations',
      'Usable for debugging practical vision models',
    ],
    outcome: 'Open-source contributor strengthening interpretability tooling for computer vision practitioners.',
    stack: ['Python', 'CNNs', 'Feature Maps', 'Interpretability'],
  },
]

const IMAGING_PIPELINE = [
  {
    step: '01',
    title: 'Acquisition',
    desc: 'Start with the sensor and the scene: framing, illumination, resolution, noise, and stream stability before any model is chosen.',
    tags: ['Camera framing', 'Illumination', 'IP-camera streams'],
  },
  {
    step: '02',
    title: 'Preprocessing',
    desc: 'Condition raw frames into a consistent input contract—resize, normalization, contrast and color handling, and geometric cleanup.',
    tags: ['OpenCV', 'Normalization', 'Restoration'],
  },
  {
    step: '03',
    title: 'Modeling & Detection',
    desc: 'Choose the simplest representation that meets the constraint, from classical CV to compact detectors and hybrid CNN–sequence models.',
    tags: ['YOLO11n', 'CNN / LSTM', 'Classical CV'],
  },
  {
    step: '04',
    title: 'Optimization',
    desc: 'Quantize and export for the target runtime so inference fits real compute, memory, latency, and offline budgets.',
    tags: ['ONNX Runtime', 'TensorFlow Lite / LiteRT', 'Quantization'],
  },
  {
    step: '05',
    title: 'Verification & Output',
    desc: 'Test against edge cases, inspect activations and failure modes, then deliver outputs that a human can read, trust, and act on.',
    tags: ['Rubric-based checks', 'Feature maps', 'Structured reports'],
  },
]

const SECONDARY_PROJECTS = [
  {
    name: 'DynamicLLM Runtime',
    note: 'Rust runtime with dynamic model routing, memory-aware caching, and CPU/RAM/GPU/VRAM/latency monitoring.',
  },
  {
    name: 'OctoBot',
    note: 'Local-first Rust/Axum + Python + React/Tauri platform with multi-agent planning, vector memory, and approval controls.',
  },
  {
    name: 'Desk AI Assistant',
    note: 'Raspberry Pi + RFID + OLED personal desk assistant.',
  },
  {
    name: 'Suskbs sus34',
    note: 'Ergogen-designed split keyboard build.',
  },
  {
    name: 'Deluge Editor',
    note: 'Tooling for editing and workflow efficiency.',
  },
  {
    name: 'Lunofetch',
    note: 'Published on PyPI — a lightweight system fetch utility.',
    link: PYPI,
  },
]

const CAPABILITIES = [
  {
    title: 'Digital Imaging & Vision',
    items: ['Image preprocessing', 'OpenCV / classical CV', 'Object detection (YOLO11n)', 'Defect inspection', 'ANPR & OCR', 'Satellite imagery'],
  },
  {
    title: 'Edge & On-Device Vision',
    items: ['TensorFlow Lite / LiteRT', 'ONNX Runtime', 'Quantization trade-offs', 'Android (Kotlin)', 'Offline-first pipelines', 'Latency-aware UX'],
  },
  {
    title: 'Evaluation & Interpretability',
    items: ['Rubric-driven test cases', 'Failure-mode documentation', 'CNN feature maps', 'Model evaluation', 'Human-in-the-loop review'],
  },
  {
    title: 'Systems & Supporting Work',
    items: ['Python', 'Rust & Go', 'C/C++ & Kotlin', 'PostgreSQL & Room', 'Docker & Linux', 'React / Node.js'],
  },
]

interface ArticleSection {
  heading: string
  body: string
}

interface ArticleReference {
  label: string
  url: string
}

interface Article {
  slug: string
  tag: string
  title: string
  description: string
  meta: string
  sections: ArticleSection[]
  takeaway: string
  references: ArticleReference[]
}

const NOTES: Article[] = [
  {
    slug: 'vision-evaluation',
    tag: 'Evaluation',
    title: 'Vision Evaluation & Verification Notes',
    description:
      'How I build test cases for image pipelines, catch preprocessing and state bugs, and document failure modes before shipping.',
    meta: '4 min read',
    sections: [
      {
        heading: 'Start with the input contract',
        body: 'Most bugs that look like model failures are input-contract mismatches. Write down the expected resolution, channel order, color space, and normalization before tuning anything, then verify that capture and training apply the exact same steps.',
      },
      {
        heading: 'Test the boring failures first',
        body: 'Low light, motion blur, partial occlusion, awkward framing, empty frames, and repeated frames belong in a small fixed fixture set. Running that set after every change catches regressions that an average score hides.',
      },
      {
        heading: 'Separate detection errors from reporting errors',
        body: 'In detection-to-report pipelines like Capsule AI, keep intermediate bounding boxes and structured outputs visible. Knowing whether a bad result came from localization, classification, or the summary layer changes what you fix next.',
      },
      {
        heading: 'Document the failure modes',
        body: 'Every pipeline should ship with a plain list of conditions where it is likely to struggle and what a human reviewer should do instead. That list is part of the deliverable, not an apology at the end.',
      },
      {
        heading: 'Version the fixture set with the code',
        body: 'Keep the evaluation images, expected outputs, and preprocessing version alongside the pipeline implementation. When a result changes, you can tell whether the model, the capture path, or the scoring rule moved.',
      },
    ],
    takeaway: 'A vision system is only as reliable as the contract between its capture, preprocessing, and evaluation steps.',
    references: [
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
      { label: 'Ultralytics YOLO11 Docs', url: 'https://docs.ultralytics.com/models/yolo11/' },
      { label: 'ONNX Runtime Docs', url: 'https://onnxruntime.ai/docs/' },
    ],
  },
  {
    slug: 'imaging-postmortems',
    tag: 'Systems',
    title: 'Imaging Systems Postmortems',
    description:
      'Quantization trade-offs, on-device memory eviction, and IP-camera streaming bottlenecks from real vision builds.',
    meta: '5 min read',
    sections: [
      {
        heading: 'Quantization is a latency decision',
        body: 'Moving a model to a quantized TensorFlow Lite / LiteRT build cuts memory and compute on Android, which matters when inference shares a device with a live camera preview. The trade-off is finer detail: subtle defect edges need before-and-after checks on difficult samples, not only an average score.',
      },
      {
        heading: 'Memory pressure on mobile',
        body: 'Preview buffers, bitmap copies, and model arenas all compete for the same budget. Releasing intermediate frames deliberately and reusing buffers keeps the inference loop steady instead of letting the OS evict memory mid-capture.',
      },
      {
        heading: 'IP-camera streams are not datasets',
        body: 'Frame pacing, keyframe intervals, and reconnects affect a live stream far more than headline resolution. A decode-and-drop path that never blocks on a stale frame is usually more valuable than a larger model.',
      },
      {
        heading: 'The fix often lives outside the model',
        body: 'Several of the most useful improvements came from capture timing and buffer discipline rather than architecture changes. Measure the whole frame path before reaching for a heavier network.',
      },
      {
        heading: 'Make offline state observable',
        body: 'Persisting inspection records locally with Room and surfacing detection trends in an on-device dashboard turns a one-shot prediction into a reviewable workflow. It also makes storage, retry, and failure states visible during testing.',
      },
    ],
    takeaway: 'Measure the whole frame path before reaching for a bigger model.',
    references: [
      { label: 'TensorFlow Lite / LiteRT', url: 'https://ai.google.dev/edge/litert' },
      { label: 'Android Memory Management', url: 'https://developer.android.com/topic/performance/memory' },
      { label: 'Android Room', url: 'https://developer.android.com/jetpack/androidx/releases/room' },
    ],
  },
  {
    slug: 'icaem-research-notes',
    tag: 'Research & Talks',
    title: 'Research & Talk Notes',
    description:
      'Summaries and takeaways from ICAEM 2026 satellite imagery work, IEEE poster sessions, and workshop handouts.',
    meta: '4 min read',
    sections: [
      {
        heading: 'Satellite imagery as a sequence problem',
        body: 'A single frame rarely tells the whole story. Combining convolutional spatial features with recurrent context across observations helps separate transient artifacts from anomalies that persist or evolve.',
      },
      {
        heading: 'The review loop matters',
        body: 'Anomaly flagging works best as a triage aid for a human reviewer. Showing context and uncertainty plainly is more useful than presenting an unqualified verdict, especially on imbalanced geospatial data.',
      },
      {
        heading: 'What talks and posters taught me',
        body: 'Explaining the input contract, data limits, and evaluation method earns more trust than a headline number. The same applies to workshop handouts and peer discussions.',
      },
      {
        heading: 'Keeping the boundary explicit',
        body: 'Research prototypes are valuable precisely when their scope is clear. Separating demonstrated results from planned work makes the findings easier for others to build on.',
      },
      {
        heading: 'Translate research into reproducible notes',
        body: 'Record the data source, input contract, model architecture, and review rubric in one place. That makes a poster or talk useful to someone reproducing the work months later, not just an audience during the session.',
      },
    ],
    takeaway: 'Research work is strongest when the boundary between evidence and speculation is explicit.',
    references: [
      { label: 'Google Earth Engine', url: 'https://developers.google.com/earth-engine' },
      { label: 'ESA Earth Observation Gateway', url: 'https://earth.esa.int/eogateway/' },
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
    ],
  },
  {
    slug: 'preprocessing-ceiling',
    tag: 'Digital Imaging',
    title: 'What Preprocessing Decides Before a Model Ever Runs',
    description:
      'Why resize, normalization, contrast, and framing choices quietly set the ceiling for any vision system.',
    meta: '4 min read',
    sections: [
      {
        heading: 'The contract starts at capture',
        body: 'Sensor noise, illumination, and lens geometry decide what information survives into the frame. No downstream network can recover detail that was never captured, so framing and lighting deserve attention before model selection.',
      },
      {
        heading: 'Normalization is a promise',
        body: 'Training and inference must agree on channel order, scaling, and color-space conversion. A mismatch here is silent: the pipeline still runs, but predictions drift in ways that look mysterious until you inspect the tensor.',
      },
      {
        heading: 'Contrast and geometry are domain choices',
        body: 'Conditioning frames helps on uneven surfaces, but aggressive enhancement can erase the exact texture a defect detector needs. Every preprocessing step should be justified against the visual signal of interest.',
      },
      {
        heading: 'Keep stages inspectable',
        body: 'Saving intermediate frames lets you debug preprocessing independently of the network. It turns a vague accuracy complaint into a concrete visual check.',
      },
      {
        heading: 'Capture-time decisions are preprocessing too',
        body: 'CameraX exposure, focus, and framing constraints shape the frame before OpenCV ever sees it. Treat capture settings as part of the same versioned pipeline so results stay repeatable on different devices.',
      },
    ],
    takeaway: 'Treat preprocessing as a versioned part of the model, not as glue code.',
    references: [
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
      { label: 'Android CameraX', url: 'https://developer.android.com/media/camera/camerax' },
      { label: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
    ],
  },
  {
    slug: 'quantizing-offline-detector',
    tag: 'Edge Vision',
    title: 'Quantizing a Defect Detector for Offline Android',
    description:
      'Notes on taking a trained vision model to TensorFlow Lite / LiteRT with a predictable on-device budget.',
    meta: '5 min read',
    sections: [
      {
        heading: 'Define the budget before exporting',
        body: 'Start with acceptable latency, memory, and thermal behavior on the target phone. Those limits decide the input size and quantization path more than any benchmark on a workstation.',
      },
      {
        heading: 'Quantization with verification',
        body: 'Post-training quantization shrinks the model and speeds up inference, but fine defect boundaries can soften. Compare difficult samples before and after conversion instead of trusting a single aggregate metric.',
      },
      {
        heading: 'Build around the runtime',
        body: 'Kotlin camera intake, a fixed input contract, and buffer reuse keep the loop steady with no network dependency. Offline operation is a system property, not just a model property.',
      },
      {
        heading: 'Design for the operator',
        body: 'Return a clear result with enough context to act, and make failure states obvious when the camera or model cannot run. Reliability includes knowing when the system should step aside.',
      },
      {
        heading: 'Verify on the target hardware',
        body: 'Benchmark latency, memory, and thermal behavior on the actual phone rather than a workstation. A model that passes offline checks on a laptop can still stall a live CameraX preview once preview buffers and model arenas share memory.',
      },
    ],
    takeaway: 'Offline vision succeeds when runtime discipline and operator clarity are designed together.',
    references: [
      { label: 'TensorFlow Lite / LiteRT', url: 'https://ai.google.dev/edge/litert' },
      { label: 'TFLite Post-Training Quantization', url: 'https://www.tensorflow.org/lite/performance/post_training_quantization' },
      { label: 'Quantization & Integer-Only Inference (arXiv)', url: 'https://arxiv.org/abs/1712.05877' },
      { label: 'Android CameraX', url: 'https://developer.android.com/media/camera/camerax' },
    ],
  },
  {
    slug: 'feature-maps-debugging',
    tag: 'Interpretability',
    title: 'Reading CNNs: Feature Maps as a Debugging Tool',
    description:
      'How visualizing intermediate activations helps catch shortcut learning and weak inputs in vision models.',
    meta: '4 min read',
    sections: [
      {
        heading: 'Look before and after the classifier',
        body: 'Early activations reveal whether edges, texture, and illumination are being captured at all. If the input is poorly conditioned, later layers cannot compensate reliably.',
      },
      {
        heading: 'Spotting shortcuts',
        body: 'When feature maps track background or framing instead of the object of interest, the model has learned a shortcut. That visual check often explains a failure faster than another round of hyperparameter tuning.',
      },
      {
        heading: 'From visualization to a fix',
        body: 'Pair activation inspection with a capture or preprocessing change, then re-check the same samples. Interpretability is most useful when it leads directly to a concrete experiment.',
      },
      {
        heading: 'Open-source tooling',
        body: 'Contributing to cnn-visualizer reinforced how much faster debugging gets when feature maps are a first-class view rather than an afterthought.',
      },
    ],
    takeaway: 'A feature map is a cheap way to ask what the network actually saw.',
    references: [
      { label: 'Distill — Feature Visualization', url: 'https://distill.pub/2017/feature-visualization/' },
      { label: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
    ],
  },
  {
    slug: 'capsule-ai-reporting',
    tag: 'Systems',
    title: 'From Detections to a Reviewable Report',
    description:
      'How YOLO11n, ONNX Runtime, and a multi-agent reporting layer turn capsule-endoscopy frames into structured findings.',
    meta: '4 min read',
    sections: [
      {
        heading: 'Keep detection and language separate',
        body: 'The detector produces bounded visual evidence; the reporting layer only interprets that evidence. Keeping the boundary explicit makes it possible to check whether a bad report came from a missed abnormality or from an overconfident summary.',
      },
      {
        heading: 'Use agents for consistency, not authority',
        body: 'Multiple agents can cross-check findings, recommendations, and severity language, but none of them should invent visual evidence that was not detected. The structured detection output is the source of truth.',
      },
      {
        heading: 'Automate the PDF, not the verdict',
        body: 'Automated PDF generation and severity assessment make the output easy to review, while the prototype stays clearly documented as not clinically validated. A clean document format is a usability feature, not a substitute for clinical evaluation.',
      },
    ],
    takeaway: 'A reporting layer is useful only when every sentence can be traced back to a visual finding.',
    references: [
      { label: 'Ultralytics YOLO11 Docs', url: 'https://docs.ultralytics.com/models/yolo11/' },
      { label: 'ONNX Runtime Docs', url: 'https://onnxruntime.ai/docs/' },
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
    ],
  },
  {
    slug: 'anpr-classic-cv',
    tag: 'Digital Imaging',
    title: 'Why Classical CV Still Wins on ANPR',
    description:
      'Plate localization, normalization, and character recognition as a practical OpenCV pipeline.',
    meta: '3 min read',
    sections: [
      {
        heading: 'Localize before you recognize',
        body: 'Plate recognition fails most often on localization, not character classification. Getting a clean, perspective-normalized crop with OpenCV gives the recognizer a consistent input even when scene lighting and angle vary.',
      },
      {
        heading: 'Inspect every intermediate stage',
        body: 'Classical pipelines are easy to debug because thresholded regions, contours, and corrected crops can be saved and viewed directly. That transparency is valuable when tuning for real-world clutter and competing text.',
      },
      {
        heading: 'Know when a detector is the better tool',
        body: 'Classical CV is fast and inspectable on constrained inputs, but heavy occlusion or extreme angles may call for a learned detector. Start simple, measure the failure cases, and add complexity only where the evidence demands it.',
      },
    ],
    takeaway: 'A well-conditioned crop is worth more than a larger recognizer.',
    references: [
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
      { label: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
    ],
  },
]

const EXPERIENCE = [
  {
    period: 'Competitions & Honors',
    title: 'Digital Imaging & Vision Recognition',
    org: 'TN-IMPACT 2026 · AI Hack ’25 · IGNITE',
    points: [
      'TN-IMPACT 2026 — 4th Prize for ScanFix, an offline industrial defect detection system on Android.',
      "AI Hack ’25 — Top 10 Finalist for autonomous satellite anomaly detection.",
      'IGNITE Oct 2026 — PatchProof selected.',
      'Meta Global AI Hackathon — Top 5 Recognition (announced prize: $350).',
      'Codex Hackathon — Top 10 Recognition (announced prize: $100).',
      "BuildX'26 Recognition — Resourcio Community, July 2026.",
    ],
  },
  {
    period: 'Research & Open Source',
    title: 'Imaging Research & Tooling',
    org: 'ICAEM 2026 · cnn-visualizer',
    points: [
      'Satellite imagery anomaly work presented through ICAEM 2026 research activity.',
      'Active contributor to cnn-visualizer, improving CNN activation and feature-map interpretability tooling.',
      'Documented quantization trade-offs and IP-camera streaming bottlenecks from hands-on builds.',
    ],
  },
  {
    period: 'Experience',
    title: 'Internships & Teaching',
    org: 'Persevex · BluStock Fintech · Cognifyz Technologies · MAKE Labs',
    points: [
      'AI Intern, Persevex (May–Sep 2026) — AI/ML model development, experimentation, and implementation of practical AI solutions.',
      'AI/ML Intern, BluStock Fintech (Apr–May 2026) — ML solutions for financial analytics, prediction, and real-time data processing.',
      'Frontend Developer Intern, Cognifyz Technologies (Dec 2025–Jan 2026) — responsive interfaces and optimized frontend components.',
      'Python AI Tutor Intern, MAKE Labs (Apr–May 2025) — taught Python and AI through hands-on exercises and technical problem-solving.',
    ],
  },
  {
    period: 'Leadership & Community',
    title: 'Campus & Community',
    org: 'AI Vanguard Club · Workshops & Mentoring',
    points: [
      'Campus ambassador roles and community involvement across Hosur and Bengaluru.',
      'Mentoring and workshops including APETRE 3.0, NCRPAIDST 2K26, and AI Vanguard Club activities.',
      'Focus on practical, reproducible learning and peer collaboration.',
    ],
  },
  {
    period: 'Education',
    title: 'B.Tech, AI & Data Science',
    org: 'Er. Perumal Manimekalai College of Engineering, Hosur · Anna University · 2023–2027',
    points: [
      'CGPA: 9.16.',
      'Coursework connected with hands-on digital imaging, vision model evaluation, and applied ML.',
    ],
  },
]

const CERTIFICATE_GROUPS = [
  {
    category: 'AI & Generative AI',
    items: [
      {
        title: 'Agentic AI: Building the Next Generation of Smart Agents',
        issuer: 'Data Science Academy, School of AI',
        date: '100% Complete',
        skills: ['Agentic AI', 'AI Agents'],
      },
      {
        title: 'Certificate Program in Applied AI (Statistics to NLP)',
        issuer: 'HCL GUVI',
        date: 'June 2026',
        id: 'S36W02HPs247f817h1',
        skills: ['Artificial Intelligence (AI)', 'NLP', 'Statistics'],
      },
      {
        title: 'Prompt Engineering for Generative AI',
        issuer: 'VIT-AP University',
        date: 'July 2026',
        skills: ['Generative AI', 'Prompt Engineering'],
      },
      {
        title: 'Microsoft Applied Skills: Accelerate AI-assisted development by using GitHub Copilot',
        issuer: 'Microsoft',
        date: 'September 2026',
        id: 'A071E41A4D874106',
        skills: ['GitHub Copilot', 'AI-assisted Development'],
      },
      {
        title: 'n8n Masterclass: Build AI Automation Workflow Without Coding',
        issuer: 'Udemy',
        date: 'February 2026',
        id: 'UC-ed7a94e4-655d-4eb8-970d-cbc998a8585e',
        skills: ['n8n', 'AI Automation'],
      },
    ],
  },
  {
    category: 'Data & Analytics',
    items: [
      {
        title: 'Master Statistics for Business & Data Science 2026',
        issuer: 'Woody Lewenstein, Starweaver Academy, Paul Siegel',
        date: '2026 · 100% Complete',
        skills: ['Statistics', 'Data Science', 'Business Analytics'],
      },
      {
        title: 'Data Analyst - Big 4 Ready',
        issuer: 'OneRoadmap',
        date: 'April 2026',
        skills: ['Data Analytics'],
      },
      {
        title: 'Deloitte Australia - Data Analytics Job Simulation',
        issuer: 'Forage',
        date: 'February 2026',
        id: 'RNgiNoiLLp5imqnse',
        skills: ['Data Analytics'],
      },
    ],
  },
  {
    category: 'Software & Backend',
    items: [
      {
        title: 'Java Training Crash Course for Java Beginners',
        issuer: 'Crunch Coding Institute',
        date: '100% Complete',
        skills: ['Java'],
      },
      {
        title: 'Master Go (Golang): Build Scalable Web Applications',
        issuer: 'Sheikh Coding Institute',
        date: '100% Complete',
        skills: ['Go (Golang)', 'Web Applications'],
      },
      {
        title: 'GO Programming: The Complete Guide to Golang Development',
        issuer: 'Muhammad Riaz Uddin',
        date: '100% Complete',
        skills: ['Go (Golang)'],
      },
      {
        title: 'PostgreSQL for Developers: Design, Query & Scale Databases',
        issuer: 'Brighter Futures Hub',
        date: '100% Complete',
        skills: ['PostgreSQL', 'Database Design'],
      },
      {
        title: 'Software Development with Rust: Building Real World Projects',
        issuer: 'Christ Raharja',
        date: '100% Complete',
        skills: ['Rust', 'Software Development'],
      },
      {
        title: 'Golang Basic Certificate',
        issuer: 'HackerRank',
        date: 'November 2026',
        id: '6c159c145b36',
        skills: ['Go (Programming Language)'],
      },
      {
        title: 'LFEL1002: Getting Started with Rust',
        issuer: 'The Linux Foundation',
        date: 'June 2026',
        skills: ['Rust'],
      },
      {
        title: 'C++ Programming',
        issuer: 'Udemy',
        date: 'January 2026',
        id: 'UC-6ebcd7d7-64c0-42ab-b6fb-256214e78469',
        skills: ['C++'],
      },
    ],
  },
  {
    category: 'Web & Product',
    items: [
      {
        title: 'Web Design for Web Developers: Build Beautiful Websites!',
        issuer: 'Jonas Schmedtmann',
        date: '100% Complete',
        skills: ['Web Design', 'CSS', 'UI'],
      },
      {
        title: 'Masterclass App Development Bootcamp',
        issuer: 'Udemy',
        date: 'February 2026',
        id: 'UC-594a06e0-1ee5-4619-6713-510405798eaa',
        skills: ['App Development'],
      },
      {
        title: 'Kickstart Your Full Stack Career with the Right Tools and Skills',
        issuer: 'GUVI',
        date: 'November 2025',
        id: '7640p9MX13Z3zDJIr2',
        skills: ['Full Stack'],
      },
    ],
  },
  {
    category: 'Programs & Memberships',
    items: [
      {
        title: "BuildX'26",
        issuer: 'Resourcio Community',
        date: 'July 2026',
        id: 'c0db5146-325b-4647-af26-04b14a484341',
        skills: ['Build Program'],
      },
      {
        title: "Apertre3.0",
        issuer: 'Resourcio Community',
        date: 'January 2026',
        id: '7caf9683-7fa5-4908-8bf8-b59704e854c8',
        skills: ['Open Source Program'],
      },
      {
        title: 'ISC2 Candidate',
        issuer: 'ISC2',
        date: 'Issued Feb 2026 · Expires Feb 2036',
        skills: ['Cybersecurity'],
      },
    ],
  },
]

const AMBASSADOR_ROLES = [
  'Microsoft Campus Ambassador',
  'E-Cell IIT Bombay Campus Ambassador',
]

const CONTACT_ROUTES = [
  { label: 'Digital Imaging & Vision Roles', note: 'Full-time or internship opportunities across image processing and CV.' },
  { label: 'Edge / On-Device Vision', note: 'Quantized, offline-first inspection and detection pipelines.' },
  { label: 'Evaluation / QA Contracts', note: 'Vision pipeline verification and audit feedback.' },
  { label: 'Research & Talks', note: 'Papers, workshops, and technical sessions.' },
  { label: 'Hardware / Freelance Builds', note: 'Embedded, IoT, and prototype builds.' },
]

function useTypewriter(text: string, speed = 28, startDelay = 350) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let intervalId: number | undefined
    const timeoutId = window.setTimeout(() => {
      let index = 0
      intervalId = window.setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) window.clearInterval(intervalId)
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [text, speed, startDelay])

  return displayed
}

function useCardSwapSize() {
  const [size, setSize] = useState({ width: 520, height: 320 })
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      if (w < 520) setSize({ width: 292, height: 340 })
      else if (w < 700) setSize({ width: 340, height: 330 })
      else if (w < 1100) setSize({ width: 420, height: 320 })
      else setSize({ width: 520, height: 320 })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return size
}

function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

function ArticlePage({ article, onBack }: { article: Article; onBack: () => void }) {
  const [copiedLink, setCopiedLink] = useState(false)
  const others = NOTES.filter((n) => n.slug !== article.slug)
  useReveal([article.slug])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 1500)
    } catch {
      // fail silently
    }
  }

  return (
    <div className="article-page">
      <header className="sticky top-0 z-20 w-full">
        <div className="nav-surface flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <a href="#home" className="flex items-center gap-3" aria-label="Go to top">
            <span
              className="text-[20px] font-bold tracking-tight text-black sm:text-[24px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {NAME}
            </span>
            <span className="hidden font-mono text-[13px] text-black/55 sm:inline-block">
              / {HANDLE}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-[15px] text-black/80 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="font-medium transition-opacity hover:opacity-60">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-5">
            <button type="button" onClick={onBack} className="article-back">
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline">All notes</span>
            </button>
            <a
              href="#contact"
              className="hidden items-center rounded-full bg-black/5 px-4 py-[0.45rem] text-[14px] font-semibold text-black transition-colors duration-200 hover:bg-black hover:text-white sm:inline-flex"
            >
              Get in touch
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-12 sm:px-8 md:px-10 md:pt-16">
        <div className="mx-auto max-w-[840px]">
          <div className="article-enter">
            <p className="eyebrow">Notes</p>
            <p className="article-tag">{article.tag}</p>
            <h1 className="article-title">{article.title}</h1>
            <p className="article-intro">{article.description}</p>
            <div className="article-actions">
              <p className="article-meta">{article.meta} · {NAME}</p>
              <button type="button" onClick={copyLink} className="article-copy" aria-label="Copy article link">
                {copiedLink ? 'Link copied!' : 'Copy link'}
              </button>
            </div>
          </div>

          <div className="article-body">
            {article.sections.map((section, i) => (
              <section key={section.heading} className="article-section" style={{ ['--delay' as string]: `${i * 0.06}s` }}>
                <h2 className="article-heading">{section.heading}</h2>
                <p className="article-text">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="article-takeaway">
            <p className="article-takeaway-label">Takeaway</p>
            <p className="article-takeaway-text">{article.takeaway}</p>
          </div>

          <div className="article-references">
            <h2 className="article-references-title">References</h2>
            <div className="article-references-list">
              {article.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-reference"
                >
                  <span>{ref.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="article-footer">
            <button type="button" onClick={onBack} className="btn-pill btn-pill-primary">
              <span aria-hidden="true">←</span>
              <span>Back to all notes</span>
            </button>
            <a href={RESUME_URL} download="Tharun_Resume.pdf" className="btn-pill btn-pill-outline">
              <span>Download Resume</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <section className="section-block">
          <div className="section-head">
            <div>
              <p className="eyebrow">Notes</p>
              <h2 className="section-title">Keep reading.</h2>
              <p className="section-lead">More short notes on digital imaging, evaluation, and on-device vision.</p>
            </div>
          </div>
          <div className="notes-grid">
            {others.map((note, i) => (
              <a
                key={note.slug}
                href={`#/notes/${note.slug}`}
                className="note-card"
                data-reveal
                style={{ ['--delay' as string]: `${i * 0.05}s` }}
              >
                <div className="note-top">
                  <span className="note-tag">{note.tag}</span>
                  <span className="note-meta">{note.meta}</span>
                </div>
                <h3 className="note-title">{note.title}</h3>
                <p className="note-desc">{note.description}</p>
                <p className="note-cta">Read article <span aria-hidden="true">→</span></p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-[1] px-5 py-6 sm:px-8 md:px-10">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[15px] font-bold text-black/85" style={{ fontFamily: 'var(--font-heading)' }}>
              {NAME} <span className="text-black/35">/</span>{' '}
              <span className="font-normal text-black/60" style={{ fontFamily: 'var(--font-body)' }}>{ROLE}</span>
            </p>
            <p className="mt-1 text-[13px] text-black/45">Built with care. Proof over hype.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-black/55">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">LinkedIn</a>
            <a href={PYPI} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">PyPI</a>
            <span className="text-black/25">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pillsVisible, setPillsVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeImagingFilter, setActiveImagingFilter] = useState<ImagingFilter>('All')
  const [activeNoteFilter, setActiveNoteFilter] = useState<'All' | 'Evaluation' | 'Systems' | 'Research' | 'Imaging'>('All')
  const [activeCertGroup, setActiveCertGroup] = useState(0)
  const route = useHashRoute()

  const displayed = useTypewriter(TYPEWRITER_TEXT, 28, 350)
  useReveal([activeImagingFilter, activeNoteFilter, route])
  const cardSize = useCardSwapSize()

  useEffect(() => {
    const t = window.setTimeout(() => setPillsVisible(true), 400)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // fail silently
    }
  }

  const closeMenu = () => setMenuOpen(false)

  const activeGroup = CERTIFICATE_GROUPS[activeCertGroup]
  const activeArticle = route.startsWith('#/notes/')
    ? NOTES.find((n) => n.slug === route.slice('#/notes/'.length))
    : undefined

  const backToNotes = () => {
    window.location.hash = ''
    window.setTimeout(() => document.getElementById('notes')?.scrollIntoView(), 0)
  }

  const selectCertGroup = (index: number) => {
    setActiveCertGroup(index)
  }

  const filteredStudies = IMAGING_CASE_STUDIES.filter((study) => {
    if (activeImagingFilter === 'All') return true
    return study.filter === activeImagingFilter
  })

  const filteredNotes = NOTES.filter((note) => {
    if (activeNoteFilter === 'All') return true
    if (activeNoteFilter === 'Research') return note.tag === 'Research & Talks'
    if (activeNoteFilter === 'Imaging') return ['Digital Imaging', 'Edge Vision', 'Interpretability'].includes(note.tag)
    return note.tag === activeNoteFilter
  })

  if (activeArticle) return <ArticlePage article={activeArticle} onBack={backToNotes} />

  return (
    <div className="relative min-h-screen bg-white text-black">
      {/* Navbar */}
      <header className="fixed top-0 left-0 z-20 w-full">
        <div className="nav-surface flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <a href="#home" className="flex items-center gap-3" aria-label="Go to top">
            <span
              className="text-[20px] tracking-tight text-black sm:text-[24px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {NAME}
            </span>
            <span className="hidden text-[13px] text-black/50 sm:inline-block" style={{ letterSpacing: '0.08em' }}>
              / {HANDLE}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-[15px] text-black/80 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-opacity hover:opacity-60">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-black/70 transition-opacity hover:opacity-100"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-black/5 px-4 py-[0.45rem] text-[14px] font-semibold text-black transition-colors duration-200 hover:bg-black hover:text-white"
            >
              Get in touch
            </a>
          </div>

          <button
            type="button"
            className="relative z-20 flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className="h-[2px] w-6 bg-black transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'translateY(0) rotate(0)' }}
            />
            <span className="h-[2px] w-6 bg-black transition-opacity duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
            <span
              className="h-[2px] w-6 bg-black transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'translateY(0) rotate(0)' }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className="fixed inset-0 z-[15] flex flex-col justify-center bg-white/95 px-8 backdrop-blur-md transition-opacity duration-300 lg:hidden"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-start gap-7" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[32px] font-medium text-black transition-opacity hover:opacity-60"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-[18px] font-semibold text-black/70 transition-opacity hover:opacity-60"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            GitHub ↗
          </a>
        </nav>
      </div>
      {/* Hero */}
      <main id="home" className="relative z-[1]">
        <section className="flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:justify-center md:px-10 md:pb-10 md:pt-24">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.02em] text-black/65">
                {LOCATION} · {ROLE}
              </p>

              <h1 className="mb-5">
                <span
                  className="hero-enter block text-[clamp(40px,7vw,82px)] font-bold leading-[0.95] tracking-[-0.045em] text-black"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {NAME}
                </span>
                <span className="mt-3 block text-[clamp(16px,2.2vw,22px)] font-light tracking-[0.01em] text-black/58">
                  also known as <span className="font-bold text-black">{HANDLE}</span>
                </span>
              </h1>

              <p
                className="mb-6 max-w-[680px] font-medium text-black"
                style={{ fontSize: 'clamp(20px, 3.2vw,30px)', lineHeight: 1.3 }}
              >
                {TAGLINE}
              </p>

              <p
                className="mb-7 min-h-[54px] max-w-[640px] font-normal text-black/72"
                style={{ fontSize: 'clamp(16px, 2.2vw, 22px)', lineHeight: 1.45 }}
                aria-live="polite"
              >
                {displayed}
              </p>

              {/* CTAs */}
              <div
                className="hero-actions"
                style={{
                  opacity: pillsVisible ? 1 : 0,
                  transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <a href="#imaging" className="btn-pill btn-pill-primary">
                  <span>View Imaging Work</span>
                  <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href={RESUME_URL} download="Tharun_Resume.pdf" className="btn-pill btn-pill-outline">
                  <span>Download Resume</span>
                  <svg className="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 4v11m-5-5 5 5 5-5M5 19h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-ghost">
                  <span>GitHub</span>
                  <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-pill btn-pill-ghost btn-pill-wide-mobile"
                  aria-label="Copy email address"
                  title={copied ? 'Copied!' : `Copy ${EMAIL}`}
                >
                  <span className="btn-label">{copied ? 'Email copied!' : EMAIL}</span>
                  <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M7 15H5.5A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Proof strip / quick stats */}
            <div className="lg:pb-2" data-reveal>
              <div className="glass-panel p-5 sm:p-6">
                <p className="mb-4 text-[12px] font-bold tracking-[0.02em] text-black/50">Proof at a glance</p>
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {PROOF.map((item) => (
                    <div key={item.label} className="pt-4">
                      <p className="text-[24px] font-bold sm:text-[28px] text-black" style={{ fontFamily: 'var(--font-heading)' }}>
                        {item.value}
                      </p>
                      <p className="mt-1 text-[13px] font-normal leading-[1.55] text-black/58">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 pt-4 text-[13px] text-black/60">
                  <a href={PYPI} target="_blank" rel="noopener noreferrer" className="font-semibold transition-opacity hover:opacity-60">
                    PyPI: lunofetch ↗
                  </a>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="font-semibold transition-opacity hover:opacity-60">
                    GitHub: {HANDLE} ↗
                  </a>
                  <span className="text-black/45">B.Tech AI &amp; DS · PMC Tech</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-[1280px] items-center justify-between gap-4 pt-5 text-[12px] font-medium text-black/45">
            <span>Scroll to explore</span>
            <span className="hidden sm:inline">Digital Imaging · OpenCV · Edge Vision · ONNX</span>
          </div>
        </section>

        {/* Digital Imaging Case Studies */}
        <section id="imaging" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Digital imaging portfolio</p>
                <h2 className="section-title">Detailed work, from capture to decision.</h2>
                <p className="section-lead">
                  My primary focus is digital imaging and computer vision: image pipelines that hold up under real
                  sensor, lighting, latency, and deployment constraints. Each case study breaks down the problem,
                  the imaging stages, the constraints, and the verifiable outcome.
                </p>
              </div>
              <div className="filter-row" aria-label="Imaging case study filter">
                {IMAGING_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`filter-pill ${activeImagingFilter === f ? 'is-active' : ''}`}
                    onClick={() => setActiveImagingFilter(f)}
                    aria-pressed={activeImagingFilter === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="case-grid">
              {filteredStudies.map((study, i) => (
                <article key={study.slug} className="case-card" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <p className="case-category">{study.category}</p>
                  <h3 className="case-name">{study.name}</h3>
                  <p className="case-context">{study.context}</p>
                  <div className="case-block">
                    <p className="case-label">Problem</p>
                    <p className="case-text">{study.problem}</p>
                  </div>
                  <div className="case-block">
                    <p className="case-label">Approach</p>
                    <p className="case-text">{study.approach}</p>
                  </div>
                  <div className="case-block">
                    <p className="case-label">Imaging pipeline</p>
                    <ol className="case-stages">
                      {study.stages.map((stage) => (
                        <li key={stage.label} className="case-stage">
                          <span className="case-stage-label">{stage.label}</span>
                          <span className="case-stage-text">{stage.text}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="case-block">
                    <p className="case-label">Constraints</p>
                    <ul className="case-constraints">
                      {study.constraints.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="case-block case-outcome">
                    <p className="case-label">Outcome</p>
                    <p className="case-text">{study.outcome}</p>
                  </div>
                  <div className="tag-row">
                    {study.stack.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Imaging Pipeline */}
        <section id="pipeline" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Working method</p>
                <h2 className="section-title">How I build an imaging system.</h2>
                <p className="section-lead">
                  A five-stage workflow that treats image quality, compute budget, and verification as first-class
                  design inputs rather than afterthoughts.
                </p>
              </div>
            </div>
            <div className="pipeline-flow">
              {IMAGING_PIPELINE.map((stage, i) => (
                <article key={stage.step} className="pipeline-step" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <p className="pipeline-num">{stage.step}</p>
                  <h3 className="pipeline-title">{stage.title}</h3>
                  <p className="pipeline-desc">{stage.desc}</p>
                  <div className="pipeline-tags">
                    {stage.tags.map((t) => (
                      <span key={t} className="pipeline-tag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Supporting Builds */}
        <section id="projects" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Beyond imaging</p>
                <h2 className="section-title">Supporting systems &amp; tooling.</h2>
                <p className="section-lead">
                  Adjacent work in local runtimes, automation, hardware, and developer utilities that supports the
                  same bias toward private, inspectable, reliable software.
                </p>
              </div>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-outline">
                <span>All repositories</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="secondary-shelf" data-reveal>
              <div className="secondary-shelf-head">
                <p className="secondary-label">More builds &amp; tooling</p>
                <p className="secondary-sub">Runtimes, hardware, utilities, and experiments</p>
              </div>
              <div className="secondary-grid">
                {SECONDARY_PROJECTS.map((p) => (
                  <div key={p.name} className="secondary-item">
                    <div className="secondary-top">
                      <p className="secondary-name">{p.name}</p>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="secondary-link" aria-label={`Open ${p.name}`}>
                          ↗
                        </a>
                      )}
                    </div>
                    <p className="secondary-note">{p.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About / Capabilities */}
        <section id="about" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div data-reveal>
              <p className="eyebrow">About</p>
              <h2 className="section-title">Digital imaging with rigor, curiosity, and receipts.</h2>
              <p className="section-lead">
                I&apos;m {NAME}, a B.Tech AI &amp; Data Science engineer based in {LOCATION}, focused on digital
                imaging and computer vision. My work spans industrial defect inspection, visual detection and
                reporting, number plate recognition, satellite imagery analysis, and CNN interpretability.
              </p>
              <p className="section-lead mt-4">
                I care about the whole image chain—how a frame is captured and conditioned, which representation
                fits the compute budget, and how the output is verified before someone acts on it. Local-first
                when privacy matters, edge-ready when latency matters, and explicit about limits when a system
                is still a research prototype.
              </p>

              <div className="about-points">
                <div className="about-point">
                  <p className="about-point-title">Imaging focus</p>
                  <p className="about-point-text">Preprocessing, classical CV and compact detectors, quantization, and on-device inference with OpenCV, ONNX Runtime, and LiteRT.</p>
                </div>
                <div className="about-point">
                  <p className="about-point-title">How I verify</p>
                  <p className="about-point-text">Rubric-driven test cases, feature-map inspection, and documenting failure modes—not just happy paths.</p>
                </div>
                <div className="about-point">
                  <p className="about-point-title">Under the hood</p>
                  <p className="about-point-text">Linux-first workflow, terminal-heavy tooling, and a bias for pipelines you can understand and debug.</p>
                </div>
              </div>
            </div>

            <div data-reveal style={{ ['--delay' as string]: '0.08s' }}>
              <p className="eyebrow">Capabilities</p>
              <div className="cap-grid">
                {CAPABILITIES.map((group) => (
                  <div key={group.title} className="cap-card">
                    <h3 className="cap-title">{group.title}</h3>
                    <ul className="cap-list">
                      {group.items.map((item) => (
                        <li key={item} className="cap-item">
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Notes / Writing */}
        <section id="notes" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Notes</p>
                <h2 className="section-title">Short notes, high signal.</h2>
                <p className="section-lead">
                  Imaging debugging logs, evaluation rubrics, and research takeaways—written to be useful, not performative.
                </p>
              </div>
              <div className="filter-row" aria-label="Notes filter">
                {(['All', 'Evaluation', 'Systems', 'Research', 'Imaging'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`filter-pill ${activeNoteFilter === f ? 'is-active' : ''}`}
                    onClick={() => setActiveNoteFilter(f)}
                    aria-pressed={activeNoteFilter === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="notes-grid">
              {filteredNotes.map((note, i) => (
                <a
                  key={note.slug}
                  href={`#/notes/${note.slug}`}
                  className="note-card"
                  data-reveal
                  style={{ ['--delay' as string]: `${i * 0.05}s` }}
                >
                  <div className="note-top">
                    <span className="note-tag">{note.tag}</span>
                    <span className="note-meta">{note.meta}</span>
                  </div>
                  <h3 className="note-title">{note.title}</h3>
                  <p className="note-desc">{note.description}</p>
                  <p className="note-cta">Read article <span aria-hidden="true">→</span></p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Experience</p>
                <h2 className="section-title">Experience &amp; credentials.</h2>
                <p className="section-lead">
                  Imaging research, competitions, internships, leadership, and education—focused on verifiable work and real outcomes.
                </p>
              </div>
            </div>

            <div className="exp-grid">
              {EXPERIENCE.map((item, i) => (
                <article key={item.title} className="exp-card" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <p className="exp-period">{item.period}</p>
                  <h3 className="exp-title">{item.title}</h3>
                  <p className="exp-org">{item.org}</p>
                  <ul className="exp-points">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="credentials-block" data-reveal>
              <div className="credentials-head cert-folder-head">
                <div>
                  <p className="eyebrow">Certificates</p>
                  <h3 className="credentials-title">Certifications &amp; learning.</h3>
                  <p className="section-lead cert-lead">Pick a folder, then browse certificates like a carousel.</p>
                </div>
              </div>

              <div className="cert-folder-layout">
                <div className="cert-folders" aria-label="Certificate categories">
                  {CERTIFICATE_GROUPS.map((group, index) => {
                    const isActive = index === activeCertGroup
                    return (
                      <button
                        key={group.category}
                        type="button"
                        className={`cert-folder ${isActive ? 'is-active' : ''}`}
                        onClick={() => selectCertGroup(index)}
                        aria-pressed={isActive}
                      >
                        <div className="cert-folder-body">
                          <div className="cert-folder-top">
                            <span className="cert-folder-icon" aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l1.2 1.5H19.5A1.5 1.5 0 0 1 21 9v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                              </svg>
                            </span>
                            <span className="cert-folder-count">{group.items.length}</span>
                          </div>
                          <p className="cert-folder-name">{group.category}</p>
                          <p className="cert-folder-meta">{group.items.length} certificate{group.items.length > 1 ? 's' : ''}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="cert-viewer">
                  <div className="cert-viewer-top">
                    <div>
                      <p className="cert-viewer-label">{activeGroup.category}</p>
                      <p className="cert-viewer-sub">{activeGroup.items.length} certificate{activeGroup.items.length > 1 ? 's' : ''} · auto-cycling</p>
                    </div>
                    <p className="cert-viewer-hint">Hover to pause</p>
                  </div>

                  <div className="cert-swap-stage">
                    <CardSwap
                      key={activeGroup.category}
                      width={cardSize.width}
                      height={cardSize.height}
                      cardDistance={window.innerWidth < 700 ? 22 : 44}
                      verticalDistance={window.innerWidth < 700 ? 26 : 42}
                      delay={3200}
                      pauseOnHover={true}
                      skewAmount={5}
                      easing="elastic"
                    >
                      {activeGroup.items.map((cert, i) => (
                        <Card key={`${cert.title}-${i}`} customClass="cert-swap-card">
                          <div className="cert-swap-card-inner">
                            <div className="cert-swap-card-top">
                              <div className="cert-swap-badge">
                                <span>{activeGroup.category}</span>
                              </div>
                              <span className="cert-swap-index">0{i + 1}</span>
                            </div>
                            <div className="cert-swap-body">
                              <p className="cert-issuer">{cert.issuer}</p>
                              <h4 className="cert-slide-title cert-swap-title">{cert.title}</h4>
                              <p className="cert-date cert-swap-date">{cert.date}</p>
                              {cert.skills && cert.skills.length > 0 && (
                                <div className="cert-skills" aria-label="Skills">
                                  {cert.skills.map((skill) => (
                                    <span key={skill} className="cert-skill">{skill}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="cert-slide-footer cert-swap-footer">
                              {cert.id ? (
                                <p className="cert-id">Credential ID: <span>{cert.id}</span></p>
                              ) : (
                                <p className="cert-id">Credential: <span>Verified</span></p>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </CardSwap>
                  </div>
                  <p className="cert-swap-note">Cards cycle automatically. Hover the stack to pause and read.</p>
                </div>
              </div>
            </div>

            <div className="credentials-block ambassadors-block" data-reveal>
              <div className="credentials-head">
                <div>
                  <p className="eyebrow">Ambassadors</p>
                  <h3 className="credentials-title">Community roles.</h3>
                </div>
              </div>
              <div className="ambassador-grid">
                {AMBASSADOR_ROLES.map((role) => (
                  <div key={role} className="ambassador-card">
                    <p className="ambassador-name">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-block section-contact px-5 pb-28 sm:px-8 md:px-10 lg:pb-16">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div data-reveal>
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Let&apos;s build something reliable.</h2>
              <p className="section-lead">
                Open to digital imaging, computer vision, and edge vision engineering roles, evaluation/QA
                contracts, research talks, and hands-on hardware builds. If the image problem is interesting
                and real, I&apos;m in.
              </p>

              <div className="contact-direct">
                <a className="contact-direct-link" href={`mailto:${EMAIL}`}>
                  <span className="contact-direct-label">Email</span>
                  <span className="contact-direct-value">{EMAIL}</span>
                </a>
                <a className="contact-direct-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">GitHub</span>
                  <span className="contact-direct-value">github.com/Hackb07 ↗</span>
                </a>
                <a className="contact-direct-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">LinkedIn</span>
                  <span className="contact-direct-value">linkedin.com/in/b-tharun-bala-hackb07 ↗</span>
                </a>
                <a className="contact-direct-link" href={PYPI} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">PyPI</span>
                  <span className="contact-direct-value">pypi.org/project/lunofetch ↗</span>
                </a>
                <a className="contact-direct-link" href={RESUME_URL} download="Tharun_Resume.pdf">
                  <span className="contact-direct-label">Resume</span>
                  <span className="contact-direct-value">Tharun_Resume.pdf ↓</span>
                </a>
              </div>

              <p className="contact-note">
                Based in {LOCATION} (IST) · Usually responds within a couple of days.
              </p>
            </div>

            <div data-reveal style={{ ['--delay' as string]: '0.08s' }}>
              <div className="glass-panel p-6 sm:p-7">
                <p className="mb-5 text-[12px] font-bold tracking-[0.02em] text-black/50">What I can help with</p>
                <div className="route-list">
                  {CONTACT_ROUTES.map((r) => (
                    <div key={r.label} className="route-item">
                      <p className="route-label">{r.label}</p>
                      <p className="route-note">{r.note}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3 pt-6">
                  <a href={`mailto:${EMAIL}`} className="btn-pill btn-pill-primary">
                    <span>Email me</span>
                    <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <button type="button" onClick={handleCopyEmail} className="btn-pill btn-pill-outline">
                    <span>{copied ? 'Copied!' : 'Copy email'}</span>
                  </button>
                  <a href={RESUME_URL} download="Tharun_Resume.pdf" className="btn-pill btn-pill-outline">
                    <span>Download Resume</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-[1] px-5 py-6 sm:px-8 md:px-10">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[15px] text-black/85" style={{ fontFamily: 'var(--font-heading)' }}>
              {NAME} <span className="text-black/35">/</span> <span className="text-black/60" style={{ fontFamily: 'var(--font-body)' }}>{ROLE}</span>
            </p>
            <p className="mt-1 text-[13px] text-black/45">Built with care. Proof over hype.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-black/50">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">LinkedIn</a>
            <a href={PYPI} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">PyPI</a>
            <span className="text-black/25">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav (per blueprint: 4 items) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <a href="#home" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-4.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          <span>Home</span>
        </a>
        <a href="#imaging" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5A1.5 1.5 0 0 1 5.5 5h4A1.5 1.5 0 0 1 11 6.5v4A1.5 1.5 0 0 1 9.5 12h-4A1.5 1.5 0 0 1 4 10.5v-4Zm9 0A1.5 1.5 0 0 1 14.5 5h4A1.5 1.5 0 0 1 20 6.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4Zm-9 9A1.5 1.5 0 0 1 5.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 9.5 21h-4A1.5 1.5 0 0 1 4 19.5v-4Zm9 0a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4Z" stroke="currentColor" stroke-width="1.5"/></svg>
          <span>Imaging</span>
        </a>
        <a href="#notes" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4h7l4 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 4v4h4M8.5 13h7M8.5 16.5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <span>Notes</span>
        </a>
        <a href="#contact" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/></svg>
          <span>Contact</span>
        </a>
      </nav>
    </div>
  )
}

