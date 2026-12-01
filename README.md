# 경산경희한의원 홈페이지

정적 웹페이지입니다. 별도 빌드 없이 폴더째 올리면 그대로 서비스됩니다.

## 구성

```
site/
├── index.html              # 전체 페이지 (모든 텍스트·구조)
└── assets/
    ├── css/style.css       # 디자인·반응형
    ├── js/main.js          # 모바일 메뉴, 현재 섹션 표시, 오늘 요일 표시, 주소 복사
    ├── doctor-lee.jpg      # 이재열 원장 진료실 사진
    ├── kids-herbal-guide.jpg   # 우리아이 한약 안내 이미지
    ├── ward-1~3.jpg        # 입원실 사진 (공식 안내 포스터에서 크롭)
    ├── clinic-entrance.jpg # 입구
    ├── clinic-sign.jpg     # 안내 사인 (입원실 301~307)
    └── clinic-lounge.jpg   # 대기 공간
```

## 배포

- **GitHub Pages**: 저장소에 `site/` 안의 내용을 올리고 Settings → Pages → Branch를 `main` / `/root`로 지정
- **일반 호스팅(카페24, 아임웹 등)**: `site/` 안의 파일을 웹 루트에 업로드
- 도메인 연결 후 `index.html`의 `<link rel="canonical">`을 추가하면 검색 노출에 도움이 됩니다.

## 자주 고칠 곳 (index.html)

| 내용 | 위치 |
| --- | --- |
| 진료시간 표 | `<table class="hours-table">` |
| 히어로 진료시간 요약 | `<dl class="hours-mini">` |
| 소아 한약 가격표 | `<table class="price-table">` |
| 원내 처방·한방차 | `<section id="prescription">` |
| 원장님 성함 | `<section id="doctors">` |
| 주소·전화 | `<footer>`, `tel:0538131075` |
| 검색·SNS 설명 | `<meta name="description">`, JSON-LD 스크립트 |

## 참고

- 폰트는 Google Fonts(Noto Sans KR / Noto Serif KR)에서 불러옵니다. 오프라인 환경에서는 시스템 폰트로 대체됩니다.
- 이미지는 모두 실제 원내 사진이며, 얼굴이 나온 사진은 이재열 원장님 1장입니다.
- 처방·가격·진료시간은 바뀔 수 있으니 변경 시 위 표와 푸터를 함께 수정해 주세요.
