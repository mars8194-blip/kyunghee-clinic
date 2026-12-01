#!/bin/sh
# 경산경희한의원 홈페이지 GitHub Pages 배포 스크립트
# 저장소 mars8194-blip/kyunghee-clinic 이 생성된 뒤에 실행한다.
set -e
REPO=mars8194-blip/kyunghee-clinic

echo "== 1. 저장소 확인 =="
gh repo view "$REPO" --json name,url,visibility,defaultBranchRef

echo "== 2. 푸시 =="
cd /workspace/deploy-repo
GIT_TERMINAL_PROMPT=0 git push -u origin main

echo "== 3. GitHub Pages 활성화 (main / 루트) =="
gh api -X POST "repos/$REPO/pages" -f "source[branch]=main" -f "source[path]=/" 2>&1 || \
  gh api -X PUT "repos/$REPO/pages" -f "source[branch]=main" -f "source[path]=/" 2>&1

echo "== 4. 상태 확인 =="
gh api "repos/$REPO/pages" 2>&1

echo "== 5. 빌드 대기 후 HTTP 확인 =="
for i in 1 2 3 4 5 6 7 8 9 10; do
  code=$(curl -s -o /dev/null -w '%{http_code}' https://mars8194-blip.github.io/kyunghee-clinic/)
  echo "attempt $i: HTTP $code"
  [ "$code" = "200" ] && break
  sleep 20
done
echo "== 5b. 이미지 확인 =="
for f in assets/css/style.css assets/js/main.js assets/doctor-lee.jpg assets/kids-herbal-guide.jpg assets/clinic-entrance.jpg assets/clinic-sign.jpg assets/clinic-lounge.jpg assets/ward-1.jpg; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://mars8194-blip.github.io/kyunghee-clinic/$f")
  echo "$f -> $code"
done
