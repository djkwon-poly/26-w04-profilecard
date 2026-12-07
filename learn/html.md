# HTML 코드 읽어보기

`index.html`은 화면에 표시할 프로필 정보와 각 요소의 구조를 담당합니다. CSS 파일은 모양을, JavaScript 파일은 버튼 동작을 담당합니다.

## 문서 기본 구조

- `<html lang="ko">`는 문서의 주 언어가 한국어임을 알려줍니다.
- `<meta name="viewport">`는 모바일 화면의 너비에 맞춰 페이지가 표시되도록 합니다.
- `<link rel="stylesheet" href="style.css">`로 스타일 파일을 연결하고, 문서 아래의 `<script src="script.js">`로 JavaScript 파일을 연결합니다.
- `<main>`은 페이지의 주요 콘텐츠를 감싸고, `.profile-card`는 프로필 카드 전체를 묶습니다.

## 프로필과 SNS

- `.avatar-container`에는 원형 프로필 사진과 온라인 표시가 들어 있습니다. 이미지의 `alt` 문구는 사진을 볼 수 없는 상황에서 내용을 전달합니다.
- `<h1>`은 프로필 이름, `<p>`는 한 줄 소개입니다.
- `.social-links` 안의 세 `<a>` 요소는 GitHub, LinkedIn, Instagram으로 이동합니다. 각 링크는 새 탭에서 열리고, `rel="noopener noreferrer"`로 새 탭이 원래 페이지를 제어하지 못하게 합니다.
- SNS 아이콘은 외부 이미지 대신 HTML 안의 SVG로 그려져 있어 크기와 색을 CSS로 조절할 수 있습니다.

## 링크와 버튼

- `<section aria-labelledby="linkSectionTitle">`은 추가 링크 목록을 의미 있는 영역으로 묶습니다. `aria-labelledby`는 이 영역의 제목이 무엇인지 보조 기술에 알려줍니다.
- `.profile-links` 안의 반복되는 `<a class="profile-link">`가 GitHub 프로필, 프로젝트, 저장소로 이동하는 버튼 모양 링크입니다.
- 다크모드 버튼의 `id="themeToggle"`과 공유 버튼의 `id="shareBtn"`은 JavaScript가 찾아서 클릭 동작을 연결하는 이름표입니다.
- `aria-pressed`는 다크모드 버튼의 현재 상태를, `role="status"`와 `aria-live="polite"`는 공유 결과를 스크린 리더에 전달합니다.

## 직접 바꿔볼 곳

내 사진을 사용하려면 `.avatar` 이미지의 `src` 값을 바꾸고, 이름과 소개는 `<h1>` 및 소개 문구를 수정합니다. SNS와 추가 링크도 각 `<a>`의 `href`를 본인 주소로 바꿔주세요. 공개해도 되는 정보만 입력하고 이메일이나 전화번호는 넣지 않습니다.
