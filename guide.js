// 길잡이: 사용법, 처음 한 번 안내, 오류·오답 진단, 다음 할 일 추천. 모두 휴대폰 안에서 규칙으로 판단합니다.

// [이름, 제목, 검색용 다른 말, 내용(문단)]
const GUIDE = [
['start', '어떻게 공부하면 좋을까요', '시작 순서 공부법 학습 방법 추천 계획', ['강의 → 연습 문제 → 단원 실력 점검 → 복습 순서를 권합니다.', '강의를 듣고 바로 **쉬움**과 **보통**을 풀고, **응용**은 막히면 다음 날 다시 도전하세요.', '매일 조금씩이 한 번에 몰아서 하는 것보다 오래 남습니다. 첫 화면의 길잡이가 지금 할 일을 골라 드립니다.']],
['card', '강의 카드 보기', '강의 카드 다음 이전 그림 재생 움직이는 애니메이션 완료 건너뛰기', ['설명을 읽고, 그림이 있으면 **이전**, **다음**으로 한 단계씩 넘겨 보세요. **멈춤**을 누르면 천천히 볼 수 있습니다.', '그다음 예제의 값을 하나 바꾸고 결과를 **먼저 예상한 뒤** 실행해 보세요. 눈으로 읽기만 할 때보다 훨씬 잘 익혀집니다.', '중간에 나가도 그 카드부터 이어집니다. 이미 아는 강의는 첫 카드의 **완료로 표시**로 넘어갑니다.']],
['edit', '휴대폰에서 코드 쓰기', '편집 키보드 들여쓰기 기호 괄호 따옴표 입력값 실행 처음 코드로 타자', ['코드 위의 기호 줄을 옆으로 밀면 괄호, 따옴표, 콜론 등을 바로 넣을 수 있습니다. **들여쓰기**는 공백 4칸입니다.', '콜론 뒤에서 줄을 바꾸면 자동으로 들여쓰고, 들여쓴 곳에서 지우면 4칸씩 지워집니다.', '~input()~이 있는 코드는 아래 **입력값** 칸에 한 줄에 하나씩 미리 적습니다.', '고친 코드는 저장됩니다. 되돌리려면 **처음 코드로**를 누르세요.']],
['walk', '한 줄씩 보기', '단계 실행 디버그 추적 변수 변화 흐름', ['코드가 예상과 다르게 움직일 때 가장 도움이 됩니다. **한 줄씩 보기**를 누르고 **다음**으로 넘기세요.', '노란 줄이 지금 실행할 줄이고, 그 아래에 변수의 현재 값이 나옵니다. 방금 바뀐 변수에는 테두리가 생깁니다.', '넘기기 전에 "이제 무엇이 바뀔까?"를 먼저 맞혀 보세요. 최대 300단계까지 보여 줍니다.']],
['quiz', '퀴즈 풀기', '퀴즈 정답 오답 틀림', ['고르기 전에 머릿속으로 코드를 한 줄씩 실행해 보세요.', '틀려도 괜찮습니다. 해설을 읽으면 되고, 틀린 문제는 **복습**에서 먼저 다시 나옵니다.']],
['task', '코딩 문제와 채점', '채점 통과 힌트 답 막혔어요 직접 코딩 문제 기대한 결과', ['**실행**은 결과를 보는 것이고, **채점**은 여러 입력으로 맞는지 확인하는 것입니다. 실행해 본 다음 채점하세요.', '출력 모양도 봅니다. 띄어쓰기와 문장 부호까지 문제와 같아야 합니다. ~input()~에 안내 문구를 넣어도 채점에는 영향이 없습니다.', '**막혔어요**를 누를 때마다 한 단계씩 더 도와 드립니다. 결과 예시, 힌트, 관련 강의, 코드 앞부분, 답 순서입니다.']],
['practice', '연습 문제', '연습 쉬움 보통 응용 난이도 3개', ['강마다 세 문제입니다. 쉬움은 배운 것 확인, 보통은 한 번 더 생각하기, 응용은 여러 개념 섞기입니다.', '답을 보고 푼 문제는 푼 것으로 치지 않고 복습에 남습니다. 하루쯤 지나 보지 않고 다시 풀어 보세요.']],
['exam', '실력 점검', '시험 점수 단원 평가 테스트', ['단원이 끝날 때 봅니다. 힌트는 없고 정답은 제출한 뒤에 나옵니다. 앞으로 돌아가 답을 고칠 수 있습니다.', '70점 이상이면 다음 단원으로 가도 좋습니다. 그보다 낮으면 결과에 나온 **다시 볼 강의**의 연습 문제를 먼저 푸세요.', '문제가 적어 점수는 대략의 기준입니다. 처음 본 점수가 실제 실력에 가장 가깝습니다.']],
['review', '복습', '복습 다시 까먹음 기억 틀린 문제', ['마친 강의의 퀴즈가 5문제씩 나오고, 틀렸던 문제가 먼저 나옵니다. 잠깐 시간이 날 때 하기 좋습니다.', '답을 보고 푼 코딩 문제도 아래쪽에 모입니다.']],
['search', '검색', '검색 찾기 최근 검색 인터넷 오류 붙여넣기', ['배운 말이 기억나지 않으면 "문자를 숫자로"처럼 하고 싶은 일을 적어 보세요. 오류 문구를 그대로 붙여 넣어도 됩니다.', '앱 안의 결과는 인터넷 없이 나옵니다. 아래 **인터넷에서 더 찾기**는 연결이 필요하고, 누른 사이트에 검색어가 전달됩니다.']],
['play', '연습장', '연습장 자유 코드 만들기', ['배운 예제를 **보지 않고** 다시 써 보는 곳으로 쓰면 좋습니다. 막히면 그 부분이 다시 볼 곳입니다.', '코드는 한 개만 저장됩니다. 외부 라이브러리는 쓸 수 없고, 파이썬에 들어 있는 모듈만 됩니다.']],
['save', '진도 저장과 오프라인', '저장 진도 오프라인 인터넷 설치 홈 화면 업데이트 휴대폰 변경 삭제 비행기', ['진도와 코드는 이 휴대폰의 앱 안에만 저장됩니다. 앱이나 브라우저 데이터를 지우면 함께 사라집니다.', '첫 화면에 "인터넷 없이도 쓸 수 있습니다"가 보이면 오프라인에서도 모두 됩니다.', '새 내용은 인터넷이 연결된 상태로 앱을 열 때 받아 두고, 완전히 닫았다가 다시 열면 보입니다.']],
];

