---
title: '가장 빨리 지나갔던 2026년 회고 + AI 주저리주저리'
date: 2026-12-31
permalink: /posts/2026/12/31/
lang: ko
ref: 2026-retrospective
excerpt: '올해 초 입사하고 뭘 했는지도 모를 정도로 빠르게, 바쁘게, 반복적인 하루를 보내다 벌써 1년이 지나갔습니다.'
categories:
  - blog
tags:
  - 회고
---

## 목차

- [작년 목표 되돌아보기](#goals-2026)
- [업무](#work)
- [여가](#leisure)
- [AI 주저리주저리](#ai)
- [뚝딱뚝딱](#projects)
- [27년 목표](#goals-2027)

---

올해 초 입사하고 뭘 했는지도 모를 정도로 빠르게, 바쁘게, 반복적인 하루를 보내다 벌써 1년이 지나갔습니다. 이 정도로 시간이 빨리 지나간 적이 있었나 싶을 만큼 인생에서 가장 빨리 지나간 한 해였어요. 뭘 많이 했던 것 같기는 한데 마땅히 떠오르는 게 없기도 해 차근차근 되돌아보려 합니다.

## 작년 회고에서 잡았던 26년 목표 먼저 되돌아보기 {#goals-2026}

[2025년 회고: 7년다닌 대학을 드디어 졸업하며]({% post_url 2026-01-01-2025-retrospective %})

**일본어를 계속 공부해서 여행 때 번역기 도움 없이 읽고 말할 수 있게 되도록 하자.**

8월에 일본 여행 갔었는데 주문, 소개, 여행 와서 뭐 했는지 같은 간단한 소통은 이제 가능했습니다 ㅊㅊㅊ

이런저런 얘기 하다가 단어를 몰라서 사전 찾아본 적은 몇 번 있었고요. 문장을 통째로 번역하는 건 손에 꼽을 정도로 적게 사용했던 것 같습니다.

**업무에 적응해서 1인분 할 수 있도록 하자.**

일정 밀리는 거 없이 진행하긴 했는데 협업 + 내가 메인이 되어 맡은 게 정말 별로 없었어서.. 딱 자신 있게 말할 수 없어 아쉽습니다.

**종종 1년 뒤 5년 뒤의 내 모습을 상상해 보자.**

26년 초에는 세상이 이렇게 바뀔 거라고 생각도 못 했겠지

- 1년 뒤 미래는 회사일을 잘 해내면서 더 책임감 있는 일을 맡는 것을 생각했고
- 5년 뒤는 잘 모르겠네요. 같은 회사에서 계속 일하게 될까? 계속 개발자로 일할지도 의문

**아침마다 러닝 뛰자.**

러닝 대신 아침마다 운동을 했고요. 러닝은 언제 한 번 무리해서 뛰다가 발목이 아파져서 한동안 쉰 다음 주말에 가끔씩 설렁설렁 뛰고 있네요.

**연휴 때 국내 자전거 종주 아무거나 한 개 더 하자.**

세 코스를 했음죠 음하하

- 금강 자전거길
- 오천 자전거길
- 북한강 자전거길

북한강 자전거길이 길도 잘 닦여있고 볼 것도 많아서 추천

**호기심을 유지하고 탐구하는 정신을 유지하자.**

그랬던 것 같아요. 업무에 있어서는 그레이 영역의 문제점들(힙 사용량 꾸준히 증가하는 이유 규명, 미묘한 잠재적 버그 갖고 있는 코드 패치, 로그 알람 이유 분석, 알 수 없는 오류 발생한 거 여기저기 문의해서 원인 찾기) 자원해서 맡아서 진행했네요. 업무 외에는 따로 AI 구독해놓은 걸로 이것저것 많이 만들어봤습니다.

**백준 골1 정도는 쉽게 풀 수 있을 정도가 되자.**

와.. 입사하고 한 번도 안 함. 마지막으로 한 게 올해 2월 1일 ㅋㅋㅋㅋ

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/01.webp" alt="백준 2025~2026년 잔디" width="1400" height="580" loading="lazy">
</figure>

**일관적인 사람이 되자.**

이게 참 어려운 것 같아요. 자리에 맞는 적당한 최소한의 사회적 가면만 빼면 일관적으로 생각하고 행동하는 사람이 되고자 했습니다. 웬만하면 그랬던 것 같은데 몇 번은 그러지 못한 것 같고 아쉽네요. 이게 되려면 다른 사람들과 교류하면서 나와 내 가치관이 무엇인지를 정립하는 게 중요하다고 생각합니다. 그런데;; 원체 집에만 박혀서 혼자 노는 걸 좋아해서 다른 사람을 정기적으로 만날 기회가 없었네요.

## 업무 {#work}

바랐던 백엔드 개발자로 입사해 풀타임 근무했습니다. 내부 플랫폼 백엔드 팀에 있었고, 9월에 보험 백엔드로 팀을 옮기게 되었습니다. 좀 더 사용자랑 맞닿는 서비스를 개발하게 되었고, 외부 제휴사랑 맞닿아있다 보니 통제할 수 없는 에러들로 신경을 많이 썼던 것 같아요.

코드베이스는 생각했던 대로 방대하기는 했지만 MSA 구조로 서비스와 역할별로 쪼개져 있어서(A 서비스의 API 레포, B 서비스의 배치 레포 등) 말도 안 되게 거대하지는 않았습니다. 그렇다고 이해하기 쉬운 것도 아니라서 신규 기능을 집어넣을 때 길 잃은 것처럼 이걸 어디 넣어야 할지 쩔쩔맸었네요. AI에게, 팀원분들께 질문 공세를 하면서 코드뿐만 아니라 도메인, 사내 플랫폼 및 사용법 같은 정보들을 많이 얻었습니다. 이제 와 생각해 보면 팀원에게 물어본 질문들은 웬만큼 기억나는데 AI를 통해 얻은 정보들이 무엇이 있었는지 마땅히 기억나지 않네요. 체화가 된 거려나..?

프론트랑은 연이 없을 줄 알았는데 구축한 시스템을 제어하는 어드민을 기획자들에게 제공해야 하기 때문에, 백엔드 개발자도 프론트를 만들 수 있어야 했습니다. 지금이야 AI 가 정말 잘 만들어주지만 예전 낭만의 시대에는 어떻게 만들었나 싶더라고요. 그래서 그런지 어드민 사용성은 쉣이긴 합니다 ㅎㅎ 그도 그럴게 당연히 우선순위에 밀리고 어드민은 어떻게든 의도한 대로 작동만 하면 된다! 주의로 사용성은 뒷전에 두고 만들었을 거라.. 그런데 사용이 어려운 어드민 때문에 운영 이슈가 몇 번 발생한 것들을 볼 때마다 개선할 수 있지 않을까 아쉬운 생각이 들었는데요. 아직 잘 모른다는 생각에 가만히 있었는데 자원해서 해볼 걸 그랬네요.

기술적으로도 많이 배웠습니다. 처음 경험해 본 자바 코드나 Webflux라는 프레임워크나, 어렴풋이만 알고 있었던 쿠버네티스, Helm, Kafka, JVM 등등을 다룰 때가 있었고, 그때마다 학습하면서 뭐가 어떻게 돌아가는지 조금씩 지식을 넓혀가고 있습니다. 확실히 느꼈던 건 대학생 때 OS, 컴퓨터 구조, 네트워크, 컴퓨터 보안 같은 기초 과목을 다 들은 게 도움이 많이 되었다는 건데요. 일하면서 당연하게 논의하는 것들 중에 이런 과목에서 다루는 개념들이 내포된 것들이 많았습니다(라우터는 서로 다른 네트워크를 잇고 스위치는 내부망 같이 동일한 네트워크 안에서 전달한다, L7은 애플리케이션 단이라 더 세부적인 조율이 가능하다, 여러 스레드가 동시에 접근하면 캐시 업데이트 누락과 같은 이상한 일이 생길 수 있다, 사설 IP 대역 등). 회사 와서 내부 플랫폼이나 도메인, 코드베이스를 익힐 시간도 모자란데, 회사에서 배울 것들의 기초가 되는 지식을 어느 정도 알고 있는 채로 들어와서 낯선 것들을 꽤 익숙하게 흡수할 수 있었던 것 같습니다.

가장 어려웠던 것은 코드가 쓰인 배경, 즉 의사결정을 포함한 도메인 지식을 쌓는 것이었는데요. 아무 배경지식도 없는 상황에서 무엇을 만들어야 한다고 할 때 무엇을 어디에 어떻게 넣을지 파악하는 게 힘들었습니다. 배경을 익히려고 해도 이게 참.. 어디를 봐야 할지 모르겠고, 주석 없고, 커밋 메시지나 PR에는 관련 설명 없으면 난감했습니다. 그래도 위키 모두 뒤져주는 AI 덕분에 왜 이렇게 되었는지, 이 작업의 배경이 무엇이었는지 찾지 못했던 것을 알게 될 때도 있어 도움이 되었네요. 그래도 아직 방대한 코드베이스를 이해하지 못합니다. 5%도 모르는 것 같은데.. 짬짬이 로직 끝에서 끝까지 따라가면서 이해하는 시간을 가지려고 했는데 뭔 이유에선지 왜 그렇게 바쁜 척을 했는지 이런 시간을 자주 가지지 못한 게 아쉽네요. 경험이 쌓이는 좋은 상황은 웃기게도 운영에서 장애가 났을 때인데, 삐질삐질 부랴부랴 해결하면서 이게 왜 이렇게 짜였는지 확 이해가 되더라고요.

하.. 그리고 보안 패치.. 11월부터 한 주에 두 번씩까지도 취약점 패치 배포가 나갔는데 정말 고통스러웠습니다. MSA 가 장점이 있지만 배포하는 단위가 그만큼 많고 의존성이 통합으로 관리가 안 되면 정말 패치하고 배포하는 데 물리적인 곤욕을 겪습니다. MSA 가 정말 필요한가? 모놀리식으로 되지는 않나?를 연말에 팀과 많이 고민했었네요. MSA 가 차용되는 건 기술적인 이유뿐만 아니라 정책적인 이유도 있겠다고 문득 생각 드는 게, 인사 재배치 등으로 팀이 쪼개졌을 때 그레이 영역에 들어간 모듈들을 나누기 용이해서일지도 모르겠네요. 하나로 다 붙어있는 모놀리스를 가져가야 한다고 생각하면 으...

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/02.webp" alt="Modern Application Architecture 밈" width="1222" height="766" loading="lazy">
  <figcaption>ㄹㅇㅋㅋ</figcaption>
</figure>

결론적으로, AI 가 발전함에 따라 세부적인 코드 로직보다는 전체적인 흐름과, 각 모듈이 어떻게 엮여있는지를 큰 그림에서 파악하는 게 중요해질 듯 합니다.

## 여가 {#leisure}

이것저것 많이 했던 것 같은데 하나하나 풀어보면

### 밴드

집에서 혼자서만 기타 치니 같이 합주가 하고 싶어져 7월부터 사내 밴드 동아리에 들어가 합주하고 12월에 공연했습니다.

공연은 뭐 어떻게 했는지도 모르겠을 만큼 정신없었고 긴장했었네요. 솔로 할 때 긴장해서 속도도 혼자 빨라지고 아쉬웠음. 그래도 끝났을 때 짜릿한 기분이 좋아서 내년에도 공연 한 번 더 하고 싶네요. 쏜애플 광팬이라 쏜애플 노래만 덕지덕지 모아서 합주하고 공연해 보고 싶습니다.

<figure class="slide" tabindex="0" aria-label="밴드 공연과 합주 (좌우로 넘겨 보기)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/03.webp" alt="밴드 공연과 합주 1" width="789" height="1011" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/04.webp" alt="밴드 공연과 합주 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/05.webp" alt="밴드 공연과 합주 3" width="1400" height="1050" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/06.webp" alt="밴드 공연과 합주 4" width="1400" height="1108" loading="lazy">
</figure>

### 운동

원래도 꾸준히 해오고 있었고 원체 루틴하게 사는 걸 좋아해서 웬만하면 다 평일 출근하기 전에 운동했습니다. 여행 가거나 전날 술을 말도 안 되게 마셨거나 아플 때 말고는 조금씩이라도 한 듯하네요. 회사 헬스장 최고\~\~

<figure class="slide" tabindex="0" aria-label="2026년 1~6월 운동 기록 (좌우로 넘겨 보기)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/07.webp" alt="2026년 1~6월 운동 기록 1" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/08.webp" alt="2026년 1~6월 운동 기록 2" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/09.webp" alt="2026년 1~6월 운동 기록 3" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/10.webp" alt="2026년 1~6월 운동 기록 4" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/11.webp" alt="2026년 1~6월 운동 기록 5" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/12.webp" alt="2026년 1~6월 운동 기록 6" width="1073" height="1341" loading="lazy">
</figure>

<figure class="slide" tabindex="0" aria-label="2026년 7~12월 운동 기록 (좌우로 넘겨 보기)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/13.webp" alt="2026년 7~12월 운동 기록 1" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/14.webp" alt="2026년 7~12월 운동 기록 2" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/15.webp" alt="2026년 7~12월 운동 기록 3" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/16.webp" alt="2026년 7~12월 운동 기록 4" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/17.webp" alt="2026년 7~12월 운동 기록 5" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/18.webp" alt="2026년 7~12월 운동 기록 6" width="1073" height="1341" loading="lazy">
</figure>

그리고 트라이애슬론 참가해 보고 싶어서 11월부터 수영을 화목 주 2회 시작했습니다(11월부터 화목 운동이 빠진 이유). 젤 쉬운 난이도가 수영 750m, 사이클 20km, 러닝 5km이어서 수영 빼면 다 할만해 보입니다. 근데 지금 25m만 가도 헥헥 대는데 과연 750m를 안 뻗고 갈 수 있을지.. 일단 목표는 내년 여름\~!

### 책

올해 독서는 많이 하진 못했습니다. 기술 서적 몇 권, 게이고 소설이랑, 해변의 카프카, 최근에 안나 카레니나 1편 읽었네요. 안나 카레니나는 드라마 보는 것처럼 스토리가 흥미진진해서 조만간 나머지도 읽을 예정입니다. 히가시노 게이고가 올해 유명을 달리했는데, 제일 좋아하는 작가가 세상을 떠나니 참 안타까웠습니다.

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/19.webp" alt="2026년 월별 독서 통계" width="788" height="1150" loading="lazy">
</figure>

### 요리

배달에 돈 쓰고 싶지 않기도 하고 요리하는 법도 배우고 싶어서 주말마다 촘촘따리 요리도 해먹었네요. 주인장이 닭에 환장해서 웬만하면 다 닭다리살 + 간장, 고추장 돌려 막기 요리입니다. 재료값이 생각보다 많이 들어서 사 오고 만드는 시간까지 생각하면 과연 경제적인가는 의문이 드는데 그래도 재밌으니까 계속 하렵니다\~

<figure class="slide" tabindex="0" aria-label="직접 해먹은 요리 (좌우로 넘겨 보기)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/20.webp" alt="직접 해먹은 요리 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/21.webp" alt="직접 해먹은 요리 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/22.webp" alt="직접 해먹은 요리 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/23.webp" alt="직접 해먹은 요리 4" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/24.webp" alt="직접 해먹은 요리 5" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/25.webp" alt="직접 해먹은 요리 6" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/26.webp" alt="직접 해먹은 요리 7" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/27.webp" alt="직접 해먹은 요리 8" width="1050" height="1400" loading="lazy">
</figure>

<figure class="slide" tabindex="0" aria-label="직접 해먹은 요리 (좌우로 넘겨 보기)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/28.webp" alt="직접 해먹은 요리 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/29.webp" alt="직접 해먹은 요리 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/30.webp" alt="직접 해먹은 요리 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/31.webp" alt="직접 해먹은 요리 4" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/32.webp" alt="직접 해먹은 요리 5" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/33.webp" alt="직접 해먹은 요리 6" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/34.webp" alt="직접 해먹은 요리 7" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/35.webp" alt="직접 해먹은 요리 8" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/36.webp" alt="직접 해먹은 요리 9" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/37.webp" alt="직접 해먹은 요리 10" width="1050" height="1400" loading="lazy">
</figure>

### 여행

몇 주 전에 이때 여행을 가야겠다고 점지가 오는 편입니다. 그래서 같이 갈 사람을 구하고 일정 맞추기보다 혼자 훌쩍 떠나곤 하는데요, 올해도 8월 더울 때 오사카에 여행 갔습니다. 교토에서 자전거도 타고 돌아다녔는데, 건물이 낮아 하늘이 잘 보이고 쾌청해서 풍경 구경하기에 정말 좋았어요. 돌이켜보면 당시 교토가 38도 정도였는데 자전거 타고 한나절 동안 금각사랑 이곳저곳 돌아다니면서 열사병 안 걸린 게 용했네요.

<figure class="half">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/38.webp" alt="오사카와 교토 여행 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/39.webp" alt="오사카와 교토 여행 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/40.webp" alt="오사카와 교토 여행 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/41.webp" alt="오사카와 교토 여행 4" width="1050" height="1400" loading="lazy">
</figure>

입사 동기 친구들과도 겨울 스키장 여행을 가서 정말 오랜만에 스키도 타보고 재밌는 시간 보냈습니다. 여행 말고도 여러 단체 활동 같이 가자고 하고 계획해 주고 진행해 주고 난 즐기기만 하면 되니 참 고마웠습니다.

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/42.webp" alt="입사 동기들과 간 스키장" width="1400" height="1050" loading="lazy">
</figure>

### 학습

어김없이 말해보카 탈탈

일본어는 할 때도 있었고 안 할 때도 있었고.. 단어 외우고 문장 읽기 연습했네요.

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/43.webp" alt="말해보카 2026년 연말 결산" width="900" height="1604" loading="lazy">
  <figcaption>3일 ㄲㅂ</figcaption>
</figure>

## AI 주저리주저리 {#ai}

올해 업무 및 개인적으로 AI를 많이 쓰면서 최근에 느낀 것들을 두서없이 정리해 봅니다.

먼저 신입으로서 이해하고 수행해야 하는 비중이 커진 것 같아요. 예전에는 1년차에게 1만큼 하기를 기대했다면 이제는 5 이상을 하기를 바라는 것 같습니다. 당장 당근의 [2021년 백엔드 인턴 공고](https://linkareer.com/activity/66999) 랑 [2026년 백엔드 인턴 공고](https://linkareer.com/activity/365384) 만 봐도 다룰 수 있어야 하는 기술의 폭이나 서비스를 전달해서 직접 운영까지 해 본 경험을 명시적으로 요구하는 차이가 있습니다.

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/44.webp" alt="당근 2021년 백엔드 인턴 공고" width="938" height="556" loading="lazy">
  <figcaption>당근 2021년 공고</figcaption>
</figure>

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/45.webp" alt="당근 2026년 백엔드 인턴 공고 1" width="1329" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/46.webp" alt="당근 2026년 백엔드 인턴 공고 2" width="1392" height="658" loading="lazy">
  <figcaption>당근 2026년 공고<br>예전에는 토이 프로젝트 해 본 사람들 구했다면 이제는 사용자가 있는 서비스를 만들고 운영해본 사람을 찾음</figcaption>
</figure>

얼마 전 논란이 되었던 뤼튼의 개발자 인턴 채용 공고만 봐도 ㅋㅋ

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/47.webp" alt="뤼튼 개발자 인턴 채용 공고" width="1200" height="873" loading="lazy">
</figure>

이렇게 기대하는 역량이 높아지다 보니 더 많은 코드를 더 빨리 작성해서 배포해야 하고, 그러다 보니 코드 검증이 잘 되지 않는다고 느껴집니다. 이런 개발 사이클을 나 포함 팀원들도 함께 돌리니 코드 생산량이 너무 많아져 정상적인 리뷰가 어려워집니다. 정상적으로 리뷰하면 정해진 배포 날에 기능 배포가 나가지 못하게 될 거니까요. AI 가 생성한 코드를 상반기 때는 그래도 하나하나 보고 이해될 때까지 묻고 난 후 팀원들에게 리뷰를 요청했는데, 이제는 그냥 PR 올리고 나서 커밋 별로 diff 보는 상황이 더 많아진 것 같습니다. 작성된 대량의 코드를 봐야 한다는 피로도와 함께 AI를 점점 신뢰하게 된 것이 그냥 맡겨버리게 된 이유인 것 같아요. 점점 검증을 예전만큼 빡세게 하지 않게 되었습니다.

정말 아쉬운 점은 코드를 읽는 능력을 기를 **기회**와, **필요성**까지 사라지고 있다는 것입니다. 이건 AI의 역량이 높아질수록 더욱 줄어들 것 같아요. 예를 들면, 사족이 덕지덕지 있는 주석, 섣부른 추상화 및 함수를 추출하는 리팩토링 같은 내용을 담은 PR 이 올라왔을 때 이게 적절한 구조인지, 아니라면 어떻게 좀 더 개선할 수 있을지 의견을 제안하기 어렵습니다. 왜냐하면 의견을 내려면 적어도 그와 비슷한 작업을 하고 비효율적인 부분을 간접적으로나마 겪어 봐야 한다고 생각하는데, 입사할 때부터 AI로 코딩하고 리뷰도 AI로 받으니 그런 분별하는 능력을 얻기 어렵다는 거죠. AI로 코딩하고 AI로 리뷰 받고, 달린 리뷰를 다시 AI로 리뷰해달라 해서 코드를 고칩니다. 그 사이에서 \'나는 뭘 하는 걸까?\' 싶어요. 더 나아가 코드를 읽는 필요성도 사라질 것 같은 게, AI로 코딩할 때 더러운 주석이나, 성급한 추상화 같은 안티패턴을 막는 게 의미가 있을까요? 그냥 우리 눈에 보기 좋은 형태로 만들기 위함은 아닐까요? 아니라고 해도 잘 정리된 구조를 통해 AI가 사용할 토큰을 절약하는 정도가 되지 않을까 싶어요. 코드가 더럽더라도 같은 기능을 하게끔 AI로 코드베이스를 싹 갈아엎으면, 그 뒤로는 개입하지 않더라도 AI가 코드를 잘 관리해 줄 수 있게 되지 않을까요? 지금은 물론 그렇게 못하지만 모델이 더 좋아지면 언제 한 번 리팩토링으로 코드 싹 갈아엎으라고 하면 잘 해줄지 모릅니다.

농담 반 진담 반으로 \'20년만 일찍 태어났으면 개발자로서 재미있게 일했을 텐데\'라고 말하고 다닙니다. 들여쓰기를 스페이스바로 할지, tab 키로 할지 논의하는 것부터 vim 을 쓰냐 마냐, 프로그래밍 언어, 프레임워크, 라이브러리는 어떤 것을 써야 하나, 리팩토링은 어떻게 하는 게 좋냐 등을 논의하는 것을 좋아하는데 이제는 의미가 없어 보입니다. 그냥 터미널에서 해달라 하면 라이브러리든, 기능이든, 서비스든 다 만들어 주니까요.

그래도 아직 재미를 느끼는 부분이 있다면, 더 높은 레벨에서 시스템을 설계하는 것과 이것저것 만들어 보는 것입니다. 어떻게 보면 낮은 단계에서 코딩은 AI 가 다 해주니까 강제로 밀려난 느낌이긴 한데, 개발 기획자로서의 역할도 뭐 나쁘지 않은 것 같아요. 그런데 맡은 범위가 넓어짐에 따라 내가 하는 게 모래 위에 쌓아 올린 성 같은 느낌은 지울 수 없습니다. 원래 이런 역할은 적어도 연차가 쌓이고 난 후, 그러니까 코드를 엔간히 능숙하게 짜고 팀이 메인으로 쓰는 프레임워크, 라이브러리의 지식을 쌓고, 맡은 도메인에 친숙해진 뒤에 맡게 되는 것이 예전의 수순이었다고 생각해요. 그런데 지금은 프레임워크나 라이브러리 지식이 없는 1년차인 내가 레거시 레포 마이그레이션을 진행하고, 검증을 위한 자체 툴까지 만들고 있습니다. 당연히 문제가 생기겠죠? 생겼을 때 롤백 가능하게 설계하고 그런 일이 발생하지 않도록 바라면서 작업하고 있습니다.

<figure>
  <iframe src="https://www.youtube.com/embed/atejdWTUuuE" title="AI가 싹 바꿔버린 개발자의 업무들.. 5년차 개발자의 2026년 회고" style="width: 100%; aspect-ratio: 16 / 9; border: 0;" loading="lazy" allowfullscreen></iframe>
  <figcaption>공감하는 영상</figcaption>
</figure>

이렇게 세상이 발전하면서 느낀 점이 있다면, 주체적으로 생각하면서 사는 게 더 중요해질 것 같습니다. 올해 업무는 물론이고 꽤나 사적인 영역까지 모두 AI를 딥하게 사용했습니다. AI 덕분에 대부분의 경우에서 더 좋은 결정을 내릴 수 있게 되었다. 생산성도 늘어났다, 고 생각했습니다. 그런데 이게 과연 내가 생각하고 내린 결정인지 의문이 들었어요. 생각하기 싫어서 AI에게 위임해버린 것은 아닐까? 그럼 어디까지 위임할 수 있나? 내 스스로 내린 결정의 결과가 좋지 않았을 거라고 어떻게 확신할 수 있지? 작은 것들을 위임하다 보면 그 편리함에 빠져서 큰 결정까지 모두 위임해버리고 싶어집니다. 지식뿐만 아니라 내 생각까지 모두 외주 줘버리면 그때 개인은 어떤 가치가 있을까요.

하반기에는 특히 개발자를 계속 해야 하는지에 대한 생각도 몇 번 했습니다. 대학 시절 되고 싶었던 직업이었지만 AI 에 의해 반강제로 배움과 적용의 즐거움을 빼앗겨(?) 흥미가 줄어들었어요. 몸쓰는걸 좋아하고 내가 또 관심이 있는 직업이 뭘까 생각해봤어요. 자전거 종주 코스에서 운영하는 게스트하우스 사장이나 소방관이 떠올랐습니다. 하겠다는건 아니고, what if 정도로만..?

자기만의 취향, 흔들리지 않는 신념을 가진 사람이 되고자 합니다. 모든 것이 우월한 AI에게 대체되지 않기 위한 마지막 발악일지도 모릅니다. AI 가 모든 문제를 해결하게 되어 일은 그저 취미로만 하고 모두 풍족하게 사는 유토피아가 올 수도 있고, AI는 소수만의 전유물이 되어 대중은 시답잖은 모델만 쓰게 되거나, 아예 AI 자체에 접근할 수 없게 될지도 모릅니다. 이를 대비하기 위해서라도 모든 것을 AI에 의탁하지 않고 자신만의 심지를 지키고 의사결정하는 연습을 일부러라도 해야 한다고 생각합니다.

\'행동하지 않으면 아무것도 일어나지 않는다\'라는 태도가 더욱더 중요해진 요즘이 아닌가 싶습니다. 시도/실패의 비용이 전례 없이 싸졌고 무엇이든 생각하는 것들을 해볼 수 있게 되었습니다. 업무에서나, 관계에서나, 취미든 뭐든 일단 용기 내서 시도해 보고 깨지고 피드백해서 다시 도전하는 게 중요하다고 생각합니다. AI로 인해 모두 일자리를 잃게 되고 모든 건 의미가 없어질 것이라고 생각하면 하루하루 사는 게 아깝잖아요. 그래도 할 수 없었던 것이 가능해지는 긍정적인 방향을 생각하면서 하루하루 후회 없이 살렵니다.

그래서 내년에는 혼자 있는 시간을 줄이고 다양한 사람들을 만나보고자 합니다. 혼자 있으면 생각이 고립되고 경직되는 경향이 있습니다. 다른 사람들과 얘기 나누고 생각을 공유하면서 관점의 폭을 넓히면서도 내적으로 생각을 정립하고 싶습니다. 왜 요즘은 호불호가 있는, 불편함을 느끼고 취향이 있어서 이것저것 만들어보는 사람이 살아남을 수 있다고들도 하잖아요. 엉덩이 가볍게 여기저기 기웃거려 보려 합니다. 그래서 내년엔 언어 교환 모임에 나가보고, 탁구 동호회를 해볼까 해요. 책도 꾸준히 읽으면서 다른 사람 생각 열심히 훔치고요. 혹시 모를 다음 직업을 찾게 될수도.

## 뚝딱뚝딱 {#projects}

이것저것 뭔가 생각이 날 때마다 재미로 슥슥 만들어 보고 있습니다. 구경해 보세요. 여러분에게 유용한 게 있을지도?

- [어른이 가이드](https://adulting.gwanho.com): 20대를 위한 실생활 가이드 허브 — 자취, 돈 관리, 취업, 건강, 관계까지 어른이 되면 필요한 모든 것
- [Lingo Lens](https://chromewebstore.google.com/detail/lingo-lens/mnehecopfkjmgigoifmmjdkffhaahndf): 브라우저 사이트를 학습하고자 하는 언어로 바꿔주고 단어별로 뜻풀이 기능
- [CS Quiz](https://cs-quiz.gwanho.com): 컴퓨터공학 퀴즈
- [이력서 빌더](https://resume.gwanho.com): 한국어 특화 이력서 빌더
- [그냥 물멍](https://mulmeong.gwanho.com): 힐링
- [Browser Fingerprint Lab](https://fingerprint.gwanho.com): 브라우저 접속만으로 알 수 있는 것들
- [JDDD Architecture](https://jddd.gwanho.com): A backend portfolio that proves a job posting\'s problems with real architecture and experiments.
- [한국 기업 보안 유출사고 아카이브](https://kr-breach-archive.gwanho.com): 한국 기업의 보안 침해·개인정보 유출 사고를 발생일, 유출 항목, 규모, 대응까지 기록하는 오픈 아카이브.

## 그래서 27년 목표는? {#goals-2027}

- JLPT N2 7월 시험 100점 이상 합격
- 여름에 트라이애슬론 젤 쉬운 난이도 도전
- 책 10권 읽기
- 업무 1인분
  - 코드를 무책임하게 던지지 말고 세부적인건 몰라도 어떤 동작을 하는지 설명할 수 있을 정도로 파악
  - 에러가 발생했을 때 어디에 어떤 부분이 문제가 된 건지 추정할 수 있게 되기
- 새로운 사람 100명과 얘기 나누기
- 일본 일주 맛보기, 후쿠오카 한 바퀴?
- 그냥 하루하루 재밌게 후회없이 살기

---

빈 케이스를 주고 AI에게 나를 상징하는 것들로 채워달라고 하는 게 SNS에 떠 재밌어 보여 해봤는데요. 기가 막힙니다.

<figure class="half">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/48.webp" alt="AI가 나를 상징하는 물건으로 채운 케이스 1" width="678" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/49.webp" alt="AI가 나를 상징하는 물건으로 채운 케이스 2" width="1024" height="1322" loading="lazy">
</figure>

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/50.webp" alt="빈 케이스" width="335" height="433" loading="lazy">
  <figcaption>여러분의 케이스는 어떤 것들로 채워져 있나요,<br>어떤 것들로 채우고 싶나요</figcaption>
</figure>
