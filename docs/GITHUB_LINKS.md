# GitHub 링크 404 해결 방법

포트폴리오 **소스 코드** 버튼은 `content/projects.json`의 `links.repo` URL로 연결됩니다.

## 현재 코드 구조 (`D:\git\saessakzz`)

```
saessakzz/                    ← Git repo 루트
├── navi_graduation_project/  ← PathBuddy (최신 Flutter 앱)
├── zoneguard/                ← ZoneGuard
└── ...
```

## 링크 매핑

| 프로젝트 | GitHub URL (push 후) |
|---------|---------------------|
| PathBuddy | `https://github.com/Hyun250707/pathbuddy/tree/main/navi_graduation_project` |
| ZoneGuard | `https://github.com/Hyun250707/pathbuddy/tree/main/zoneguard` |
| ShareMate AI | `https://github.com/Hyun250707/sharemate-ai` ✅ 이미 공개 |

404 원인: **`pathbuddy` repo가 GitHub에 없거나 Private**입니다.  
(`Hyun250707` 공개 repo는 현재 sharemate-ai만 존재)

---

## 해결: GitHub에 push하기

### 1. GitHub에서 repo 생성

1. [github.com/new](https://github.com/new)
2. 이름: **`pathbuddy`**
3. **Public** 선택
4. README / .gitignore 추가하지 않기

### 2. 로컬에서 push

```powershell
cd D:\git\saessakzz

# remote를 pathbuddy로 변경
git remote set-url origin https://github.com/Hyun250707/pathbuddy.git

# navi_graduation_project + zoneguard 스테이징 (build 폴더 제외)
git add navi_graduation_project zoneguard
git add -u
git status

git commit -m "PathBuddy graduation project and ZoneGuard"
git push -u origin Sienna:main
```

> 현재 브랜치가 `Sienna`이면 위처럼 `Sienna:main`으로 push하거나,  
> `git checkout -B main` 후 `git push -u origin main` 해도 됩니다.

### 3. push 후 확인

브라우저에서 아래 URL이 열리는지 확인:

- https://github.com/Hyun250707/pathbuddy/tree/main/navi_graduation_project
- https://github.com/Hyun250707/pathbuddy/tree/main/zoneguard

### 4. 브랜치가 main이 아닌 경우

`projects.json`의 URL에서 `main`을 실제 브랜치명으로 바꾸세요.

예: `tree/Sienna/navi_graduation_project`

---

## Private repo 유지 시

해당 프로젝트의 `"repo"` 링크를 제거하면 소스 코드 버튼이 숨겨집니다.

```json
"links": {}
```
