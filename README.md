# claude-mods-kr

한국어로 일하는 Claude Code 사용자를 위한 필수 mod 모음이에요. 두 달 동안 9개 넘게 만들어 쓰고, 매일 켜 두는 것만 남겼어요.

명령 두 줄이면 다 깔려요.

```sh
claude plugin marketplace add wonjangcloud9/claude-mods-kr
claude plugin install starter@claude-mods-kr
```

새로 여는 세션부터 적용돼요.

## 들어 있는 것

| mod | 하는 일 |
|---|---|
| `model-effort` | 입력창 아래 상태 줄에 지금 쓰는 모델과 effort 를 보여 줘요. 오퍼스인 줄 알고 반나절을 하이쿠로 일하는 일을 막아요. |
| `usage-band` | 입력창 위 오른쪽에 5시간·주간 사용량과 Claude 서버 상태를 한 줄로 보여 줘요. 80%·95% 를 넘으면 알림을 띄워요. |
| `session-nickname` | 새 세션에 `kooky-mist` 같은 랜덤 이름을 붙여요. 세션을 여러 개 켜 놔도 `@이름` 으로 서로 메시지를 보낼 수 있어요. |
| `long-turn-notify` | 2분 넘게 걸린 작업이 끝나거나, 선택 창·권한 확인 창이 뜨면 맥 알림과 음성으로 알려 줘요. 음성이 세션 이름부터 읽어서 어느 세션이 부르는지 알 수 있어요. macOS 전용이에요. |
| `command-favorites` | 레포마다 자주 쓰는 슬래시 명령을 입력창 위 버튼으로 둬요. 누르면 쓰던 글 끝에 붙어요. `/fav` 로 넣고 빼요. |

덤으로 `plain-korean` 묶음도 같이 깔려요.

| mod | 하는 일 |
|---|---|
| `plain-korean` | 결론부터 쓰고, 흐름은 글자 그림으로 보여 주는 해요체 답변 스타일이에요. 답이 영어로 새면 바로잡고, "뭔 말"·"짧게"라고 치면 쉽게 다시 설명해요. `claude-warm` 테마도 들어 있어요. |
| `plain-summary` | 보고서처럼 긴 답 아래에 작은 모델이 쓴 두 줄 요약을 붙여요. |
| `turn-divider` | 내가 보낸 질문 위에 구분선을 그어 질문과 답의 경계를 보이게 해요. |
| `compact-tool-rows` | Bash 실행 줄의 긴 명령을 첫 줄 앞부분만 보이게 줄여요. |

## 깐 다음 한 번만 할 일

답변 스타일과 테마는 저절로 바뀌지 않아요.

1. `/config` → 출력 스타일에서 `plain-korean` 을 골라요.
2. 색도 바꾸려면 `/theme` 에서 `claude-warm` 을 골라요.

## 하나만 깔기

`starter` 대신 원하는 mod 이름을 넣으면 돼요.

```sh
claude plugin install usage-band@claude-mods-kr
```

## 업데이트와 지우기

```sh
claude plugin marketplace update claude-mods-kr
claude plugin update starter@claude-mods-kr
claude plugin uninstall usage-band@claude-mods-kr
```

## Team·Enterprise 계정

회사 계정에서는 Claude Code 가 일부 훅을 사용자 mod 에 넘기지 않아요. 그래서 `session-nickname` 은 이름을 못 붙이고, `long-turn-notify` 는 선택 창 알림만 울려요. 나머지 mod 는 개인 계정과 똑같이 돌아요.

## English

Essential Claude Code mods for people who work in Korean. Five essentials plus a Korean answer-style bundle. Install everything with `claude plugin install starter@claude-mods-kr` after adding the marketplace. UI text and answers are in Korean. `long-turn-notify` is macOS only.

## 라이선스

MIT