// 처음 만났을 때 한 번만 보여 주는 안내
const TIPS = {
viz: '그림은 저절로 움직입니다. 빠르면 **멈춤**을 누르고 **이전**, **다음**으로 한 단계씩 보세요.',
edit: '아래 코드는 직접 고칠 수 있습니다. 숫자나 글자를 하나 바꾸고, 결과를 예상한 다음 **실행**을 눌러 보세요.',
walk: '코드가 어떻게 흘러가는지 궁금하면 **한 줄씩 보기**를 눌러 보세요. 변수 값이 바뀌는 과정이 그대로 보입니다.',
quiz: '머릿속으로 코드를 실행해 본 다음 고르세요. 틀려도 해설이 나오고, 나중에 복습에서 다시 만납니다.',
task: '이제 직접 써 볼 차례입니다. **실행**으로 결과를 본 다음 **채점**하세요. 어려우면 **막혔어요**를 누르면 조금씩 도와 드립니다.',
practice: '아래에서 난이도를 고릅니다. 쉬움부터 차례로 풀고, 응용은 막히면 내일 다시 해도 됩니다.',
review: '짧은 시간에 하기 좋은 5문제입니다. 틀렸던 문제가 먼저 나옵니다.',
search: '용어를 몰라도 됩니다. "문자를 숫자로"처럼 하고 싶은 일을 적거나 오류 문구를 붙여 넣어 보세요.',
play: '방금 배운 예제를 보지 않고 다시 써 보세요. 막힘없이 써지면 익힌 것입니다.',
};

