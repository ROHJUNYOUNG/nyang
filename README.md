# 냥공부 엄마 화면·아이폰 아이 화면

- `/`: 아이의 공부 인증 요청을 받아 승인하는 부모용 웹 화면.
- `/kid/`: 아이폰에서 쓰는 아이용 웹 화면(시험판). 게임 잠금은 못 해요. 갤럭시 아이는 냥공부 앱을 써요.

- 요청과 사진은 기기에서 암호화해 Firebase(Firestore) 요청함으로 오가요. 승인·반려하면 바로 지워지고, 24시간이 지나면 읽을 수 없어요.
- 짝짓기 열쇠와 기록은 이 브라우저에만 저장돼요. 요청함이 안 되면 카톡 링크로 주고받아요.
- `index.html`의 Firebase apiKey는 공개돼도 되는 값이에요. 접근은 서버 규칙이 막아요.

https://rohjunyoung.github.io/nyang/
https://rohjunyoung.github.io/nyang/kid/
