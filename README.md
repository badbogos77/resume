# 개발자 웹 이력서

HTML + TailwindCSS(CLI 빌드) + Vanilla JS 기반 반응형 웹 이력서입니다.

## 실행
```bash
npm install
npm run build      # css/tailwind.css 생성 (minify)
npm run serve      # http://localhost:8080
```
개발 중에는 `npm run watch`로 CSS를 자동 빌드합니다.

## 연락처(오픈채팅) 설정
개인정보를 공개하지 않기 위해 연락은 **카카오톡 오픈채팅**으로 받습니다.
주소를 바꾸려면 `index.html`의 `#openChat` 링크(`href`)를 교체하세요.

## 콘텐츠 수정
- 이력 내용은 `index.html`에 직접 작성되어 있습니다. 업체명은 `○`로 마스킹했습니다.
- 이미지 재생성: `python scripts/make_assets.py` (Pillow 필요, `assets/images/mascot.png` 기준)

## 배포
- **GitHub Pages**: 저장소 Settings → Pages → 브랜치 `main` / root. `css/tailwind.css`는 빌드 산출물이므로 커밋하세요.
- **Netlify/Vercel**: 빌드 명령 `npm run build`, 퍼블리시 디렉터리 `.`