// 오류 문구를 읽고 내 코드에 맞춰 설명합니다. 모르는 오류면 say가 null
function explainError(kind, err, src) {
  const last = err.trim().split('\n').pop(), no = +([...err.matchAll(/File "main\.py", line (\d+)/g)].pop()?.[1] || 0), line = (src.split('\n')[no - 1] || '').trim(); let m, say = null;
  if (kind === 'NameError' && (m = last.match(/name '(.+?)' is not defined/))) {
    const sug = last.match(/Did you mean: '(.+?)'/);
    say = sug ? `~${m[1]}~라는 이름이 없습니다. 혹시 ~${sug[1]}~를 쓰려던 것인가요?` : /[가-힣]/.test(m[1]) ? `~${m[1]}~를 변수로 찾고 있습니다. 글자 그대로 쓰려면 ~"${m[1]}"~처럼 따옴표로 감싸세요.` : `~${m[1]}~를 만들기 전에 썼거나 철자가 다릅니다. 그 위에 ~${m[1]} = ...~이 있는지 보세요.`;
  } else if (kind === 'IndentationError' || kind === 'TabError') {
    say = /expected an indented block/.test(last) ? '콜론으로 끝난 줄 다음은 안쪽으로 들어가야 합니다. 이 줄 앞에 **들여쓰기**를 한 번 넣으세요.' : /unexpected indent/.test(last) ? '이 줄이 이유 없이 안으로 들어가 있습니다. 앞의 공백을 지워 윗줄과 맞추세요.' : '들여쓴 깊이가 위의 줄들과 맞지 않습니다. 공백 4칸씩 맞추세요.';
  } else if (kind === 'SyntaxError') {
    say = /expected ':'/.test(last) ? '줄 끝에 콜론 ~:~이 빠졌습니다. ~if~, ~for~, ~while~, ~def~ 줄은 콜론으로 끝납니다.' : (m = last.match(/'(.)' was never closed/)) ? `여는 괄호 ~${m[1]}~를 닫지 않았습니다. 짝이 되는 괄호를 넣으세요.` : /unmatched/.test(last) ? '닫는 괄호가 하나 더 많습니다. 괄호의 짝을 세어 보세요.' : /unterminated (f-)?string|unterminated string/.test(last) ? '따옴표를 열고 닫지 않았습니다. 글자 끝에도 같은 따옴표가 있어야 합니다.' : /Maybe you meant '=='/.test(last) ? '비교는 ~=~ 하나가 아니라 ~==~ 두 개입니다.' : /Missing parentheses in call to 'print'/.test(last) ? '~print~ 뒤에는 괄호가 필요합니다. ~print(값)~으로 쓰세요.' : /forgot a comma/.test(last) ? '값 사이에 쉼표나 연산자가 빠진 것 같습니다.' : /^(else|elif)\b/.test(line) ? '~else~와 ~elif~는 짝이 되는 ~if~와 같은 깊이에 있어야 합니다.' : null;
  } else if (kind === 'TypeError') {
    say = /can only concatenate str|unsupported operand type\(s\) for \+: 'int' and 'str'/.test(last) ? `문자열과 숫자를 ~+~로 더했습니다. 이어 붙이려면 ~str()~이나 f-string을, 계산하려면 ~int()~를 쓰세요.${/input\(/.test(src) ? ' ~input()~의 결과는 항상 문자열입니다.' : ''}` : /not supported between instances of '(str|int)' and '(str|int)'/.test(last) ? '문자열과 숫자의 크기를 비교했습니다. ~input()~으로 받은 값이라면 ~int()~로 바꾸세요.' : /not all arguments converted/.test(last) ? '문자열에 ~%~를 썼습니다. 나머지를 구하려면 먼저 ~int()~로 바꾸세요.' : (m = last.match(/(\w+)\(\) missing (\d+) required positional/)) ? `~${m[1]}()~를 부를 때 값이 ${m[2]}개 모자랍니다. 괄호 안에 넣을 값을 확인하세요.` : (m = last.match(/([\w.]+)\(\) takes (?:from )?(\d+).*but (\d+)/)) ? `~${m[1]}()~에 넘긴 값의 개수가 맞지 않습니다. 클래스의 메서드라면 첫 매개변수 ~self~를 빠뜨렸는지도 보세요.` : /'NoneType'/.test(last) ? '값이 ~None~입니다. 함수에서 ~return~을 빠뜨렸거나 ~a = a.sort()~처럼 결과가 없는 것을 담지 않았나요?' : /object is not callable/.test(last) ? '함수가 아닌 것에 괄호를 붙였습니다. ~sum~, ~list~ 같은 이름을 변수로 쓰지 않았는지 보세요.' : null;
  } else if (kind === 'ValueError') {
    say = (m = last.match(/invalid literal for int\(\) with base 10: '(.*)'/)) ? (m[1].trim() === '' ? '빈 글자를 정수로 바꾸려 했습니다. 입력값 칸이 비어 있지 않은지 보세요.' : /^-?\d+\.\d+$/.test(m[1]) ? `~"${m[1]}"~에는 소수점이 있어 ~int()~로 바로 바꿀 수 없습니다. ~float()~를 쓰세요.` : /^\s*-?\d+(\s+-?\d+)+\s*$/.test(m[1]) ? `한 줄에 수가 여러 개 있습니다. ~split()~으로 나눈 다음 하나씩 바꾸세요.` : `~"${m[1]}"~는 정수로 바꿀 수 없는 글자입니다.`) : /unpack/.test(last) ? '나눠 담을 변수의 개수와 값의 개수가 다릅니다.' : null;
  } else if (kind === 'KeyError' && (m = last.match(/KeyError: (.+)/))) say = `딕셔너리에 ~${m[1]}~라는 키가 없습니다. 처음 보는 키일 수 있으면 ~.get(키, 0)~을 쓰세요.`;
  else if (kind === 'IndexError') say = '없는 번호를 꺼냈습니다. 길이가 3이면 번호는 0, 1, 2까지입니다. 반복문의 끝 번호가 하나 크지 않은지 보세요.';
  else if (kind === 'AttributeError' && (m = last.match(/'(\w+)' object has no attribute '(\w+)'/))) { const sug = last.match(/Did you mean: '(.+?)'/); say = m[1] === 'NoneType' ? '값이 ~None~인데 기능을 불렀습니다. 그 변수에 무엇이 담겼는지 **한 줄씩 보기**로 확인하세요.' : sug ? `~${m[2]}~는 없습니다. 혹시 ~${sug[1]}~인가요?` : `${m[1]} 값에는 ~${m[2]}~가 없습니다. 객체라면 ~__init__~에서 ~self.${m[2]}~를 만들었는지 보세요.`; }
  else if (kind === 'UnboundLocalError') say = '함수 안에서 밖의 변수를 바로 고치려 했습니다. 값을 매개변수로 받고 ~return~으로 돌려주세요.';
  return {say, no, line};
}

