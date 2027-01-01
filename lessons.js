// 강의 내용. ~코드~ 는 글 안의 코드, **글** 은 강조.
// T: 설명 + 실행해 볼 예제 / Q: 퀴즈 / K: 코딩 문제(모범 답안과 출력이 같으면 통과)
const R = String.raw;
const T = (h, p, code, input) => ({k: 't', h, p, code, input});
const Q = (q, code, o, a, why, out) => ({k: 'q', q, code, o, a, why, out});
const K = (q, start, sol, x = {}) => ({k: 'k', q, start, sol, ...x});

const UNITS = ['첫걸음', '값 다루기', '판단하기', '반복하기', '모아 담기', '함수', '실전 도구', '마무리'];

const LESSONS = [
{id: 'print', u: 0, t: '출력과 변수', s: [
  T('화면에 보여 주기', '~print()~는 괄호 안의 값을 화면에 보여 줍니다. 글자는 따옴표로 감싸고, 숫자는 그대로 씁니다. 아래 코드를 실행해 보세요.', R`print("안녕, 파이썬!")
print(2027)`),
  T('값에 이름표 붙이기', '변수는 값에 붙인 이름표입니다. ~=~는 "같다"가 아니라 **오른쪽 값을 왼쪽 이름에 붙인다**는 뜻입니다. 이름표는 언제든 다른 값으로 옮길 수 있습니다.', R`price = 2000
print(price)
price = 2500
print(price)`),
  Q('무엇이 출력될까요?', R`a = 3
a = a + 1
print(a)`, ['3', '4', 'a + 1', '오류'], 1, '오른쪽 ~a + 1~을 먼저 계산해 4가 되고, 그 4에 다시 ~a~라는 이름을 붙입니다.', 1),
  Q('오류가 나는 줄은 무엇일까요?', '', ['print("사과")', 'print(10)', 'print(사과)', "print('사과')"], 2, '따옴표가 없으면 파이썬은 ~사과~라는 변수를 찾습니다. 만든 적이 없으니 ~NameError~가 납니다.'),
  K('변수 ~fruit~에 ~"바나나"~를, ~count~에 ~5~를 넣고 각각 한 줄씩 출력하세요.', R`fruit = `, R`fruit = "바나나"
count = 5
print(fruit)
print(count)`, {need: [['fruit\\s*=', '변수 fruit를 만들어 주세요.'], ['count\\s*=', '변수 count를 만들어 주세요.']], hint: '~print(fruit)~처럼 변수 이름은 따옴표 없이 넣습니다.'}),
]},
{id: 'types', u: 0, t: '자료형', s: [
  T('값에는 종류가 있다', '정수는 ~int~, 소수점이 있으면 ~float~, 글자는 ~str~, 참과 거짓은 ~bool~입니다. ~type()~으로 확인할 수 있습니다.', R`print(type(30))
print(type(175.5))
print(type("철수"))
print(type(True))`),
  T('종류에 따라 동작이 다르다', '같은 ~+~라도 숫자끼리는 더하고, 문자열끼리는 이어 붙입니다.', R`print(3 + 4)
print("3" + "4")`),
  Q('무엇이 출력될까요?', R`print("10" + "20")`, ['30', '1020', '10 20', '오류'], 1, '따옴표가 있으면 숫자처럼 보여도 문자열입니다. 그래서 이어 붙습니다.', 1),
  Q('~print(3 + "4")~를 실행하면?', '', ['7', '34', 'TypeError', '3'], 2, '정수와 문자열은 더할 수 없습니다. 파이썬은 추측하지 않고 ~TypeError~를 냅니다.'),
  T('자료형 바꾸기', '~int()~, ~float()~, ~str()~로 종류를 바꿉니다.', R`print(3 + int("4"))
print(str(3) + "4")
print(int(3.9))`),
  K('~a~와 ~b~는 문자열입니다. 숫자로 바꿔 더한 값을 출력하세요. 결과는 ~42~입니다.', R`a = "15"
b = "27"
print(a + b)`, R`a = "15"
b = "27"
print(int(a) + int(b))`, {need: [['int\\(', 'int()로 바꿔서 계산해 보세요.']], hint: '각각을 ~int()~로 감싼 다음 더하세요.'}),
]},
{id: 'fstring', u: 0, t: 'f-string', s: [
  T('글자 안에 변수 넣기', '따옴표 앞에 ~f~를 붙이면 중괄호 ~{ }~ 안의 값이 글자 속에 들어갑니다. 계산식도 넣을 수 있습니다.', R`food = "사과"
price = 2000
print(f"{food} 3개는 {price * 3}원")`),
  Q('무엇이 출력될까요?', R`n = 5
print("{n}개")`, ['5개', '{n}개', 'n개', '오류'], 1, '앞에 ~f~가 없으면 중괄호도 그냥 글자입니다. 자주 하는 실수입니다.', 1),
  T('숫자 모양 다듬기', '콜론 뒤에 형식을 적습니다. ~:,~는 천 단위 쉼표, ~:.1f~는 소수 첫째 자리까지입니다.', R`total = 1234567
avg = 3.14159
print(f"{total:,}원")
print(f"{avg:.1f}")`),
  Q('무엇이 출력될까요?', R`x = 2.71828
print(f"{x:.2f}")`, ['2.7', '2.71', '2.72', '2.71828'], 2, '소수 둘째 자리까지 **반올림**해서 보여 줍니다.', 1),
  K('f-string으로 ~커피 4잔은 18,000원입니다~를 출력하세요. 금액은 변수로 계산합니다.', R`name = "커피"
price = 4500
count = 4
`, R`name = "커피"
price = 4500
count = 4
print(f"{name} {count}잔은 {price * count:,}원입니다")`, {need: [['f["\']', 'f-string을 사용해 보세요.'], ['price\\s*\\*\\s*count|count\\s*\\*\\s*price', '금액은 price와 count를 곱해서 구하세요.']], hint: '~{price * count:,}~처럼 계산식 뒤에 형식을 붙일 수 있습니다.'}),
]},
{id: 'ops', u: 1, t: '계산하기', s: [
  T('일곱 가지 연산자', '~+ - *~는 익숙합니다. ~/~는 나누기, ~//~는 몫, ~%~는 나머지, ~**~는 거듭제곱입니다. ~/~의 결과는 항상 ~float~입니다.', R`print(17 / 5)
print(17 // 5)
print(17 % 5)
print(2 ** 10)
print(10 / 2)`),
  Q('무엇이 출력될까요?', R`print(8 / 4)`, ['2', '2.0', '0', '오류'], 1, '딱 나누어떨어져도 ~/~는 ~float~를 돌려줍니다. 정수가 필요하면 ~//~를 쓰세요.', 1),
  T('줄여 쓰기', '~score += 5~는 ~score = score + 5~와 같습니다. ~-=~, ~*=~도 같은 방식입니다.', R`score = 10
score += 5
score *= 2
print(score)`),
  Q('무엇이 출력될까요?', R`print(2 + 3 * 2 ** 2)`, ['20', '14', '100', '38'], 1, '거듭제곱 4, 곱셈 12, 덧셈 14 순서입니다. 헷갈리면 괄호를 쓰세요.', 1),
  K('~minutes~를 시간과 분으로 나눠 ~3시간 20분~ 형식으로 출력하세요.', R`minutes = 200
`, R`minutes = 200
print(f"{minutes // 60}시간 {minutes % 60}분")`, {need: [['//', '몫 연산자 //를 써 보세요.'], ['%', '나머지 연산자 %를 써 보세요.']], hint: '시간은 60으로 나눈 몫, 분은 60으로 나눈 나머지입니다.'}),
]},
{id: 'input', u: 1, t: '입력 받기', s: [
  T('사용자에게 묻기', '~input()~은 사용자가 입력한 내용을 돌려줍니다. 이 앱에서는 코드 아래 **입력값** 칸에 미리 적어 둡니다. 한 줄이 입력 한 번입니다.', R`name = input("이름: ")
print(f"반가워요, {name}님!")`, '민수'),
  T('받은 값은 항상 문자열', '숫자를 입력해도 ~str~입니다. 계산하려면 ~int()~나 ~float()~로 바꿔야 합니다.', R`age = input("나이: ")
print(type(age))
print(int(age) + 10)`, '30'),
  Q('5를 입력했습니다. 무엇이 출력될까요?', R`n = input()
print(n * 3)`, ['15', '555', '오류', '8'], 1, '문자열 ~"5"~를 3번 반복합니다. 15를 원하면 ~int(input())~으로 받아야 합니다.'),
  Q('정수를 입력받아 바로 계산에 쓰려면?', '', ['input(int())', 'int(input())', 'input().int', 'int = input()'], 1, '안쪽 ~input()~이 먼저 문자열을 받고, 바깥 ~int()~가 정수로 바꿉니다.'),
  K('정수 두 개를 한 줄씩 입력받아 합을 출력하세요. ~input()~에 안내 문구는 넣지 마세요.', R`a = input()
b = input()
print(a + b)`, R`a = int(input())
b = int(input())
print(a + b)`, {cases: ['12\n30', '-5\n8'], hint: '두 줄 모두 ~int(input())~으로 바꿔 보세요.'}),
]},
{id: 'strings', u: 1, t: '문자열 다루기', s: [
  T('번호로 꺼내기', '글자마다 번호가 있고 **0부터** 셉니다. 뒤에서부터는 ~-1~입니다. ~[시작:끝]~으로 자르면 끝 번호는 포함하지 않습니다.', R`s = "python"
print(s[0], s[-1])
print(s[0:2])
print(s[2:])
print(len(s))`),
  Q('무엇이 출력될까요?', R`s = "파이썬공부"
print(s[1:3])`, ['파이', '이썬', '이썬공', '썬공'], 1, '1번과 2번 글자까지입니다. 끝 번호 3은 빠집니다.', 1),
  T('자주 쓰는 기능', '~strip()~은 앞뒤 공백 제거, ~replace()~는 바꾸기, ~split()~은 쪼개기, ~upper()~는 대문자입니다.', R`s = "  hello world  "
t = s.strip()
print(t.upper())
print(t.replace("world", "python"))
print(t.split())`),
  Q('무엇이 출력될까요?', R`s = "abc"
s.upper()
print(s)`, ['ABC', 'abc', 'Abc', '오류'], 1, '문자열은 바뀌지 않습니다. ~upper()~는 새 문자열을 만들 뿐이라 ~s = s.upper()~로 다시 담아야 합니다.', 1),
  K('이메일에서 ~@~ 앞의 아이디만 출력하세요.', R`email = "minsu@example.com"
`, R`email = "minsu@example.com"
print(email.split("@")[0])`, {need: [['split|\\[|partition', 'split()이나 자르기를 사용해 보세요.']], hint: '~email.split("@")~은 앞뒤 두 조각을 줍니다. 그중 0번입니다.'}),
]},
{id: 'compare', u: 2, t: '비교와 참·거짓', s: [
  T('비교하면 bool이 나온다', '~==~는 같다, ~!=~는 다르다입니다. ~=~는 이름표 붙이기, ~==~는 비교입니다.', R`age = 20
print(age == 20)
print(age != 20)
print(age >= 19)
print("a" == "A")`),
  T('조건 묶기', '~and~는 둘 다 참일 때, ~or~는 하나라도 참일 때 참입니다. ~not~은 뒤집습니다. 범위는 ~0 < x < 10~처럼 이어 쓸 수 있습니다.', R`x = 7
print(x > 0 and x < 10)
print(0 < x < 10)
print(x < 0 or x == 7)
print(not x == 7)`),
  Q('무엇이 출력될까요?', R`a = 5
print(a > 3 and a < 5)`, ['True', 'False', '5', '오류'], 1, '~a < 5~가 거짓이므로 전체가 거짓입니다.', 1),
  Q('같은지 비교하는 코드는?', '', ['a = 3', 'a == 3', 'a => 3', 'a is= 3'], 1, '~=~ 하나는 값을 넣는 것, 두 개가 비교입니다.'),
  K('~score~가 80 이상이고 ~absent~가 3 미만이면 ~True~, 아니면 ~False~를 출력하세요. ~if~ 없이 조건식만 출력하면 됩니다.', R`score = int(input())
absent = int(input())
`, R`score = int(input())
absent = int(input())
print(score >= 80 and absent < 3)`, {cases: ['85\n1', '80\n3', '79\n0', '80\n2'], hint: '~print(조건1 and 조건2)~ 형태입니다.'}),
]},
{id: 'if', u: 2, t: 'if로 갈라지기', s: [
  T('조건이 참일 때만', '~if 조건:~ 아래에 **들여쓴** 줄은 조건이 참일 때만 실행됩니다. 콜론과 들여쓰기(공백 4칸)가 문법입니다.', R`temp = 31
if temp >= 30:
    print("더워요")
    print("물을 드세요")
print("끝")`),
  T('여러 갈래', '위에서부터 차례로 검사하고, **처음 참인 곳 하나만** 실행합니다.', R`score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`),
  Q('무엇이 출력될까요?', R`x = 95
if x >= 60:
    print("통과")
elif x >= 90:
    print("우수")`, ['통과', '우수', '통과와 우수 둘 다', '아무것도 안 나옴'], 0, '첫 조건이 이미 참이라 ~elif~는 보지도 않습니다. 좁은 조건을 먼저 써야 합니다.', 1),
  Q('무엇이 출력될까요?', R`n = 3
if n > 5:
    print("A")
print("B")`, ['A', 'B', 'A와 B', '아무것도 안 나옴'], 1, '~print("B")~는 들여쓰지 않았으므로 if와 상관없이 실행됩니다.', 1),
  K('정수를 입력받아 짝수면 ~짝수~, 홀수면 ~홀수~를 출력하세요.', R`n = int(input())
`, R`n = int(input())
if n % 2 == 0:
    print("짝수")
else:
    print("홀수")`, {cases: ['4', '7', '0'], hint: '2로 나눈 나머지가 0이면 짝수입니다.'}),
]},
{id: 'if2', u: 2, t: '조건 연습', s: [
  T('비어 있으면 거짓', '조건 자리에 값을 바로 넣을 수 있습니다. ~0~, 빈 문자열 ~""~, 빈 리스트 ~[]~는 거짓, 나머지는 참으로 봅니다.', R`name = ""
if name:
    print("이름:", name)
else:
    print("이름이 비었어요")`),
  T('들어 있는지 확인', '~in~은 포함 여부를 알려 줍니다.', R`msg = "오늘 회의는 3시"
if "회의" in msg:
    print("일정이 있어요")
print("점심" in msg)`),
  Q('"네"를 뜻하는 y나 Y를 모두 받으려고 합니다. 항상 참이 되어 버리는 잘못된 조건은?', '', ['a == "y" or a == "Y"', 'a == "y" or "Y"', 'a.lower() == "y"', 'a in ["y", "Y"]'], 1, '~"Y"~는 비어 있지 않아 그 자체로 참입니다. 비교는 양쪽 모두 완전하게 써야 합니다.'),
  Q('무엇이 출력될까요?', R`n = 0
if n:
    print("있음")
else:
    print("없음")`, ['있음', '없음', '0', '오류'], 1, '숫자 0은 거짓으로 취급합니다.', 1),
  K('나이를 입력받아 요금을 출력하세요. 7세 이하 ~0~, 8세부터 18세까지 ~1000~, 19세부터 64세까지 ~2000~, 65세 이상 ~0~입니다.', R`age = int(input())
`, R`age = int(input())
if age <= 7 or age >= 65:
    print(0)
elif age <= 18:
    print(1000)
else:
    print(2000)`, {cases: ['5', '7', '8', '18', '19', '64', '65'], hint: '무료인 두 경우를 ~or~로 먼저 묶으면 짧아집니다. 경계가 되는 나이를 확인하세요.'}),
]},
{id: 'for', u: 3, t: 'for와 range', s: [
  T('정해진 만큼 반복', '~range(5)~는 0부터 4까지입니다. ~range(시작, 끝, 간격)~도 쓸 수 있고, 끝은 포함하지 않습니다.', R`for i in range(3):
    print(i)
for i in range(1, 10, 3):
    print("값", i)`),
  Q('마지막으로 출력되는 수는?', R`for i in range(1, 5):
    print(i)`, ['3', '4', '5', '1'], 1, '끝 번호 5는 포함하지 않습니다. 5까지 원하면 ~range(1, 6)~입니다.'),
  T('모으면서 반복', '반복문 **밖**에서 0으로 시작한 변수에 하나씩 더합니다. 누적은 가장 많이 쓰는 모양입니다.', R`total = 0
for i in range(1, 11):
    total += i
print(total)`),
  Q('무엇이 출력될까요?', R`for i in range(3):
    total = 0
    total += i
print(total)`, ['3', '2', '0', '6'], 1, '반복할 때마다 0으로 되돌아가므로 마지막 ~i~인 2만 남습니다. 초기화는 반복문 밖에서 하세요.', 1),
  K('정수 ~n~을 입력받아 구구단 ~n~단을 ~3 x 1 = 3~ 형식으로 9줄 출력하세요.', R`n = int(input())
`, R`n = int(input())
for i in range(1, 10):
    print(f"{n} x {i} = {n * i}")`, {cases: ['3', '7'], need: [['for|while', '반복문을 사용해 보세요.']], hint: '~range(1, 10)~이 1부터 9까지입니다. x는 영문 소문자입니다.'}),
]},
{id: 'while', u: 3, t: 'while', s: [
  T('조건이 참인 동안', '몇 번 반복할지 모를 때 씁니다. 조건을 거짓으로 만드는 줄이 꼭 있어야 합니다. 없으면 영원히 돕니다.', R`n = 100
count = 0
while n > 1:
    n = n // 2
    count += 1
print(count)`),
  T('중간에 멈추기', '~break~는 반복을 끝내고, ~continue~는 이번 차례만 건너뜁니다.', R`for i in range(1, 8):
    if i == 3:
        continue
    if i == 6:
        break
    print(i)`),
  Q('무엇이 출력될까요?', R`n = 3
while n > 0:
    n -= 1
print(n)`, ['3', '1', '0', '-1'], 2, 'n이 0이 되는 순간 조건이 거짓이 되어 멈춥니다.', 1),
  Q('이 코드는 어떻게 될까요?', R`n = 1
while n < 5:
    print(n)`, ['1부터 4까지 출력', '1만 한 번 출력', '끝나지 않음', '오류'], 2, 'n을 바꾸는 줄이 없어 조건이 늘 참입니다. 이 앱에서는 5초가 지나면 자동으로 멈춥니다.'),
  K('~끝~이 입력될 때까지 단어를 계속 입력받고, 입력한 단어의 개수를 출력하세요. ~끝~은 세지 않습니다.', R`count = 0
while True:
    word = input()
`, R`count = 0
while True:
    word = input()
    if word == "끝":
        break
    count += 1
print(count)`, {cases: ['사과\n배\n감\n끝', '끝'], hint: '~word == "끝"~이면 ~break~, 아니면 ~count += 1~입니다.'}),
]},
{id: 'loops2', u: 3, t: '반복 연습', s: [
  T('문자열도 하나씩', '~for~는 ~range~뿐 아니라 문자열이나 리스트에서도 하나씩 꺼냅니다.', R`count = 0
for ch in "banana":
    if ch == "a":
        count += 1
print(count)`),
  T('반복 안의 반복', '바깥이 한 번 돌 때 안쪽은 처음부터 끝까지 돕니다. ~end=""~는 줄바꿈을 막습니다.', R`for row in range(3):
    for col in range(4):
        print("*", end="")
    print()`),
  Q('"hi"는 몇 번 출력될까요?', R`for i in range(3):
    for j in range(2):
        print("hi")`, ['2번', '3번', '5번', '6번'], 3, '바깥 3번마다 안쪽 2번이므로 3 곱하기 2입니다.'),
  Q('무엇이 출력될까요?', R`s = ""
for ch in "abc":
    s = ch + s
print(s)`, ['abc', 'cba', 'c', '오류'], 1, '새 글자를 앞에 붙이므로 뒤집힙니다.', 1),
  K('정수 ~n~을 입력받아 1부터 ~n~까지 출력하되 3의 배수는 ~짝~으로 바꿔 출력하세요.', R`n = int(input())
`, R`n = int(input())
for i in range(1, n + 1):
    if i % 3 == 0:
        print("짝")
    else:
        print(i)`, {cases: ['7', '3'], need: [['for|while', '반복문을 사용해 보세요.']], hint: 'n까지 포함하려면 ~range(1, n + 1)~입니다.'}),
]},
{id: 'list', u: 4, t: '리스트', s: [
  T('순서대로 담기', '대괄호로 여러 값을 묶습니다. 번호로 꺼내고 바꿀 수 있고, ~append()~로 뒤에 추가합니다.', R`cart = ["우유", "빵"]
cart.append("달걀")
cart[0] = "두유"
print(cart)
print(len(cart), cart[-1])`),
  T('빼고, 정렬하고, 더하기', '~remove()~는 값으로, ~pop()~은 번호로 뺍니다. ~sum()~, ~max()~, ~min()~도 바로 쓸 수 있습니다.', R`nums = [40, 10, 30]
nums.remove(10)
nums.append(5)
nums.sort()
print(nums)
print(sum(nums), max(nums))`),
  Q('무엇이 출력될까요?', R`a = [3, 1, 2]
a = a.sort()
print(a)`, ['[1, 2, 3]', '[3, 1, 2]', 'None', '오류'], 2, '~sort()~는 리스트 자체를 바꾸고 ~None~을 돌려줍니다. ~a.sort()~만 쓰거나 ~a = sorted(a)~로 쓰세요.', 1),
  Q('길이가 3인 리스트에서 ~a[3]~을 꺼내면?', '', ['마지막 값', '첫 번째 값', 'None', 'IndexError'], 3, '번호는 0, 1, 2뿐입니다.'),
  K('~scores~의 평균을 소수 첫째 자리까지 출력하세요.', R`scores = [82, 95, 77, 90]
`, R`scores = [82, 95, 77, 90]
print(f"{sum(scores) / len(scores):.1f}")`, {need: [['scores', 'scores를 사용해서 계산하세요.'], ['sum|for', 'sum()이나 반복문으로 합을 구하세요.']], hint: '합은 ~sum()~, 개수는 ~len()~, 모양은 ~:.1f~입니다.'}),
]},
{id: 'list2', u: 4, t: '리스트와 반복', s: [
  T('하나씩 꺼내기', '번호도 필요하면 ~enumerate()~를 씁니다. ~range(len(a))~보다 읽기 좋습니다.', R`menu = ["김밥", "라면", "만두"]
for m in menu:
    print(m)
for i, m in enumerate(menu, 1):
    print(f"{i}번 {m}")`),
  T('골라 담기', '빈 리스트로 시작해 조건에 맞는 것만 ~append~합니다.', R`nums = [3, 8, 12, 5]
big = []
for n in nums:
    if n > 4:
        big.append(n)
print(big)`),
  Q('무엇이 출력될까요?', R`a = [1, 2]
b = a
b.append(3)
print(a)`, ['[1, 2]', '[1, 2, 3]', '[3]', '오류'], 1, '~b = a~는 복사가 아니라 같은 리스트에 이름표를 하나 더 붙인 것입니다. 따로 쓰려면 ~a.copy()~입니다.', 1),
  Q('무엇이 출력될까요?', R`a = [10, 20, 30, 40]
print(a[1:3])`, ['[10, 20, 30]', '[20, 30]', '[20, 30, 40]', '[10, 20]'], 1, '문자열 자르기와 같습니다. 끝 번호는 빠집니다.', 1),
  K('공백으로 구분된 정수들을 입력받아 짝수만 모은 리스트를 출력하세요.', R`nums = input().split()
`, R`nums = input().split()
even = []
for n in nums:
    if int(n) % 2 == 0:
        even.append(int(n))
print(even)`, {cases: ['3 8 12 5', '1 3'], hint: '~split()~의 결과는 문자열입니다. ~int()~로 바꿔 검사하고 바꾼 값을 담으세요.'}),
]},
{id: 'dict', u: 4, t: '딕셔너리', s: [
  T('이름으로 찾기', '~{키: 값}~으로 짝을 지어 담습니다. 번호 대신 키로 꺼냅니다.', R`price = {"커피": 4500, "차": 4000}
print(price["커피"])
price["주스"] = 5000
price["차"] = 4200
print(price)`),
  T('없는 키 다루기', '없는 키를 ~[ ]~로 꺼내면 ~KeyError~입니다. ~get(키, 기본값)~은 오류 대신 기본값을 줍니다. ~items()~로 짝을 함께 꺼냅니다.', R`stock = {"펜": 3, "자": 0}
print(stock.get("풀", 0))
print("펜" in stock)
for name, n in stock.items():
    print(name, n)`),
  Q('무엇이 출력될까요?', R`d = {"a": 1}
d["a"] = 2
d["b"] = 3
print(len(d))`, ['1', '2', '3', '오류'], 1, '같은 키에 넣으면 값이 바뀔 뿐 늘어나지 않습니다. 키는 a와 b 두 개입니다.', 1),
  Q('~d.get("x", 0)~에서 x가 없으면?', '', ['KeyError', 'None', '0', '빈 문자열'], 2, '두 번째 값이 기본값입니다. 생략하면 ~None~입니다.'),
  K('공백으로 구분된 단어를 입력받아 단어별 개수를 센 딕셔너리를 출력하세요.', R`words = input().split()
count = {}
`, R`words = input().split()
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
print(count)`, {cases: ['배 감 배 귤 배', '감'], hint: '~count.get(w, 0) + 1~을 다시 ~count[w]~에 넣습니다.'}),
]},
{id: 'tupleset', u: 4, t: '튜플과 세트', s: [
  T('바꿀 수 없는 묶음', '튜플 ~( )~은 만든 뒤 바꿀 수 없습니다. 여러 변수에 한 번에 나눠 담을 수 있습니다.', R`point = (3, 5)
x, y = point
print(x, y)
x, y = y, x
print(x, y)`),
  T('중복 없는 묶음', '세트 ~{ }~는 같은 값을 하나만 가집니다. ~&~는 공통, ~|~는 합침입니다. 순서는 없습니다.', R`a = {1, 2, 2, 3}
b = {3, 4}
print(len(a))
print(a & b)
print(sorted(a | b))`),
  Q('무엇이 출력될까요?', R`print(len(set("banana")))`, ['6', '3', '2', '1'], 1, '중복을 없애면 b, a, n 세 글자입니다.', 1),
  Q('이름과 생년월일처럼 바뀌면 안 되는 짝을 담기 좋은 것은?', '', ['리스트', '튜플', '세트', '문자열'], 1, '튜플은 실수로 바꾸는 일을 막아 줍니다.'),
  K('~names~에서 중복을 없애고 가나다순으로 정렬한 리스트를 출력하세요.', R`names = ["민수", "가영", "민수", "다은", "가영"]
`, R`names = ["민수", "가영", "민수", "다은", "가영"]
print(sorted(set(names)))`, {need: [['set|not in|dict', 'set()으로 중복을 없애 보세요.']], hint: '~set()~으로 감싼 뒤 ~sorted()~로 감싸세요.'}),
]},
{id: 'func', u: 5, t: '함수 만들기', s: [
  T('코드에 이름 붙이기', '~def~로 만들고 이름 뒤에 괄호를 붙여 부릅니다. 만들기만 하면 실행되지 않습니다.', R`def greet(name):
    print(f"안녕하세요, {name}님")

greet("민수")
greet("가영")`),
  T('결과 돌려주기', '~return~은 값을 돌려주고 함수를 끝냅니다. 돌려받은 값은 변수에 담거나 계산에 쓸 수 있습니다.', R`def area(w, h):
    return w * h

a = area(3, 4)
print(a + area(2, 2))`),
  Q('무엇이 출력될까요?', R`def add(a, b):
    a + b

print(add(1, 2))`, ['3', 'None', '0', '오류'], 1, '~return~이 없으면 ~None~을 돌려줍니다. 계산만 하고 결과를 버린 셈입니다.', 1),
  Q('무엇이 출력될까요?', R`def f(x):
    return x * 2
    print("끝")

print(f(5))`, ['10', '끝과 10', '끝', '오류'], 0, '~return~ 다음 줄은 실행되지 않습니다.', 1),
  K('두 수 중 큰 수를 **돌려주는** 함수 ~bigger(a, b)~를 만드세요. ~max()~는 쓰지 마세요.', R`def bigger(a, b):
    `, R`def bigger(a, b):
    if a > b:
        return a
    return b`, {add: '\nprint(bigger(3, 9), bigger(7, 2), bigger(-1, -5), bigger(4, 4))', need: [['return', '값을 return으로 돌려주세요.'], ['^(?![\\s\\S]*max\\()', 'max() 없이 if로 만들어 보세요.']], hint: '채점할 때 앱이 함수를 여러 값으로 불러 봅니다. print는 필요 없습니다.'}),
]},
{id: 'func2', u: 5, t: '함수 더 알기', s: [
  T('기본값과 이름 지정', '매개변수에 기본값을 주면 생략할 수 있습니다. 부를 때 이름을 적으면 순서가 상관없고 읽기 쉽습니다.', R`def order(menu, count=1, ice=True):
    temp = "아이스" if ice else "따뜻한"
    return f"{temp} {menu} {count}잔"

print(order("커피"))
print(order("차", ice=False, count=2))`),
  T('함수 안의 변수', '함수 안에서 만든 변수는 밖에서 보이지 않습니다. 밖으로 보내려면 ~return~하세요.', R`x = 10
def change():
    x = 99
    return x

print(change())
print(x)`),
  Q('무엇이 출력될까요?', R`def power(n, p=2):
    return n ** p

print(power(3), power(2, 3))`, ['9 8', '6 6', '9 9', '오류'], 0, '첫 번째는 기본값 2로 3의 제곱, 두 번째는 2의 세제곱입니다.', 1),
  Q('무엇이 출력될까요?', R`n = 1
def f():
    n = 5
f()
print(n)`, ['5', '1', 'None', '오류'], 1, '함수 안의 ~n~은 이름만 같은 다른 변수입니다.', 1),
  K('금액과 할인율(%)을 받아 할인된 금액을 정수로 돌려주는 ~discount(price, rate=10)~을 만드세요.', R`def discount(price, rate):
    `, R`def discount(price, rate=10):
    return price * (100 - rate) // 100`, {add: '\nprint(int(discount(10000)), int(discount(20000, 25)), int(discount(price=5000, rate=0)))', need: [['return', '값을 return으로 돌려주세요.']], hint: '~price * (100 - rate) // 100~이면 정수로 계산됩니다. 기본값도 잊지 마세요.'}),
]},
{id: 'comp', u: 5, t: '한 줄로 만들기', s: [
  T('리스트 컴프리헨션', '골라 담기를 한 줄로 씁니다. ~[넣을 값 for 변수 in 묶음 if 조건]~ 순서입니다.', R`nums = [1, 2, 3, 4]
print([n * 10 for n in nums])
print([n for n in nums if n % 2 == 0])`),
  T('기준을 정해 정렬', '~sorted~의 ~key~에 기준을 줍니다. ~lambda~는 이름 없는 짧은 함수입니다.', R`people = [("민수", 30), ("가영", 25)]
print(sorted(people, key=lambda p: p[1]))
print(sorted([3, 1, 2], reverse=True))`),
  Q('무엇이 출력될까요?', R`print([len(w) for w in ["가", "나다", "라마바"]])`, ['[1, 2, 3]', '6', '["가", "나다"]', '[3, 2, 1]'], 0, '단어마다 길이를 구해 새 리스트를 만듭니다.', 1),
  Q('무엇이 출력될까요?', R`print([x for x in range(5) if x > 2])`, ['[3, 4]', '[2, 3, 4]', '[3, 4, 5]', '[0, 1]'], 0, '0부터 4까지 중 2보다 큰 수만 남습니다.', 1),
  K('~names~에서 세 글자 이상인 이름만 골라 길이가 긴 순서로 정렬한 리스트를 출력하세요.', R`names = ["김솔", "남궁민수", "이가영", "황보다은별"]
`, R`names = ["김솔", "남궁민수", "이가영", "황보다은별"]
print(sorted([n for n in names if len(n) >= 3], key=len, reverse=True))`, {need: [['len', 'len()으로 길이를 확인하세요.']], hint: '먼저 컴프리헨션으로 고르고, ~sorted(결과, key=len, reverse=True)~로 정렬합니다.'}),
]},
{id: 'errors', u: 6, t: '오류 읽고 처리하기', s: [
  T('오류는 아래부터 읽기', '마지막 줄에 **종류와 이유**, 그 위에 **몇 번째 줄**인지 나옵니다. 아래 코드를 일부러 실행해 보세요.', R`total = 100
count = 0
print(total / count)`),
  T('오류에 대비하기', '~try~ 안에서 오류가 나면 멈추지 않고 ~except~로 갑니다. 예상하는 오류 종류를 꼭 적으세요.', R`text = "열살"
try:
    age = int(text)
    print("나이", age)
except ValueError:
    print("숫자로 입력해 주세요")
print("계속 진행")`),
  Q('없는 변수를 썼을 때 나는 오류는?', '', ['ValueError', 'NameError', 'IndexError', 'KeyError'], 1, '대부분 오타이거나 만들기 전에 쓴 경우입니다.'),
  Q('무엇이 출력될까요?', R`try:
    print("A")
    int("x")
    print("B")
except ValueError:
    print("C")`, ['A, B, C', 'A, C', 'C', 'A, B'], 1, '오류가 난 줄에서 바로 ~except~로 넘어가므로 B는 건너뜁니다.'),
  K('두 정수를 입력받아 나눈 결과를 출력하세요. 0으로 나누면 ~나눌 수 없음~을, 숫자가 아니면 ~숫자 아님~을 출력합니다.', R`a = int(input())
b = int(input())
print(a / b)`, R`try:
    a = int(input())
    b = int(input())
    print(a / b)
except ZeroDivisionError:
    print("나눌 수 없음")
except ValueError:
    print("숫자 아님")`, {cases: ['10\n4', '3\n0', '5\n둘'], hint: '~except~를 두 개 이어 쓸 수 있습니다: ~ZeroDivisionError~와 ~ValueError~.'}),
]},
{id: 'modules', u: 6, t: '모듈 가져다 쓰기', s: [
  T('이미 만들어진 도구', '~import~로 파이썬에 들어 있는 모듈을 씁니다. 필요한 것만 ~from~으로 꺼낼 수도 있습니다.', R`import math
from random import randint

print(math.sqrt(16))
print(math.pi)
print(randint(1, 6))`),
  T('날짜 계산', '~datetime~으로 날짜끼리 빼면 며칠 차이인지 알 수 있습니다.', R`from datetime import date, timedelta

start = date(2027, 1, 1)
print(start + timedelta(days=100))
print((date(2027, 12, 25) - start).days)`),
  Q('~import math~ 다음에 제곱근을 구하는 올바른 방법은?', '', ['sqrt(9)', 'math.sqrt(9)', 'math(sqrt, 9)', 'import sqrt(9)'], 1, '~import math~로 가져오면 앞에 ~math.~을 붙여야 합니다.'),
  Q('내 파일 이름으로 쓰면 안 되는 것은?', '', ['lesson03.py', 'my_game.py', 'random.py', 'homework.py'], 2, '~import random~을 하면 진짜 모듈 대신 내 파일을 불러오게 됩니다.'),
  K('~Counter~로 글자 수를 세어 가장 많이 나온 글자와 횟수를 ~a 3~ 형식으로 출력하세요.', R`from collections import Counter

text = input()
c = Counter(text)
`, R`from collections import Counter

text = input()
c = Counter(text)
ch, n = c.most_common(1)[0]
print(ch, n)`, {cases: ['banana', 'hello'], hint: '~c.most_common(1)~은 ~[("a", 3)]~ 같은 리스트입니다. 0번을 꺼내 두 변수로 나누세요.'}),
]},
{id: 'files', u: 6, t: '파일 읽고 쓰기', s: [
  T('쓰고 읽기', '~with open(...)~을 쓰면 끝날 때 자동으로 닫힙니다. ~"w"~는 새로 쓰기, ~"a"~는 덧붙이기, ~"r"~은 읽기입니다. 이 앱의 파일은 휴대폰에 남지 않는 임시 파일입니다.', R`with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("첫 줄\n")
    f.write("둘째 줄\n")

with open("memo.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`),
  Q('기존 내용을 지우지 않고 뒤에 추가하려면?', '', ['"r"', '"w"', '"a"', '"x"'], 2, '~"w"~는 여는 순간 기존 내용을 지웁니다. 추가는 append의 ~"a"~입니다.'),
  T('JSON으로 저장', '딕셔너리와 리스트는 ~json~ 모듈로 그대로 저장하고 불러올 수 있습니다.', R`import json

data = {"이름": "민수", "점수": [80, 95]}
text = json.dumps(data, ensure_ascii=False)
print(text)
back = json.loads(text)
print(back["점수"][1])`),
  Q('파일에서 읽은 줄 끝의 줄바꿈을 없애려면?', '', ['line.strip()', 'line.cut()', 'line.close()', 'line.end()'], 0, '~strip()~은 앞뒤 공백과 줄바꿈을 함께 없앱니다.'),
  K('~sales.txt~에 적힌 숫자를 모두 더해 출력하세요. 파일을 만드는 코드는 이미 있습니다.', R`with open("sales.txt", "w") as f:
    f.write("1200\n3400\n500\n")

`, R`with open("sales.txt", "w") as f:
    f.write("1200\n3400\n500\n")

total = 0
with open("sales.txt") as f:
    for line in f:
        total += int(line)
print(total)`, {need: [['open\\([\\s\\S]*open\\(', '파일을 다시 열어 읽어 보세요.']], hint: '읽은 줄은 문자열입니다. ~int(line)~으로 바꿔 더하세요.'}),
]},
{id: 'class', u: 7, t: '클래스 맛보기', s: [
  T('데이터와 기능을 한 묶음으로', '클래스는 설계도, 그것으로 만든 것이 객체입니다. ~__init__~은 만들 때 자동으로 실행되고, ~self~는 만들어진 그 객체 자신입니다.', R`class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

a = Account("민수")
a.deposit(5000)
print(a.owner, a.balance)`),
  Q('무엇이 출력될까요?', R`class Cat:
    def __init__(self, name):
        self.name = name

a = Cat("나비")
b = Cat("초코")
a.name = "보리"
print(b.name)`, ['나비', '초코', '보리', '오류'], 1, '객체마다 자기 값을 따로 가집니다. a를 바꿔도 b는 그대로입니다.', 1),
  Q('메서드의 첫 번째 매개변수 ~self~는 무엇일까요?', '', ['클래스 이름', '메서드를 부른 객체', '항상 None', '반환값'], 1, '~a.deposit(5000)~을 부르면 ~self~는 ~a~입니다. 직접 넘기지 않아도 됩니다.'),
  K('~Counter~ 클래스를 완성하세요. ~up()~은 1 늘리고, ~reset()~은 0으로 되돌립니다. 값은 ~self.n~입니다.', R`class Counter:
    def __init__(self):
        self.n = 0
`, R`class Counter:
    def __init__(self):
        self.n = 0

    def up(self):
        self.n += 1

    def reset(self):
        self.n = 0`, {add: '\n_c = Counter()\n_c.up()\n_c.up()\nprint(_c.n)\n_c.reset()\nprint(_c.n)\n_c.up()\nprint(_c.n)', hint: '메서드는 ~__init__~과 같은 깊이로 들여쓰고, 첫 매개변수로 ~self~를 받습니다.'}),
]},
{id: 'project', u: 7, t: '가계부 만들기', s: [
  T('지금까지 배운 것으로', '입력, 반복, 딕셔너리, 함수, 오류 처리를 모두 합칩니다. 먼저 한 줄을 해석하는 함수부터 만듭니다. 큰 문제는 작은 함수로 나누는 것이 요령입니다.', R`def parse(line):
    name, amount = line.split()
    return name, int(amount)

print(parse("식비 12000"))`),
  T('합계를 모으기', '함수가 잘 되면 반복문으로 여러 줄을 처리합니다. 입력값 칸을 고쳐 여러 번 실행해 보세요.', R`total = {}
while True:
    line = input()
    if line == "끝":
        break
    name, amount = line.split()
    total[name] = total.get(name, 0) + int(amount)
print(total)`, '식비 12000\n교통 1500\n식비 8000\n끝'),
  Q('"식비 만원"처럼 금액이 숫자가 아닌 줄이 들어오면 나는 오류는?', '', ['KeyError', 'ValueError', 'IndexError', 'NameError'], 1, '~int("만원")~은 ~ValueError~입니다. ~try~로 감싸면 그 줄만 건너뛸 수 있습니다.'),
  K('~끝~까지 입력받아 항목별 합계를 **금액이 큰 순서**로 ~식비: 20,000원~ 형식으로 출력하세요. 형식이 잘못된 줄은 건너뜁니다.', R`total = {}
while True:
    line = input()
    if line == "끝":
        break

`, R`total = {}
while True:
    line = input()
    if line == "끝":
        break
    try:
        name, amount = line.split()
        total[name] = total.get(name, 0) + int(amount)
    except ValueError:
        continue
for name, amount in sorted(total.items(), key=lambda p: p[1], reverse=True):
    print(f"{name}: {amount:,}원")`, {cases: ['교통 1500\n식비 12000\n식비 8000\n끝', '책 만원\n책 9000\n메모\n간식 15000\n끝'], hint: '~sorted(total.items(), key=lambda p: p[1], reverse=True)~로 정렬합니다. ~split()~ 결과가 두 개가 아니어도 ~ValueError~입니다.'}),
]},
];
