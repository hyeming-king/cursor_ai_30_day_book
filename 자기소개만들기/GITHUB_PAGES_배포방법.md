# GitHub Pages로 자기소개 페이지 배포하기

`hyeming-king/cursor_ai_30_day_book` 저장소로 배포할 때 따라할 단계입니다.

---

## 1. GitHub에서 한 번만 설정

1. 저장소 **Settings** → 왼쪽 메뉴 **Pages**
2. **Build and deployment**에서:
   - **Source**: **GitHub Actions** 로 선택된 상태 유지
3. **Static HTML** 옆 **Configure** 버튼을 누르면, GitHub가 자동으로 배포용 워크플로 파일을 제안합니다.  
   → 아래 2번에서 이미 워크플로를 넣었다면 **Configure는 누르지 않아도 됩니다.**

---

## 2. 저장소에 올릴 파일 구조

`cursor_ai_30_day_book` 저장소 **루트**에 아래 구조로 들어가면 됩니다.

```
cursor_ai_30_day_book/
├── .github/
│   └── workflows/
│       └── static.yml    ← 이 폴더에 있는 파일 그대로 사용
├── index.html
├── styles.css
└── script.js
```

- **자기소개만들기** 폴더에서 `index.html`, `styles.css`, `script.js`를 복사해서 저장소 **루트**에 넣기
- **자기소개만들기** 안의 `.github/workflows/static.yml`을 저장소의 `.github/workflows/static.yml` 위치에 넣기  
  (이미 있다면 덮어쓰기)

---

## 3. 터미널에서 올리는 방법 (예시)

`cursor_ai_30_day_book`을 클론한 폴더에서 작업한다고 가정합니다.

```bash
# 1) cursor_ai_30_day_book 폴더로 이동
cd cursor_ai_30_day_book

# 2) 자기소개 파일들을 루트로 복사 (경로는 실제 위치에 맞게 수정)
cp /Users/himhimm/Desktop/git-folder/cursorstudy/자기소개만들기/index.html .
cp /Users/himhimm/Desktop/git-folder/cursorstudy/자기소개만들기/styles.css .
cp /Users/himhimm/Desktop/git-folder/cursorstudy/자기소개만들기/script.js .

# 3) 워크플로 폴더 생성 후 복사
mkdir -p .github/workflows
cp /Users/himhimm/Desktop/git-folder/cursorstudy/자기소개만들기/.github/workflows/static.yml .github/workflows/

# 4) 커밋 후 푸시
git add index.html styles.css script.js .github/workflows/static.yml
git commit -m "Add self-intro page and GitHub Pages workflow"
git push origin main
```

기본 브랜치가 `master`면 `main` 대신 `master`로 푸시하면 됩니다.

---

## 4. 배포 확인

- 푸시 후 **Actions** 탭에서 `Deploy to GitHub Pages` 워크플로가 실행되고, 완료되면 배포가 끝납니다.
- 주소: **https://hyeming-king.github.io/cursor_ai_30_day_book/**  
  (저장소 이름이 다르면 `cursor_ai_30_day_book` 부분만 해당 저장소 이름으로 바꾸면 됩니다.)

---

## 요약

| 단계 | 할 일 |
|------|--------|
| 1 | Pages 설정에서 Source = **GitHub Actions** 유지 (이미 되어 있음) |
| 2 | 저장소 루트에 `index.html`, `styles.css`, `script.js` + `.github/workflows/static.yml` 넣기 |
| 3 | `git add` → `git commit` → `git push` |
| 4 | Actions 성공 후 **https://hyeming-king.github.io/cursor_ai_30_day_book/** 에서 확인 |

이후에는 `main`(또는 `master`)에 푸시할 때마다 자동으로 다시 배포됩니다.