// 채점에서 결과가 다를 때, 무엇이 다른지 짚어 줍니다
function explainDiff(me, want, src, isFunc) {
  const a = me.trim(), b = want.trim(), A = a.split('\n').map(x => x.trim()), B = b.split('\n').map(x => x.trim()), sq = x => x.replace(/\s/g, ''), bare = x => sq(x).toLowerCase().replace(/[.,:;!?()\-'"]/g, '');
  if (!a) return /\bprint\s*\(/.test(src) ? '출력된 것이 없습니다. ~print()~가 있는 줄까지 실행되는지 **한 줄씩 보기**로 확인하세요.' : '출력된 것이 없습니다. 결과를 ~print()~로 보여 주세요.';
  if (/\bNone\b/.test(a) && !/\bNone\b/.test(b)) return isFunc && !/\breturn\b/.test(src) ? '함수가 결과를 돌려주지 않습니다. ~print()~는 화면에 보여 줄 뿐입니다. ~return 값~으로 돌려주세요.' : isFunc ? '함수가 ~None~을 돌려주고 있습니다. 모든 갈래에서 ~return~을 하는지 보세요.' : '~None~이 출력됩니다. ~sort()~나 ~append()~처럼 결과가 없는 것을 출력하지 않았나요?';
  if (sq(a) === sq(b)) return A.length !== B.length ? '내용은 맞고 **줄바꿈**만 다릅니다.' : '내용은 맞고 **띄어쓰기**만 다릅니다.';
  if (bare(a) === bare(b)) return '거의 맞았습니다. **문장 부호나 대소문자**가 다릅니다.';
  const fl = x => x.replace(/(\d)\.0\b/g, '$1');
  if (fl(a) === fl(b)) return /\.0\b/.test(a) ? '값은 맞는데 정수여야 할 곳이 소수로 나옵니다. ~/~ 대신 ~//~를 쓰거나 ~int()~로 바꾸세요.' : '값은 맞는데 소수점 모양이 다릅니다. ~:.1f~ 같은 형식을 확인하세요.';
  if (A.length === B.length && A.length > 1 && [...A].sort().join('\n') === [...B].sort().join('\n')) return '내용은 모두 있는데 **순서**가 다릅니다.';
  if (B.length > 1 && A.length === B.length - 1 && B.slice(0, -1).join('\n') === A.join('\n')) return '마지막 하나가 빠졌습니다. ~range()~의 끝 번호는 포함되지 않는다는 점을 확인하세요.';
  if (B.length > 1 && A.length === B.length - 1 && B.slice(1).join('\n') === A.join('\n')) return '첫 번째가 빠졌습니다. 시작 번호를 확인하세요.';
  if (A.length > B.length && A.slice(0, B.length).join('\n') === B.join('\n')) return `뒤에 ${A.length - B.length}줄이 더 나옵니다. 반복이 더 돌거나, 확인용 ~print()~가 남아 있지 않은지 보세요.`;
  const lost = B.find(x => !A.includes(x));
  if (A.length < B.length && lost) return `${B.length}줄이 나와야 하는데 ${A.length}줄이 나왔습니다. 처음 빠진 줄은 ~${lost}~입니다.${/range\(/.test(src) ? ' ~range()~의 끝 번호는 포함되지 않는다는 점을 확인하세요.' : ''}`;
  if (A.length !== B.length) return `${B.length}줄이 나와야 하는데 ${A.length}줄이 나왔습니다.${A.length > B.length && /\b(for|while)\b/.test(src) ? ' ~print()~가 반복문 안에 들어가 있지 않은지 보세요.' : ''}`;
  const k = A.findIndex((x, i) => x !== B[i]);
  return B.length > 1 ? `${k + 1}번째 줄부터 다릅니다. 그 줄을 만드는 부분을 보세요.` : '모양은 비슷하지만 값이 다릅니다. **한 줄씩 보기**로 값이 언제 어긋나는지 찾아보세요.';
}

// 학습 기록을 보고 다음 할 일을 고릅니다. size: 0 잠깐, 1 보통, 2 넉넉히
function advise(S, size, now = Date.now()) {
  const done = l => S.done[l.id], ok = (l, i) => S.prac[`${l.id}/p${i}`]?.ok, next = LESSONS.find(l => !done(l)), num = l => LESSONS.indexOf(l) + 1;
  const wrong = Object.values(S.quiz).filter(q => !q.ok).length, redo = LESSONS.flatMap(l => [0, 1, 2].filter(i => S.prac[`${l.id}/p${i}`]?.ok === false).map(i => [l, i]));
  const times = [...Object.values(S.done), ...Object.values(S.quiz).map(x => x.t), ...Object.values(S.prac).map(x => x.t)].filter(t => t > 1e12), away = times.length ? Math.floor((now - Math.max(...times)) / 864e5) : 0;
  const learned = LESSONS.filter(done), last = [...learned].sort((a, b) => S.done[b.id] - S.done[a.id])[0];
  const act = (say, btn, go) => ({say, btn, go});
  const lesson = () => next && (S.step[next.id] ? act(`${num(next)}강 **${next.t}** 강의를 보던 중입니다. 멈춘 카드부터 이어집니다.`, '이어서 하기', 'lesson-' + next.id) : act(`다음은 ${num(next)}강 **${next.t}**입니다.`, `${num(next)}강 시작하기`, 'lesson-' + next.id));
  const prac = (l, i, say) => act(say, `${LEVELS[i]} 문제 풀기`, `practice-${l.id}-${i}`);
  if (!learned.length && !Object.keys(S.quiz).length && !Object.keys(S.step).length) return {fresh: true, ...act('처음이시군요. 파이썬을 몰라도 1강부터 차례로 따라오면 됩니다. 이미 조금 배웠다면 점검으로 어디서 시작할지 알아보세요.', '1강부터 시작하기', 'lesson-print')};
  if (S.now && size) return act(`${UNITS[S.now.u]} 실력 점검을 풀던 중입니다.`, '이어서 풀기', 'exam-' + S.now.u);
  if (away >= 3 && (wrong || learned.length)) return act(`${away}일 만입니다. 잊은 것이 있는 게 당연합니다. 복습 5문제로 가볍게 시작해 보세요.`, '복습 시작하기', 'review');
  if (size === 0) return wrong ? act(`전에 틀린 퀴즈가 ${wrong}개 있습니다. 잠깐 다시 풀기에 좋습니다.`, '복습하기', 'review') : next && S.step[next.id] ? lesson() : learned.length ? act('배운 것을 5문제로 가볍게 확인해 보세요.', '복습하기', 'review') : lesson();
  const weakE = UNITS.map((_, u) => u).find(u => S.exam[u] && S.exam[u].last < 70);
  if (weakE != null) {
    const t = S.exam[weakE], todo = (t.weak || []).map(id => LESSONS.find(l => l.id === id)).flatMap(l => l ? [0, 1, 2].filter(i => !ok(l, i)).map(i => [l, i]) : [])[0];
    return todo ? prac(todo[0], todo[1], `${UNITS[weakE]} 점검이 ${t.last}점이었습니다. **${todo[0].t}** 연습부터 채우면 좋겠습니다.`) : act(`${UNITS[weakE]} 점검이 ${t.last}점이었습니다. 약한 강의의 연습을 마쳤으니 다시 점검해 보세요.`, '다시 점검하기', 'exam-' + weakE);
  }
  if (last && (!ok(last, 0) || size === 2 && !ok(last, 1))) { const i = ok(last, 0) ? 1 : 0; return prac(last, i, `${num(last)}강 **${last.t}** 강의를 마쳤습니다. 잊기 전에 ${LEVELS[i]} 문제로 손에 익혀 보세요.`); }
  const unit = UNITS.map((_, u) => u).find(u => !S.exam[u] && LESSONS.filter(l => l.u === u).every(done));
  if (unit != null) return act(`**${UNITS[unit]}** 단원을 모두 들었습니다. 힌트 없이 얼마나 풀 수 있는지 확인해 보세요.`, '실력 점검하기', 'exam-' + unit);
  if (size === 2) {
    if (redo[0]) return prac(redo[0][0], redo[0][1], `답을 보고 푼 문제가 ${redo.length}개 있습니다. 오늘은 보지 않고 다시 풀어 보세요.`);
    const l = learned.find(l => !ok(l, 2)); if (l) { const i = [0, 1, 2].find(i => !ok(l, i)); return prac(l, i, `시간이 넉넉하니 **${l.t}**의 ${LEVELS[i]} 문제에 도전해 보세요.`); }
  }
  if (next) return lesson();
  const rest = LESSONS.find(l => [0, 1, 2].some(i => !ok(l, i))); if (rest) { const i = [0, 1, 2].find(i => !ok(rest, i)); return prac(rest, i, `강의를 모두 마쳤습니다. 이제 남은 연습 문제로 실력을 다지세요. **${rest.t}** 차례입니다.`); }
  return act('강의와 연습을 모두 마쳤습니다. 연습장에서 나에게 필요한 프로그램을 직접 만들어 보세요.', '연습장 열기', 'play');
}
