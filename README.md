# CampusPlan 📚

대학생을 위한 통합 스터디플래너 웹 애플리케이션

## 🌟 주요 기능

### 1. 로그인 시스템
- 간단한 인증 시스템 (ID: admin, PW: 1234)
- 세션 관리 및 자동 로그인 상태 유지

### 2. My Page
- 전공 수업 정보 관리
- 교양 수업 정보 관리
- 로컬 스토리지를 통한 데이터 저장

### 3. Weekly Todo
- 요일별 할 일 관리
- 체크박스를 통한 완료 표시
- 개별 삭제 및 전체 삭제 기능
- 데이터 자동 저장

### 4. 시간표
- 월별 시간표 관리 (2026년)
- 동적 테이블 생성
- 시간대별 일정 입력
- 클릭으로 셀 색칠 기능

### 5. 과목별 학습 관리
- 6개 과목별 개별 Todo 관리
- 과목별 학습 진도 추적
- 과목별 데이터 분리 저장

## 🏗️ 프로젝트 구조

```
2025_2js_teamproject/
├── index.html              # 메인 통합 파일
├── assets/
│   ├── css/
│   │   └── main.css        # 통합 스타일시트
│   └── js/
│       └── main.js         # 통합 JavaScript
├── backup/
│   └── original_files/     # 기존 파일들 백업
└── README.md               # 프로젝트 설명서
```

## 🚀 사용 방법

1. **시작하기**
   - `index.html` 파일을 웹 브라우저에서 열기
   - ID: `admin`, PW: `1234`로 로그인

2. **네비게이션**
   - 상단 네비게이션 바를 통해 각 기능 이동
   - ESC 키로 홈으로 빠른 이동
   - Ctrl+L로 빠른 로그아웃

3. **데이터 관리**
   - 모든 데이터는 브라우저의 로컬 스토리지에 자동 저장
   - 브라우저를 닫아도 데이터 유지

## 🎨 디자인 특징

- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **모던 UI**: 카드 기반 레이아웃과 부드러운 애니메이션
- **일관된 색상 체계**: CSS 변수를 통한 통일된 디자인
- **직관적 UX**: 사용자 친화적인 인터페이스

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **스타일링**: CSS Grid, Flexbox, CSS Variables
- **데이터 저장**: LocalStorage API
- **폰트**: Google Fonts (Montserrat, Noto Sans KR)

## 📱 반응형 지원

- 데스크톱 (1200px+)
- 태블릿 (768px - 1199px)
- 모바일 (767px 이하)

## 🔧 개발자 정보

- **프로젝트명**: CampusPlan
- **버전**: 1.0.0
- **개발 기간**: 2025년
- **라이선스**: MIT

## 📝 업데이트 내역

### v1.0.0 (2025-12-01)
- 모든 기능 통합 완료
- 반응형 디자인 적용
- 통합 스타일시트 및 JavaScript 구현
- 사용자 경험 개선

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch
3. Commit your Changes
4. Push to the Branch
5. Open a Pull Request

## 📞 문의사항

프로젝트에 대한 문의사항이나 버그 리포트는 이슈를 통해 알려주세요.

---

**CampusPlan**으로 더 체계적인 대학생활을 시작하세요! 🎓
