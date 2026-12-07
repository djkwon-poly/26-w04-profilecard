# CSS 코드 읽어보기

`style.css`는 HTML 요소의 색, 배치, 크기, 반응형 동작을 정합니다.

## 색상과 테마

- `:root`의 `--primary-color`, `--card-bg`, `--text-title` 같은 CSS 변수는 여러 곳에서 함께 쓰는 색상 값입니다. 색을 바꾸고 싶다면 변수부터 살펴보세요.
- `:root[data-theme="dark"]`는 문서에 `data-theme="dark"`가 있을 때 적용되는 어두운 색상 세트입니다. JavaScript가 이 속성을 바꾸면 배경과 카드, 글자색이 함께 바뀝니다.
- `body`의 `linear-gradient(...)`가 페이지 배경의 그라데이션을 만들고, `.profile-card`의 반투명 배경과 그림자가 카드에 깊이감을 줍니다.

## 배치와 버튼

- `.container`는 카드의 최대 너비를 제한합니다. `body`와 `.profile-card`는 Flexbox를 사용해 카드와 내부 콘텐츠를 가운데 정렬합니다.
- `.profile-links`의 Grid는 링크 버튼을 일정한 간격으로 세로 배치합니다.
- `.social-btn`, `.profile-link`, `.action-btn`의 `:hover` 스타일은 마우스를 올렸을 때의 반응입니다. `:focus-visible`은 키보드로 이동할 때 현재 요소를 쉽게 찾도록 윤곽선을 표시합니다.
- `transition`은 테마 색이나 버튼 위치가 바뀔 때 변화가 갑작스럽지 않도록 합니다.

## 모바일과 움직임 설정

- `@media (max-width: 480px)` 안의 규칙은 화면이 좁을 때 카드 여백, 사진 크기, 글자 크기를 조절합니다.
- `@media (prefers-reduced-motion: reduce)`는 운영체제에서 움직임 줄이기를 설정한 사용자를 위해 전환 효과를 최소화합니다.
- `box-sizing: border-box`는 요소의 너비를 계산할 때 안쪽 여백과 테두리도 포함해 화면 밖으로 넘치기 어렵게 합니다.
