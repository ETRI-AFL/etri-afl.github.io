# ETRI 자율비행연구실

피지컬AI연구소 / AI로봇·모빌리티연구본부 / 자율비행연구실

Autonomous UAV Research Section, AI Robot & Mobility Research Division, Physical AI Research Laboratory

[홈페이지](https://etri-afl.github.io/) · [ETRI KSP 연구실 검색](https://ksp.etri.re.kr/ksp/search?dataCd=&keywords=자율비행연구실)

연구 성과와 연구진은 index.html에 직접 기록합니다. 2026년 12월 15일 기준 연구실명 검색 결과 전체와 ETRI 기술이전 사이트의 기술 3건을 수록했습니다. 검색 결과에 포함된 과거 참여자와 공동 연구자의 실적도 표시합니다. 개인별 입실일은 공개되지 않았습니다.

과제 외의 항목을 추가할 때 해당 분류의 record 버튼을 복사해 data-source에 자료 종류와 식별자(예: article-72584)를 입력하고 상단 분류별 건수를 갱신합니다. 논문의 data-authors는 현재 연구진의 KSP UUID를 공백으로 구분한 목록입니다. 과제는 링크와 과제번호 없이 article.record로 표시하며 data-start와 data-end에는 YYYY-MM-DD 형식의 날짜를 기록합니다. directory.js는 한국 시간 기준 진행 상태, 연구자 및 연도 필터, 언어 전환을 처리합니다.

## 연구 분야 수정

index.html에서 연구자 이름 아래의 `<ul class="interests">`에 대표 요소기술 한 가지와 세부 기술 두 가지를 순서대로 입력합니다. 첫 항목은 연구 분야의 한·영 제목과 맞춥니다. 각 항목은 `<li data-en="Visual navigation">시각 항법</li>`처럼 영문과 국문을 함께 수정합니다.

## 홈페이지 구조

연구 분야, 구성원, 연구 성과, 언론보도 순으로 배치합니다. 첫 화면은 최적 비행 궤적 시연이며 연구 분야 대표 이미지는 `lab-overview.webp`입니다. 연구 분야 설명은 `index.html`에, 같은 순서의 개념도는 `research.js`에 있습니다.

연구 성과는 분류별 링크의 해시와 같은 ID를 가진 섹션을 표시합니다. 연구자 이름을 클릭하면 해당 연구자의 논문으로 이동합니다. 언론보도는 주제별 `details.press-group`에 정리하고 최신 주제에만 `open` 속성을 둡니다.

요소기술의 data-record는 해당 성과의 data-source와 일치해야 합니다. 과제를 제외한 성과와 관련 연구는 외부 링크 없이 홈페이지 안에서 상세 정보를 표시합니다.

논문은 게재처 기준으로 국제 저널, 국제 학회, 국내 저널, 국내 학회에 분류합니다. 해당 paper-group 안에 최신순으로 추가하고 제목 옆 기본 건수도 갱신합니다. 워크숍 논문은 학회로 분류하고 행사명에 워크숍임을 표시합니다.

## 로고

헤더는 밝은 테마에서 `etri-afl.svg`, 어두운 테마에서 `etri-afl-dark.svg`를 사용합니다. 브라우저 탭에는 `flight.svg`, 모바일 홈 화면에는 `apple-touch-icon.png`를 사용합니다.

ETRI 워드마크는 [ETRI 공식 CI](https://www.etri.re.kr/engcon/sub3/sub3_02.etri)의 AI 원본에서 변환한 벡터와 지정 RGB 색상(#0066A5, #F15A22)을 사용합니다. 오른쪽 AFL은 연구실 자체 디자인입니다.

## 논문 대표 그림

논문의 `button.record` 안에 있는 `img.paper-figure`를 참고하세요. `figures/thumb/논문번호.webp`에 목록용 축소본을, `figures/논문번호.webp`에 상세창용 그림을 같은 이름으로 저장합니다. `alt`와 `data-alt-en`에는 그림 번호와 국문·영문 설명을, `data-credit`에는 원문 식별자와 이용 조건을 기재합니다. 그림이 없는 논문은 이미지 태그 없이 표시합니다.

그림은 각 논문에 실린 도판을 사용합니다. 73825, 73826, 72584는 연구실 보유 원고에서, 61674는 [ISGNSS 2019 발표 논문](https://ipnt.or.kr/bbs/board.php?bo_table=2019proc&wr_id=11)에서, 나머지는 ETRI KSP에 등록된 논문 원문에서 가져왔습니다. 각 그림의 저자와 발행 정보는 해당 논문의 상세창에 표시됩니다.

## 고대비 모드

상단 테마 메뉴에서 고대비를 선택하면 해당 브라우저에 설정을 저장합니다. 자동 모드에서는 브라우저가 `prefers-contrast: more`를 전달하면 고대비를 우선 적용하고, 그 외에는 시스템의 밝은 테마와 어두운 테마를 따릅니다. 사용자 지정 강제 색상은 브라우저 설정을 따릅니다.

## 보유 기술 시연

`index.html`의 각 `data-clip` 값은 `demos/` 안의 같은 이름을 가진 MP4 영상과 WebP 미리보기에 대응합니다. 재생 버튼을 누르면 `directory.js`에서 영상 파일을 불러와 미리보기 위치에서 재생합니다. 다른 영상을 재생하면 이전 영상은 일시 정지됩니다. 영상은 무음이며 한국어와 영어로 설명을 제공합니다.

| 영상 | 자료 |
| --- | --- |
| trajectory | 로보월드 발표자료 23쪽 |
| search | 별도 촬영 편집본의 8~53초 구간, 8쪽과 24쪽 기술 설명 |
| night | 6쪽 |
| coaxial | 5쪽 기체 시점 3~23초 구간은 4배속, 지도 1~21초 구간은 1배속 |
| control | 4쪽 관제 화면 10~50초 구간은 8배속 |
| terrain | 21쪽 4~42초 구간은 8배속 |
| planning | 22쪽 영상, 20쪽과 22쪽 기술 설명 |
| navigation | 7쪽 |
