const researchers = {
  "68a920e7-8009-4384-9f2b-fbc6fa7e91ff": {
    "ko": "이인재",
    "en": "Injae Lee"
  },
  "84397c82-c88e-480a-9ba6-f5c53297ab02": {
    "ko": "차지훈",
    "en": "Jihun Cha"
  },
  "a81fea43-b3bc-4ddf-b38b-803668df8ecd": {
    "ko": "김유경",
    "en": "Yookyung Kim"
  },
  "c8b2c225-5b04-44a3-9666-11e4fd31bf99": {
    "ko": "최상혁",
    "en": "Sanghyouk Choi"
  },
  "6780c129-2c5b-43fc-972a-76760825558a": {
    "ko": "이기영",
    "en": "Giyoung Lee"
  },
  "b7b2d195-414f-4a19-a2f2-7366427a0683": {
    "ko": "김수성",
    "en": "Suseong Kim"
  },
  "a48bfe14-5364-4fd8-b827-3fb365723146": {
    "ko": "김덕윤",
    "en": "Deokyun Kim"
  },
  "c092e16d-28f6-45a7-a52c-a7df5ecd6123": {
    "ko": "권용선",
    "en": "Youngsun Kwon"
  },
  "26605c02-8ba2-4ecf-a28c-d88c7aaab1e9": {
    "ko": "전영훈",
    "en": "Younghun John"
  },
  "83b0d9b9-db79-4451-b2ca-82b69e97a728": {
    "ko": "장은영",
    "en": "Eunyoung Chang"
  },
  "9876082d-2bda-437e-9a99-9675cc875598": {
    "ko": "손지환",
    "en": "Ji-Hwan Son"
  },
  "17888469-bff8-4867-a4b2-df47037a3018": {
    "ko": "복윤수",
    "en": "Yunsu Bok"
  },
  "4a479a77-c81d-416c-a775-9d41145b9531": {
    "ko": "홍유경",
    "en": "Youkyung Hong"
  },
  "b50704d9-f454-4791-94f0-de3edeb8d2db": {
    "ko": "기명석",
    "en": "Myungseok Ki"
  }
}
const publications = [
  {"id": "73825", "title": "Class-wise LoRA Anchoring for Continual Post-Training of Open-Vocabulary Detectors", "date": "2026/12", "venue": "Conference on Neural Information Processing Systems (NeurIPS) 2026 Workshop : Continual Learning in the Era of Foundation Models and Embodied Agents", "authors": "Deokyun Kim, Giyoung Lee, Yookyung Kim, Jihun Cha", "members": ["a48bfe14-5364-4fd8-b827-3fb365723146", "6780c129-2c5b-43fc-972a-76760825558a", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "73826", "title": "Query-Composition Sensitivity of Open-Vocabulary Detectors in Under-Canopy Search and Rescue", "date": "2026/12", "venue": "Conference on Neural Information Processing Systems (NeurIPS) 2026 Workshop : Grounded and Faithful Vision-Language Models for Real-World Deployment", "authors": "Deokyun Kim, Giyoung Lee, Yookyung Kim, Myungseok Ki, Jihun Cha", "members": ["a48bfe14-5364-4fd8-b827-3fb365723146", "6780c129-2c5b-43fc-972a-76760825558a", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "b50704d9-f454-4791-94f0-de3edeb8d2db", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "72950", "title": "합성 적외선 영상을 활용한 딥러닝 기반 군장비 탐지", "date": "2026/06", "venue": "한국군사과학기술학회지", "authors": "이기영, 김덕윤, 김유경, 차지훈", "members": ["6780c129-2c5b-43fc-972a-76760825558a", "a48bfe14-5364-4fd8-b827-3fb365723146", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.9766/KIMST.2026.29.3.203"},
  {"id": "72584", "title": "ForestPersons: A Large-Scale Dataset for Under-Canopy Missing Person Detection", "date": "2026/04", "venue": "International Conference on Learning Representations (ICLR) 2026", "authors": "Deokyun Kim, Jeongjun Lee, Jungwon Choi, Jonggeon Park, Giyoung Lee, Yookyung Kim, Myungseok Ki, Juho Lee, Jihun Cha", "members": ["a48bfe14-5364-4fd8-b827-3fb365723146", "b50704d9-f454-4791-94f0-de3edeb8d2db", "6780c129-2c5b-43fc-972a-76760825558a", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/17526cd1b3c60421491c0ff5301884ab-Abstract-Conference.html"},
  {"id": "71255", "title": "수목 지역에서의 딥러닝 기반 군인 탐지", "date": "2025/10", "venue": "한국군사과학기술학회지", "authors": "김덕윤, 김유경, 이기영, 차지훈", "members": ["a48bfe14-5364-4fd8-b827-3fb365723146", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "6780c129-2c5b-43fc-972a-76760825558a", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.9766/KIMST.2025.28.5.496"},
  {"id": "71956", "title": "Mission area partitioning using constrained K-means clustering", "date": "2025/08", "venue": "International Conference for Women in Science and Technology (BIEN) 2025", "authors": "Youkyung Hong, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "71745", "title": "Real-Time 3D Map Visualization and Update System using GPU-Based Point Cloud Rendering", "date": "2025/08", "venue": "International Conference for Women in Science and Technology (BIEN) 2025", "authors": "Injae Lee, Yunsu Bok, Eunyoung Chang, Jihun Cha", "members": ["68a920e7-8009-4384-9f2b-fbc6fa7e91ff", "17888469-bff8-4867-a4b2-df47037a3018", "83b0d9b9-db79-4451-b2ca-82b69e97a728", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "69824", "title": "복수 드론 자율 임무 수행을 위한 지상관제 시스템 개발", "date": "2024/11", "venue": "대한전자공학회 학술 대회 (추계) 2024", "authors": "이인재, 홍유경, 복윤수, 차지훈", "members": ["68a920e7-8009-4384-9f2b-fbc6fa7e91ff", "4a479a77-c81d-416c-a775-9d41145b9531", "17888469-bff8-4867-a4b2-df47037a3018", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "69863", "title": "Dynamic Object Detection Using 3D LiDAR: A Brief Survey", "date": "2024/10", "venue": "International Conference on Information and Communication Technology Convergence (ICTC) 2024", "authors": "Younghun John, Jihun Cha", "members": ["26605c02-8ba2-4ecf-a28c-d88c7aaab1e9", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1109/ICTC62082.2024.10827242"},
  {"id": "69666", "title": "Autonomous Structural Inspection with an Octocopter UAV: Integration of 3D LiDAR and Gimbal-Mounted Camera", "date": "2024/10", "venue": "International Conference on Systems, Man, and Cybernetics (SMC) 2024", "authors": "Ji-Hwan Son, Deokyun Kim, Jihun Cha", "members": ["9876082d-2bda-437e-9a99-9675cc875598", "a48bfe14-5364-4fd8-b827-3fb365723146", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1109/SMC54092.2024.10831954"},
  {"id": "69774", "title": "Online Terrain Mapping for Exploring Dense Forests on Unmanned Aerial Vehicles", "date": "2024/10", "venue": "International Conference on Information and Communication Technology Convergence (ICTC) 2024", "authors": "Youngsun Kwon, Suseong Kim, Youkyung Hong, Sanghyouk Choi, Jihun Cha", "members": ["c092e16d-28f6-45a7-a52c-a7df5ecd6123", "b7b2d195-414f-4a19-a2f2-7366427a0683", "4a479a77-c81d-416c-a775-9d41145b9531", "c8b2c225-5b04-44a3-9666-11e4fd31bf99", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1109/ICTC62082.2024.10826921"},
  {"id": "69775", "title": "무인비행체 경로계획 기술 동향", "date": "2024/08", "venue": "전자통신동향분석", "authors": "권용선, 차지훈", "members": ["c092e16d-28f6-45a7-a52c-a7df5ecd6123", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.22648/ETRI.2024.J.390402"},
  {"id": "69907", "title": "Safe and Efficient Exploration Path Planning for Unmanned Aerial Vehicle in Forest Environments", "date": "2024/07", "venue": "AEROSPACE", "authors": "Youkyung Hong, Suseong Kim, Youngsun Kwon, Sanghyouk Choi, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "c092e16d-28f6-45a7-a52c-a7df5ecd6123", "c8b2c225-5b04-44a3-9666-11e4fd31bf99", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.3390/aerospace11070598"},
  {"id": "67891", "title": "이동통신 환경에서의 드론과 관제시스템간 비행데이터 연동에 관한 연구", "date": "2023/11", "venue": "한국항공우주학회 학술 대회 (추계) 2023", "authors": "이정환, 차지훈", "members": ["84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "67892", "title": "실종자 수색 드론 탐지기 개발을 위한 후보 탐지기 실험 분석", "date": "2023/11", "venue": "한국항공우주학회 학술 대회 (추계) 2023", "authors": "김유경, 차지훈", "members": ["a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "68051", "title": "대용량 포인트 클라우드 기반 3D 전역 공간 렌더러 구현", "date": "2023/11", "venue": "대한전자공학회 학술 대회 (추계) 2023", "authors": "이인재, 복윤수, 장은영, 차지훈", "members": ["68a920e7-8009-4384-9f2b-fbc6fa7e91ff", "17888469-bff8-4867-a4b2-df47037a3018", "83b0d9b9-db79-4451-b2ca-82b69e97a728", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "67492", "title": "Optimization of Video Streaming Using SRT Protocol in Mobile Communication Network", "date": "2023/10", "venue": "International Conference on Information and Communication Technology Convergence (ICTC) 2023", "authors": "Jeong-Hwan Lee, Jihun Cha", "members": ["84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1109/ICTC58733.2023.10392477"},
  {"id": "66479", "title": "Extensions of Receding Horizon Task Assignment for Area Coverage in Dynamic Environments", "date": "2023/06", "venue": "IEEE Transactions on Aerospace and Electronic Systems", "authors": "Youkyung Hong, Sunggoo Jung, Suseong Kim, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1109/TAES.2022.3222139"},
  {"id": "67253", "title": "실종자 데이터셋에서의 탐지 성능 분석: 성별, 자세, 가시성에 따른 영향", "date": "2023/04", "venue": "한국항공우주학회 학술 대회 (춘계) 2023", "authors": "김유경, 기명석, 김덕윤, 차지훈", "members": ["a81fea43-b3bc-4ddf-b38b-803668df8ecd", "b50704d9-f454-4791-94f0-de3edeb8d2db", "a48bfe14-5364-4fd8-b827-3fb365723146", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "66195", "title": "동적 환경에서 영역 커버리지 임무를 위한 RHTA 알고리즘 성능분석", "date": "2022/11", "venue": "한국항공우주학회 학술 대회 (추계) 2022", "authors": "홍유경, 차지훈", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "66057", "title": "실종자 수색 드론을 위한 탐지 알고리즘 일반화 성능 분석", "date": "2022/11", "venue": "한국항공우주학회 학술 대회 (추계) 2022", "authors": "김유경, 김덕윤, 차지훈", "members": ["a81fea43-b3bc-4ddf-b38b-803668df8ecd", "a48bfe14-5364-4fd8-b827-3fb365723146", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "65787", "title": "EO/IR 영상 기반 객체 분류 인공지능 모델 개발에 관한 연구", "date": "2022/10", "venue": "한국인터넷정보학회 학술 발표 대회 (추계) 2022", "authors": "이정환, 김덕윤, 기명석, 차지훈", "members": ["a48bfe14-5364-4fd8-b827-3fb365723146", "b50704d9-f454-4791-94f0-de3edeb8d2db", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "66196", "title": "복수 무인항공기의 최적 영역 커버리지를 위한 임무 할당 및 경로 계획", "date": "2022/04", "venue": "한국항공우주학회 학술 대회 (춘계) 2022", "authors": "홍유경, 차지훈", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "64730", "title": "Quadrotor Path Planning using A* Search Algorithm and Minimum Snap Trajectory Generation", "date": "2021/12", "venue": "ETRI Journal", "authors": "Youkyung Hong, Suseong Kim, Yookyung Kim, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.4218/etrij.2020-0085"},
  {"id": "64962", "title": "의미론적 분할과 단안 영상 기반 깊이 추정을 동반한 무인이동체를 위한 장면 이해", "date": "2021/07", "venue": "한국항공우주학회 학술 대회 (춘계) 2021", "authors": "김유경, 오한, 차지훈", "members": ["a81fea43-b3bc-4ddf-b38b-803668df8ecd", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "64016", "title": "구조물 안전 진단을 위한 무인비행체 기반 자동 검진 시스템 개발", "date": "2021/06", "venue": "제어·로봇·시스템학회 학술 대회 (ICROS) 2021", "authors": "손지환, 김덕윤, 차지훈", "members": ["9876082d-2bda-437e-9a99-9675cc875598", "a48bfe14-5364-4fd8-b827-3fb365723146", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "64698", "title": "Autonomous Mission of Multi-UAV for Optimal Area Coverage", "date": "2021/04", "venue": "Sensors", "authors": "Youkyung Hong, Sunggoo Jung, Suseong Kim, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.3390/s21072482"},
  {"title": "드론 자율비행 기술 동향", "date": "2021/04", "venue": "전자통신동향분석", "authors": "김수성, 정성구, 차지훈", "members": ["84397c82-c88e-480a-9ba6-f5c53297ab02", "b7b2d195-414f-4a19-a2f2-7366427a0683"], "doi": "10.22648/ETRI.2021.J.360201"},
  {"id": "63105", "title": "Greedy 알고리즘을 이용한 복수 무인항공기의 최적 영역 커버리지", "date": "2020/11", "venue": "한국항공우주학회 학술 대회 (추계) 2020", "authors": "홍유경, 차지훈", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "63107", "title": "Multi-UAV Routing with Priority using Mixed Integer Linear Programming", "date": "2020/10", "venue": "International Conference on Control, Automation and Systems (ICCAS) 2020", "authors": "Youkyung Hong, Sunggoo Jung, Suseong Kim, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.23919/ICCAS50221.2020.9268329"},
  {"id": "63106", "title": "혼합정수 선형계획법을 이용한 무인항공기의 영역 커버리지", "date": "2020/07", "venue": "한국항공우주학회 학술 대회 (춘계) 2020", "authors": "홍유경, 차지훈", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "63138", "title": "Integrated Global and Local Path Planning for Quadrotor Using Particle Swarm Optimization", "date": "2020/07", "venue": "IFAC World Congress 2020", "authors": "Youkyung Hong, Suseong Kim, Jihun Cha", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.1016/j.ifacol.2020.12.2497"},
  {"id": "64963", "title": "무인이동체를 위한 포인트 클라우드 기반 동적 장애물 탐지", "date": "2019/11", "venue": "한국항공우주학회 학술 대회 (추계) 2019", "authors": "김유경, 김수성, 차지훈", "members": ["a81fea43-b3bc-4ddf-b38b-803668df8ecd", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"]},
  {"id": "61100", "title": "무인 비행체의 환경 인지 및 경로 계획 연구 동향", "date": "2019/06", "venue": "전자통신동향분석", "authors": "홍유경, 김유경, 김수성, 이희수, 차지훈", "members": ["4a479a77-c81d-416c-a775-9d41145b9531", "a81fea43-b3bc-4ddf-b38b-803668df8ecd", "b7b2d195-414f-4a19-a2f2-7366427a0683", "84397c82-c88e-480a-9ba6-f5c53297ab02"], "doi": "10.22648/ETRI.2019.J.340305"},
]
