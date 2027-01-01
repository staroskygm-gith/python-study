// 강마다 연습 문제 3개(쉬움, 보통, 응용)와 단원별 실력 점검용 코딩 문제. 형식은 lessons.js의 K와 같습니다.
const LEVELS = ['쉬움', '보통', '응용'];
const has = (re, msg) => [re, msg], not = (re, msg) => [`^(?![\\s\\S]*${re})`, msg];

const PRACTICE = {
print: [
  K('변수 ~city~에 ~"부산"~을 넣고, 변수를 사용해 두 번 출력하세요.', R`city = `, R`city = "부산"
print(city)
print(city)`, {need: [has('print\\(\\s*city[\\s\\S]*print\\(\\s*city', '변수 city를 두 번 출력하세요.')], hint: '~print(city)~를 두 줄 쓰면 됩니다.'}),
  K('지금 가격을 ~old~에 옮겨 둔 다음 ~price~를 ~1800~으로 바꾸세요. ~old~와 ~price~를 차례로 한 줄씩 출력합니다.', R`price = 2000
`, R`price = 2000
old = price
price = 1800
print(old)
print(price)`, {need: [has('old\\s*=\\s*price', 'old에는 price를 그대로 넣어 보세요.')], hint: '~price~를 바꾸기 **전에** ~old = price~를 해야 합니다.'}),
  K('~a~와 ~b~에 든 값을 서로 바꾼 뒤 ~a~, ~b~ 순서로 한 줄씩 출력하세요. 글자를 다시 쓰지 말고 변수만 사용합니다.', R`a = "왼쪽"
b = "오른쪽"
`, R`a = "왼쪽"
b = "오른쪽"
temp = a
a = b
b = temp
print(a)
print(b)`, {need: [has('print\\(\\s*a\\s*\\)[\\s\\S]*print\\(\\s*b\\s*\\)', 'print(a), print(b) 순서로 출력하세요.'), not('(왼쪽|오른쪽)[\\s\\S]*\\1', '글자를 다시 쓰지 말고 변수로 바꿔 보세요.')], hint: '~a = b~를 먼저 하면 원래 a를 잃어버립니다. 세 번째 변수에 잠시 옮겨 두세요.'}),
],
types: [
  K('~n~의 자료형과 ~s~의 자료형을 ~type()~으로 차례로 출력하세요.', R`n = 3.0
s = "3.0"
`, R`n = 3.0
s = "3.0"
print(type(n))
print(type(s))`, {need: [has('type\\(', 'type()을 사용하세요.')], hint: '~print(type(n))~처럼 씁니다.'}),
  K('~"3.7"~이라는 문자열을 정수 ~3~으로 바꿔 출력하세요.', R`text = "3.7"
print(int(text))`, R`text = "3.7"
print(int(float(text)))`, {need: [has('float\\(', 'float()을 거쳐 바꿔 보세요.')], hint: '~int("3.7")~은 오류입니다. 먼저 ~float()~로 바꾸고, 그 결과를 ~int()~로 감싸세요.'}),
  K('~a~와 ~b~로 두 줄을 출력하세요. 첫 줄은 이어 붙인 ~1234~, 둘째 줄은 더한 ~46~입니다.', R`a = 12
b = "34"
`, R`a = 12
b = "34"
print(str(a) + b)
print(a + int(b))`, {need: [has('str\\(', '이어 붙이려면 a를 str()로 바꾸세요.'), has('int\\(', '더하려면 b를 int()로 바꾸세요.')], hint: '이어 붙일 때는 둘 다 문자열, 더할 때는 둘 다 숫자여야 합니다.'}),
],
fstring: [
  K('f-string으로 ~민수님은 30살입니다~를 출력하세요.', R`name = "민수"
age = 30
`, R`name = "민수"
age = 30
print(f"{name}님은 {age}살입니다")`, {need: [has('f["\']', 'f-string을 사용하세요.'), has('\\{\\s*name', '중괄호 안에 name을 넣으세요.')], hint: '따옴표 앞에 ~f~를 붙이고 변수를 ~{ }~로 감쌉니다.'}),
  K('~distance~를 소수 둘째 자리까지 나타내 ~거리: 12.35km~로 출력하세요.', R`distance = 12.3456
`, R`distance = 12.3456
print(f"거리: {distance:.2f}km")`, {need: [has(':\\.2f', ':.2f 형식을 사용해 보세요.')], hint: '중괄호 안에서 변수 이름 뒤에 ~:.2f~를 붙입니다.'}),
  K('세 과목의 합계와 평균을 ~합계 255점, 평균 85.0점~ 형식으로 출력하세요. 평균은 소수 첫째 자리까지입니다.', R`kor = 90
eng = 80
math = 85
`, R`kor = 90
eng = 80
math = 85
total = kor + eng + math
print(f"합계 {total}점, 평균 {total / 3:.1f}점")`, {need: [has('kor[\\s\\S]*\\+', '변수를 더해서 합계를 구하세요.'), has(':\\.1f', '평균에 :.1f 형식을 사용해 보세요.')], hint: '합계를 먼저 변수에 담으면 편합니다. 평균은 ~{total / 3:.1f}~입니다.'}),
],
ops: [
  K('~29~를 ~4~로 나눈 몫과 나머지를 차례로 한 줄씩 출력하세요.', R`a = 29
b = 4
`, R`a = 29
b = 4
print(a // b)
print(a % b)`, {need: [has('//', '//를 사용하세요.'), has('%', '%를 사용하세요.')], hint: '몫은 ~//~, 나머지는 ~%~입니다.'}),
  K('사탕 ~50~개를 ~7~명에게 똑같이 나눠 줍니다. ~한 명당 7개, 1개 남음~ 형식으로 출력하세요.', R`candy = 50
people = 7
`, R`candy = 50
people = 7
print(f"한 명당 {candy // people}개, {candy % people}개 남음")`, {need: [has('candy\\s*//\\s*people', '몫을 계산해서 넣으세요.'), has('candy\\s*%\\s*people', '나머지를 계산해서 넣으세요.')], hint: 'f-string 중괄호 안에 계산식을 바로 넣을 수 있습니다.'}),
  K('~7384~초를 ~2시간 3분 4초~ 형식으로 출력하세요.', R`seconds = 7384
`, R`seconds = 7384
h = seconds // 3600
m = seconds % 3600 // 60
s = seconds % 60
print(f"{h}시간 {m}분 {s}초")`, {need: [has('//', '//를 사용하세요.'), has('%', '%를 사용하세요.')], hint: '1시간은 3600초입니다. 시간을 뺀 나머지 ~seconds % 3600~을 다시 60으로 나누세요.'}),
],
input: [
  K('이름을 입력받아 ~안녕, 민수!~ 형식으로 출력하세요.', R`name = input()
`, R`name = input()
print(f"안녕, {name}!")`, {cases: ['민수', '가영'], hint: '입력받은 ~name~을 f-string에 넣으세요. 쉼표 뒤에 공백이 있습니다.'}),
  K('가로와 세로를 실수로 한 줄씩 입력받아 넓이를 소수 첫째 자리까지 출력하세요.', R`w = input()
h = input()
`, R`w = float(input())
h = float(input())
print(f"{w * h:.1f}")`, {cases: ['2.5\n4', '3\n1.25'], hint: '소수점이 있을 수 있으니 ~int()~ 대신 ~float()~로 바꿉니다.'}),
  K('물건값과 낸 돈을 한 줄씩 입력받아 거스름돈을 천 원짜리와 나머지로 나눠 ~천원 3장, 나머지 500원~ 형식으로 출력하세요.', R`price = int(input())
paid = int(input())
`, R`price = int(input())
paid = int(input())
change = paid - price
print(f"천원 {change // 1000}장, 나머지 {change % 1000}원")`, {cases: ['6500\n10000', '1200\n5000', '3000\n3000'], hint: '먼저 거스름돈을 구하고 1000으로 나눈 몫과 나머지를 쓰세요.'}),
],
strings: [
  K('단어를 입력받아 첫 글자와 마지막 글자를 한 줄씩 출력하세요.', R`word = input()
`, R`word = input()
print(word[0])
print(word[-1])`, {cases: ['python', '안녕하세요'], hint: '첫 글자는 ~[0]~, 마지막 글자는 ~[-1]~입니다.'}),
  K('~1,234,500원~ 같은 금액을 입력받아 정수로 바꾸고, 두 배 한 값을 출력하세요.', R`text = input()
`, R`text = input()
n = int(text.replace(",", "").replace("원", ""))
print(n * 2)`, {cases: ['1,234,500원', '800원'], hint: '~replace()~로 쉼표와 "원"을 빈 문자열로 바꾼 다음 ~int()~를 씁니다.'}),
  K('~19950807~처럼 여덟 자리 생년월일을 입력받아 ~1995년 08월 07일~ 형식으로 출력하세요.', R`birth = input()
`, R`birth = input()
print(f"{birth[:4]}년 {birth[4:6]}월 {birth[6:]}일")`, {cases: ['19950807', '20011231'], hint: '~birth[:4]~, ~birth[4:6]~, ~birth[6:]~로 자릅니다.'}),
],
compare: [
  K('정수를 입력받아 ~100~과 같으면 ~True~, 다르면 ~False~를 출력하세요. ~if~는 쓰지 않습니다.', R`n = int(input())
`, R`n = int(input())
print(n == 100)`, {cases: ['100', '99'], hint: '비교한 결과를 그대로 ~print()~에 넣습니다.'}),
  K('키를 입력받아 120 이상 190 이하이면 ~True~, 아니면 ~False~를 출력하세요. ~if~는 쓰지 않습니다.', R`height = int(input())
`, R`height = int(input())
print(120 <= height <= 190)`, {cases: ['120', '190', '119', '191'], hint: '~120 <= height <= 190~처럼 이어 쓸 수 있습니다.'}),
  K('연도를 입력받아 윤년이면 ~True~를 출력하세요. 4의 배수이면서 100의 배수가 아니거나, 400의 배수이면 윤년입니다. ~if~는 쓰지 않습니다.', R`year = int(input())
`, R`year = int(input())
print(year % 4 == 0 and year % 100 != 0 or year % 400 == 0)`, {cases: ['2024', '1900', '2000', '2027'], hint: '~(A and B) or C~ 모양입니다. 배수는 나머지가 0인지로 확인합니다.'}),
],
if: [
  K('정수를 입력받아 양수면 ~양수~, 음수면 ~음수~, 0이면 ~영~을 출력하세요.', R`n = int(input())
`, R`n = int(input())
if n > 0:
    print("양수")
elif n < 0:
    print("음수")
else:
    print("영")`, {cases: ['5', '-3', '0'], hint: '~if~, ~elif~, ~else~ 세 갈래입니다.'}),
  K('구매 금액을 입력받아 배송비를 더한 금액을 출력하세요. 30000원 이상이면 배송비가 없고, 아니면 3000원입니다.', R`price = int(input())
`, R`price = int(input())
if price < 30000:
    price += 3000
print(price)`, {cases: ['30000', '29900', '50000'], hint: '조건에 맞을 때만 ~price~에 3000을 더하고, 출력은 if 밖에서 한 번만 하세요.'}),
  K('서로 다른 세 정수를 한 줄씩 입력받아 가장 큰 수를 출력하세요. ~max()~는 쓰지 않습니다.', R`a = int(input())
b = int(input())
c = int(input())
`, R`a = int(input())
b = int(input())
c = int(input())
big = a
if b > big:
    big = b
if c > big:
    big = c
print(big)`, {cases: ['3\n9\n5', '8\n2\n1', '-5\n-9\n-1'], need: [not('max\\(', 'max() 없이 if로 풀어 보세요.')], hint: '첫 수를 가장 크다고 두고, 더 큰 수를 만나면 바꿉니다. 이때는 ~elif~가 아니라 ~if~ 두 개입니다.'}),
],
if2: [
  K('문장을 입력받아 ~파이썬~이 들어 있으면 ~찾음~, 없으면 ~없음~을 출력하세요.', R`text = input()
`, R`text = input()
if "파이썬" in text:
    print("찾음")
else:
    print("없음")`, {cases: ['나는 파이썬을 배운다', '나는 산책을 한다'], hint: '~if "파이썬" in text:~입니다.'}),
  K('비밀번호를 입력받아 8글자 이상이고 공백이 없으면 ~사용 가능~, 아니면 ~사용 불가~를 출력하세요.', R`pw = input()
`, R`pw = input()
if len(pw) >= 8 and " " not in pw:
    print("사용 가능")
else:
    print("사용 불가")`, {cases: ['abcd1234', 'abc123', 'abcd 12345'], hint: '길이는 ~len(pw)~, 공백이 없는지는 ~" " not in pw~로 확인합니다.'}),
  K('가위바위보입니다. 나와 상대가 낸 것을 한 줄씩 입력받아 내 기준으로 ~이김~, ~비김~, ~짐~을 출력하세요.', R`me = input()
you = input()
`, R`me = input()
you = input()
if me == you:
    print("비김")
elif (me == "가위" and you == "보") or (me == "바위" and you == "가위") or (me == "보" and you == "바위"):
    print("이김")
else:
    print("짐")`, {cases: ['가위\n보', '가위\n바위', '바위\n가위', '바위\n보', '보\n바위', '보\n가위', '보\n보'], hint: '비기는 경우를 먼저 처리하고, 이기는 세 경우를 ~or~로 묶으면 나머지는 모두 집니다.'}),
],
for: [
  K('정수 ~n~을 입력받아 ~n~부터 1까지 거꾸로 한 줄씩 출력하세요.', R`n = int(input())
`, R`n = int(input())
for i in range(n, 0, -1):
    print(i)`, {cases: ['5', '1'], need: [has('for|while', '반복문을 사용하세요.')], hint: '간격을 ~-1~로 줍니다. 끝 번호는 빠지므로 ~range(n, 0, -1)~입니다.'}),
  K('정수 ~n~을 입력받아 1부터 ~n~까지 중 **짝수의 합**을 출력하세요.', R`n = int(input())
`, R`n = int(input())
total = 0
for i in range(2, n + 1, 2):
    total += i
print(total)`, {cases: ['10', '7', '1'], need: [has('for|while', '반복문을 사용하세요.')], hint: '2부터 2씩 뛰거나, 모두 돌면서 짝수인지 확인합니다.'}),
  K('정수 ~n~을 입력받아 ~n~의 약수를 작은 것부터 출력하고, 마지막 줄에 ~약수 4개~ 형식으로 개수를 출력하세요.', R`n = int(input())
`, R`n = int(input())
count = 0
for i in range(1, n + 1):
    if n % i == 0:
        print(i)
        count += 1
print(f"약수 {count}개")`, {cases: ['6', '7', '12', '1'], hint: '1부터 n까지 나눠 보고 나머지가 0이면 약수입니다. 개수는 누적 변수로 셉니다.'}),
],
while: [
  K('저금통에 매일 700원을 넣습니다. 목표 금액을 입력받아 며칠 만에 목표 **이상**이 되는지 ~while~로 구해 출력하세요.', R`goal = int(input())
money = 0
day = 0
`, R`goal = int(input())
money = 0
day = 0
while money < goal:
    money += 700
    day += 1
print(day)`, {cases: ['2100', '5000', '1'], need: [has('while', 'while을 사용하세요.')], hint: '~money < goal~인 동안 돈과 날짜를 함께 늘립니다.'}),
  K('비밀번호 ~1234~가 입력될 때까지 계속 입력받으세요. 틀릴 때마다 ~다시~를, 맞으면 ~열림~을 출력하고 끝냅니다.', R`while True:
    pw = input()
    break
`, R`while True:
    pw = input()
    if pw == "1234":
        print("열림")
        break
    print("다시")`, {cases: ['1111\n0000\n1234', '1234'], hint: '맞았을 때만 ~break~합니다. ~input()~의 결과는 문자열이므로 ~"1234"~와 비교하세요.'}),
  K('양의 정수를 입력받아 각 자리 숫자의 합을 출력하세요. 문자열로 바꾸지 말고 ~%~와 ~//~를 쓰세요.', R`n = int(input())
`, R`n = int(input())
total = 0
while n > 0:
    total += n % 10
    n //= 10
print(total)`, {cases: ['1234', '9', '5050'], need: [has('%', '%로 마지막 자리를 구하세요.'), has('//', '//로 마지막 자리를 떼어 내세요.')], hint: '~n % 10~은 마지막 자리, ~n // 10~은 마지막 자리를 뺀 나머지입니다.'}),
],
loops2: [
  K('정수 ~n~을 입력받아 별을 1개부터 ~n~개까지 한 줄씩 늘려 출력하세요.', R`n = int(input())
`, R`n = int(input())
for i in range(1, n + 1):
    print("*" * i)`, {cases: ['4', '1'], need: [has('for|while', '반복문을 사용하세요.')], hint: '문자열에 수를 곱하면 반복됩니다. ~"*" * 3~은 ~***~입니다.'}),
  K('영어 단어를 입력받아 모음 ~a e i o u~가 모두 몇 번 나오는지 출력하세요.', R`word = input()
`, R`word = input()
count = 0
for ch in word:
    if ch in "aeiou":
        count += 1
print(count)`, {cases: ['education', 'rhythm', 'banana'], hint: '글자를 하나씩 꺼내 ~ch in "aeiou"~인지 확인합니다.'}),
  K('정수 ~n~을 입력받아 2부터 ~n~까지의 소수를 한 줄씩 출력하세요. 소수는 1과 자기 자신으로만 나누어떨어지는 수입니다.', R`n = int(input())
`, R`n = int(input())
for i in range(2, n + 1):
    prime = True
    for j in range(2, i):
        if i % j == 0:
            prime = False
            break
    if prime:
        print(i)`, {cases: ['20', '2', '11'], need: [has('for|while', '반복문을 사용하세요.')], hint: '안쪽 반복에서 2부터 ~i - 1~까지 나눠 봅니다. 나누어떨어진 적이 있는지 ~True~/~False~ 변수로 기억하세요.'}),
],
list: [
  K('~fruits~ 맨 뒤에 ~"귤"~을 추가하고 ~"배"~를 뺀 뒤 리스트를 출력하세요.', R`fruits = ["사과", "배", "감"]
`, R`fruits = ["사과", "배", "감"]
fruits.append("귤")
fruits.remove("배")
print(fruits)`, {need: [has('append|insert|\\+', 'append()로 추가하세요.'), has('remove|pop|del', 'remove()로 빼세요.')], hint: '~append("귤")~, ~remove("배")~입니다.'}),
  K('~temps~에서 가장 높은 기온과 가장 낮은 기온의 차이를 출력하세요.', R`temps = [18, 25, 21, 30, 16]
`, R`temps = [18, 25, 21, 30, 16]
print(max(temps) - min(temps))`, {need: [has('temps[\\s\\S]*temps', 'temps를 사용해서 계산하세요.')], hint: '~max()~에서 ~min()~을 뺍니다.'}),
  K('~scores~에서 최고점 하나와 최저점 하나를 뺀 나머지의 평균을 소수 첫째 자리까지 출력하세요.', R`scores = [8, 10, 6, 9, 7, 9, 9]
`, R`scores = [8, 10, 6, 9, 7, 9, 9]
scores.sort()
rest = scores[1:-1]
print(f"{sum(rest) / len(rest):.1f}")`, {need: [has('scores[\\s\\S]*scores', 'scores를 사용해서 계산하세요.'), has('sum|for', '합을 계산하세요.')], hint: '정렬하면 최저점이 맨 앞, 최고점이 맨 뒤에 옵니다. ~[1:-1]~로 양 끝을 떼어 내세요.'}),
],
list2: [
  K('~names~를 ~1. 민수~ 형식으로 번호를 붙여 한 줄씩 출력하세요.', R`names = ["민수", "가영", "다은"]
`, R`names = ["민수", "가영", "다은"]
for i, name in enumerate(names, 1):
    print(f"{i}. {name}")`, {need: [has('for|while', '반복문을 사용하세요.')], hint: '~enumerate(names, 1)~은 1부터 번호를 붙여 줍니다.'}),
  K('공백으로 구분된 정수들을 입력받아 평균보다 **큰** 수만 모은 리스트를 출력하세요.', R`nums = input().split()
`, R`nums = []
for x in input().split():
    nums.append(int(x))
avg = sum(nums) / len(nums)
big = []
for n in nums:
    if n > avg:
        big.append(n)
print(big)`, {cases: ['10 20 30 40', '5 5 5', '1 2 9'], hint: '먼저 모두 정수로 바꾼 리스트를 만들고, 평균을 구한 뒤 한 번 더 돌며 고릅니다.'}),
  K('공백으로 구분된 정수들을 입력받아, 첫 번째 수부터 차례로 더한 **누적 합** 리스트를 출력하세요. ~1 2 3~이면 ~[1, 3, 6]~입니다.', R`nums = input().split()
`, R`nums = input().split()
total = 0
result = []
for n in nums:
    total += int(n)
    result.append(total)
print(result)`, {cases: ['1 2 3', '5 -2 10 1', '7'], hint: '합계를 누적하면서 그때그때의 합계를 결과 리스트에 ~append~합니다.'}),
],
dict: [
  K('~menu~에 ~"라떼"~를 ~5000~으로 추가하고, ~"커피"~를 ~4800~으로 바꾼 뒤 출력하세요.', R`menu = {"커피": 4500, "차": 4000}
`, R`menu = {"커피": 4500, "차": 4000}
menu["라떼"] = 5000
menu["커피"] = 4800
print(menu)`, {need: [has('menu\\[', 'menu["이름"] = 값으로 바꿔 보세요.')], hint: '추가와 변경 모두 ~menu["이름"] = 값~입니다.'}),
  K('주문할 메뉴를 공백으로 구분해 입력받아 총액을 출력하세요. ~price~에 없는 메뉴는 0원으로 계산합니다.', R`price = {"김밥": 3500, "라면": 4000, "만두": 4500}
`, R`price = {"김밥": 3500, "라면": 4000, "만두": 4500}
total = 0
for m in input().split():
    total += price.get(m, 0)
print(total)`, {cases: ['김밥 라면', '만두 피자 만두', '피자'], hint: '~price.get(m, 0)~을 쓰면 없는 메뉴에서 오류가 나지 않습니다.'}),
  K('투표 결과를 공백으로 구분해 입력받아, 가장 많이 나온 이름과 표수를 ~민수 3표~ 형식으로 출력하세요. 동점은 없습니다.', R`votes = input().split()
`, R`votes = input().split()
count = {}
for v in votes:
    count[v] = count.get(v, 0) + 1
best = ""
most = 0
for name, n in count.items():
    if n > most:
        best = name
        most = n
print(f"{best} {most}표")`, {cases: ['민수 가영 민수 다은 민수', '가영 가영 다은', '다은'], hint: '먼저 이름별로 센 다음, ~items()~로 돌면서 가장 큰 값을 찾습니다.'}),
],
tupleset: [
  K('튜플 ~point~를 ~x~와 ~y~에 나눠 담고, 두 수의 합을 출력하세요.', R`point = (7, 12)
`, R`point = (7, 12)
x, y = point
print(x + y)`, {need: [has('x\\s*,\\s*y\\s*=', 'x, y = point처럼 한 번에 나눠 담아 보세요.')], hint: '왼쪽에 변수를 쉼표로 나란히 씁니다.'}),
  K('두 사람의 취미를 공백으로 구분해 한 줄씩 입력받아, 둘 다 가진 취미를 가나다순 리스트로 출력하세요.', R`a = input().split()
b = input().split()
`, R`a = input().split()
b = input().split()
print(sorted(set(a) & set(b)))`, {cases: ['독서 등산 요리\n요리 게임 독서', '독서\n게임'], hint: '~set()~으로 바꾸면 ~&~로 공통을 구할 수 있습니다. 순서는 ~sorted()~로 정합니다.'}),
  K('공백으로 구분된 단어를 입력받아 중복을 없애되, **처음 나온 순서**를 지킨 리스트를 출력하세요.', R`words = input().split()
`, R`words = input().split()
seen = set()
result = []
for w in words:
    if w not in seen:
        seen.add(w)
        result.append(w)
print(result)`, {cases: ['배 감 배 귤 감 사과', '감 감 감'], hint: '세트는 순서를 지키지 않습니다. 반복하면서 결과에 아직 없는 단어만 담으세요. 세트에는 ~add()~로 넣습니다.'}),
],
func: [
  K('정수를 받아 제곱을 돌려주는 함수 ~square(n)~을 만드세요.', R`def square(n):
    `, R`def square(n):
    return n * n`, {add: '\nprint(square(3), square(-4), square(0))', need: [has('return', 'return으로 돌려주세요.')], hint: '출력이 아니라 ~return~입니다.'}),
  K('짝수면 ~True~, 홀수면 ~False~를 돌려주는 함수 ~is_even(n)~을 만드세요.', R`def is_even(n):
    `, R`def is_even(n):
    return n % 2 == 0`, {add: '\nprint(is_even(4), is_even(7), is_even(0))', need: [has('return', 'return으로 돌려주세요.')], hint: '비교 결과가 이미 ~True~나 ~False~이므로 그대로 돌려주면 됩니다.'}),
  K('숫자 리스트를 받아 평균을 돌려주는 함수 ~average(nums)~를 만드세요. 빈 리스트를 받으면 ~0~을 돌려줍니다.', R`def average(nums):
    `, R`def average(nums):
    if len(nums) == 0:
        return 0
    return sum(nums) / len(nums)`, {add: '\nprint(average([1, 2, 6]), average([]), average([5]))', need: [has('return', 'return으로 돌려주세요.')], hint: '빈 리스트는 0으로 나누게 됩니다. 함수 첫머리에서 먼저 확인하고 바로 ~return 0~하세요.'}),
],
func2: [
  K('이름과 인사말을 받아 ~안녕, 민수~ 형식으로 돌려주는 ~greet(name, word)~를 만드세요. ~word~를 생략하면 ~"안녕"~입니다.', R`def greet(name, word):
    return f"{word}, {name}"`, R`def greet(name, word="안녕"):
    return f"{word}, {name}"`, {add: '\nprint(greet("민수"))\nprint(greet("가영", "반가워"))\nprint(greet(word="잘 가", name="다은"))', hint: '매개변수에 ~word="안녕"~처럼 기본값을 적습니다.'}),
  K('숫자 리스트를 받아 최솟값과 최댓값을 **함께** 돌려주는 ~min_max(nums)~를 만드세요.', R`def min_max(nums):
    `, R`def min_max(nums):
    return min(nums), max(nums)`, {add: '\nlow, high = min_max([4, 9, 1, 7])\nprint(low, high)\nlow, high = min_max([5])\nprint(low, high)', need: [has('return', 'return으로 돌려주세요.')], hint: '~return 값1, 값2~로 쓰면 튜플로 묶여 나갑니다.'}),
  K('함수 두 개를 만드세요. ~is_prime(n)~은 소수인지 돌려주고, ~count_primes(limit)~은 ~is_prime~을 이용해 2부터 ~limit~까지 소수의 개수를 돌려줍니다.', R`def is_prime(n):
    

def count_primes(limit):
    `, R`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

def count_primes(limit):
    count = 0
    for n in range(2, limit + 1):
        if is_prime(n):
            count += 1
    return count`, {add: '\nprint(is_prime(1), is_prime(2), is_prime(9), is_prime(13))\nprint(count_primes(10), count_primes(30), count_primes(2))', need: [has('is_prime\\([\\s\\S]*is_prime\\(', 'count_primes 안에서 is_prime을 불러 보세요.')], hint: '나누어떨어지는 순간 ~return False~, 끝까지 없으면 반복문 **밖**에서 ~return True~입니다.'}),
],
comp: [
  K('컴프리헨션으로 1부터 10까지의 제곱이 든 리스트를 만들어 출력하세요.', R`result = []
print(result)`, R`result = [n * n for n in range(1, 11)]
print(result)`, {need: [has('\\[[^\\]]*\\bfor\\b', '대괄호 안에 for를 쓰는 컴프리헨션으로 만들어 보세요.')], hint: '~[n * n for n in range(1, 11)]~입니다.'}),
  K('공백으로 구분된 정수들을 입력받아, 음수만 0으로 바꾼 리스트를 출력하세요.', R`nums = [int(x) for x in input().split()]
print(nums)`, R`nums = [int(x) for x in input().split()]
print([max(n, 0) for n in nums])`, {cases: ['3 -1 5 -7', '-2', '4 0'], hint: '~max(n, 0)~은 음수일 때 0이 됩니다. ~[0 if n < 0 else n for n in nums]~도 좋습니다.'}),
  K('~items~에서 재고가 1개 이상인 상품의 이름만, 가격이 **싼 순서**로 담은 리스트를 출력하세요. 각 튜플은 이름, 가격, 재고입니다.', R`items = [("펜", 1500, 3), ("노트", 3000, 0), ("자", 800, 5), ("가위", 2500, 1)]
`, R`items = [("펜", 1500, 3), ("노트", 3000, 0), ("자", 800, 5), ("가위", 2500, 1)]
alive = [p for p in items if p[2] >= 1]
alive = sorted(alive, key=lambda p: p[1])
print([p[0] for p in alive])`, {need: [has('sort', 'sorted()나 sort()를 사용하세요.'), has('items[\\s\\S]*items', 'items를 사용해서 구하세요.')], hint: '고르기, 정렬하기, 이름만 꺼내기 세 단계로 나누세요.'}),
],
errors: [
  K('입력받은 값을 정수로 바꿔 출력하세요. 바꿀 수 없으면 ~0~을 출력합니다.', R`text = input()
print(int(text))`, R`text = input()
try:
    print(int(text))
except ValueError:
    print(0)`, {cases: ['42', '사십이', '3.5'], need: [has('except', 'try와 except를 사용하세요.')], hint: '~int()~ 줄을 ~try~ 안에 넣고 ~except ValueError:~에서 0을 출력합니다.'}),
  K('공백으로 구분된 값들을 입력받아 정수로 바꿀 수 있는 것만 더해 출력하세요.', R`parts = input().split()
`, R`parts = input().split()
total = 0
for p in parts:
    try:
        total += int(p)
    except ValueError:
        continue
print(total)`, {cases: ['10 사과 20 3.5 -5', '가 나', '7'], need: [has('except', 'try와 except를 사용하세요.')], hint: '~try~를 반복문 **안**에 두어야 하나가 실패해도 다음 값으로 넘어갑니다.'}),
  K('함수 ~safe_get(items, index)~를 만드세요. 그 번호의 값을 돌려주고, 번호가 없으면 ~"없음"~, 번호가 정수가 아니면 ~"번호 오류"~를 돌려줍니다.', R`def safe_get(items, index):
    return items[index]`, R`def safe_get(items, index):
    try:
        return items[index]
    except IndexError:
        return "없음"
    except TypeError:
        return "번호 오류"`, {add: '\nprint(safe_get(["가", "나"], 1))\nprint(safe_get(["가", "나"], 5))\nprint(safe_get(["가", "나"], "1"))', need: [has('except', 'try와 except를 사용하세요.')], hint: '없는 번호는 ~IndexError~, 문자열을 번호로 쓰면 ~TypeError~입니다.'}),
],
modules: [
  K('~math~ 모듈로 반지름을 입력받아 원의 넓이를 소수 둘째 자리까지 출력하세요. 넓이는 파이 곱하기 반지름의 제곱입니다.', R`r = float(input())
`, R`import math

r = float(input())
print(f"{math.pi * r ** 2:.2f}")`, {cases: ['3', '1.5'], need: [has('pi', 'math 모듈의 pi를 사용하세요.')], hint: '~math.pi * r ** 2~입니다. ~import math~를 잊지 마세요.'}),
  K('연, 월, 일을 공백으로 구분해 입력받아 그날부터 100일 뒤 날짜를 ~2027-04-11~ 형식으로 출력하세요.', R`from datetime import date, timedelta

`, R`from datetime import date, timedelta

y, m, d = input().split()
print(date(int(y), int(m), int(d)) + timedelta(days=100))`, {cases: ['2027 1 1', '2028 2 1'], hint: '~split()~한 세 값을 ~int()~로 바꿔 ~date()~에 넣습니다. 날짜를 출력하면 이 형식이 됩니다.'}),
  K('문장을 입력받아 가장 많이 나온 단어 2개를 ~감: 3~ 형식으로 많은 순서대로 한 줄씩 출력하세요. ~Counter~를 사용합니다.', R`from collections import Counter

words = input().split()
`, R`from collections import Counter

words = input().split()
for w, n in Counter(words).most_common(2):
    print(f"{w}: {n}")`, {cases: ['감 배 감 귤 배 감', '가 나 나'], need: [has('Counter\\(', 'Counter를 사용하세요.')], hint: '~most_common(2)~는 짝 두 개가 든 리스트입니다. ~for w, n in~으로 나눠 꺼내세요.'}),
],
files: [
  K('~hello.txt~ 파일에 ~안녕 파일~을 쓰고, 다시 열어 내용을 출력하세요.', R`with open("hello.txt", "w", encoding="utf-8") as f:
    pass
`, R`with open("hello.txt", "w", encoding="utf-8") as f:
    f.write("안녕 파일")

with open("hello.txt", encoding="utf-8") as f:
    print(f.read())`, {need: [has('open\\([\\s\\S]*open\\(', '쓴 다음 다시 열어서 읽으세요.'), has('\\.write\\(', 'f.write()로 쓰세요.')], hint: '쓸 때는 ~"w"~로 열어 ~f.write()~, 읽을 때는 다시 열어 ~f.read()~입니다.'}),
  K('~log.txt~에서 ~ERROR~가 들어 있는 줄만 출력하고, 마지막에 그 줄 수를 출력하세요.', R`with open("log.txt", "w") as f:
    f.write("INFO start\nERROR disk\nINFO run\nERROR net\n")

`, R`with open("log.txt", "w") as f:
    f.write("INFO start\nERROR disk\nINFO run\nERROR net\n")

count = 0
with open("log.txt") as f:
    for line in f:
        if "ERROR" in line:
            print(line.strip())
            count += 1
print(count)`, {need: [has('open\\([\\s\\S]*open\\(', '파일을 다시 열어 읽으세요.')], hint: '한 줄씩 꺼내 ~"ERROR" in line~을 확인합니다. 출력할 때 ~strip()~으로 줄바꿈을 없애세요.'}),
  K('~people.csv~를 읽어 나이가 30 이상인 사람의 이름만 모은 리스트를 출력하세요. 첫 줄은 제목입니다.', R`with open("people.csv", "w", encoding="utf-8") as f:
    f.write("이름,나이\n민수,30\n가영,25\n다은,41\n")

`, R`with open("people.csv", "w", encoding="utf-8") as f:
    f.write("이름,나이\n민수,30\n가영,25\n다은,41\n")

result = []
with open("people.csv", encoding="utf-8") as f:
    lines = f.read().split("\n")
for line in lines[1:]:
    if line:
        name, age = line.split(",")
        if int(age) >= 30:
            result.append(name)
print(result)`, {need: [has('open\\([\\s\\S]*open\\(', '파일을 다시 열어 읽으세요.'), has('split', 'split(",")으로 나눠 보세요.')], hint: '첫 줄을 건너뛰고, 각 줄을 ~split(",")~으로 나눕니다. 마지막의 빈 줄도 조심하세요.'}),
],
class: [
  K('~Dog~ 클래스에 ~bark()~ 메서드를 추가하세요. ~초코: 멍멍~ 형식의 문자열을 돌려줍니다.', R`class Dog:
    def __init__(self, name):
        self.name = name
`, R`class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return f"{self.name}: 멍멍"`, {add: '\nprint(Dog("초코").bark())\nprint(Dog("보리").bark())', need: [has('return', 'return으로 돌려주세요.')], hint: '메서드 안에서 이름은 ~self.name~으로 꺼냅니다.'}),
  K('~Rectangle(w, h)~ 클래스를 만드세요. ~area()~는 넓이를, ~is_square()~는 정사각형인지를 돌려줍니다.', R`class Rectangle:
    `, R`class Rectangle:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

    def is_square(self):
        return self.w == self.h`, {add: '\n_a = Rectangle(3, 4)\n_b = Rectangle(5, 5)\nprint(_a.area(), _a.is_square())\nprint(_b.area(), _b.is_square())', hint: '~__init__~에서 받은 값을 ~self.w~, ~self.h~에 저장해 두어야 다른 메서드에서 쓸 수 있습니다.'}),
  K('~Account~ 클래스를 완성하세요. ~deposit(n)~은 입금, ~withdraw(n)~은 출금입니다. 출금은 잔액이 충분하면 빼고 ~True~를, 부족하면 그대로 두고 ~False~를 돌려줍니다. 잔액은 ~self.balance~입니다.', R`class Account:
    def __init__(self):
        self.balance = 0
`, R`class Account:
    def __init__(self):
        self.balance = 0

    def deposit(self, n):
        self.balance += n

    def withdraw(self, n):
        if n > self.balance:
            return False
        self.balance -= n
        return True`, {add: '\n_a = Account()\n_a.deposit(5000)\nprint(_a.withdraw(7000), _a.balance)\nprint(_a.withdraw(5000), _a.balance)\n_b = Account()\nprint(_b.balance)', hint: '부족한 경우를 먼저 확인해 ~return False~하면 나머지가 단순해집니다.'}),
],
project: [
  K('할 일을 ~끝~까지 한 줄씩 입력받아 ~1. 운동~ 형식으로 번호를 붙여 출력하세요. 하나도 없으면 ~할 일 없음~을 출력합니다.', R`todos = []
`, R`todos = []
while True:
    line = input()
    if line == "끝":
        break
    todos.append(line)
if not todos:
    print("할 일 없음")
for i, t in enumerate(todos, 1):
    print(f"{i}. {t}")`, {cases: ['운동\n장보기\n끝', '끝'], hint: '입력을 모두 모은 다음 출력하세요. 빈 리스트는 거짓으로 취급됩니다.'}),
  K('숫자 맞히기 게임입니다. 첫 줄은 정답이고, 다음 줄부터 추측입니다. 추측이 작으면 ~더 크게~, 크면 ~더 작게~, 맞으면 ~정답! 3번~ 형식으로 시도 횟수를 출력하고 끝냅니다. 숫자가 아닌 추측은 ~숫자만~을 출력하고 횟수에 넣지 않습니다.', R`answer = int(input())
count = 0
`, R`answer = int(input())
count = 0
while True:
    try:
        guess = int(input())
    except ValueError:
        print("숫자만")
        continue
    count += 1
    if guess < answer:
        print("더 크게")
    elif guess > answer:
        print("더 작게")
    else:
        print(f"정답! {count}번")
        break`, {cases: ['37\n50\n25\n37', '5\n셋\n5', '9\n9'], hint: '~int(input())~만 ~try~에 넣고, 실패하면 ~continue~로 횟수를 늘리지 않고 돌아갑니다.'}),
  K('성적표를 만드세요. ~이름 점수~를 ~끝~까지 입력받습니다. 같은 이름이 여러 번 나오면 평균을 냅니다. ~민수: 85.0 (B)~ 형식으로 **평균이 높은 순서**로 출력하세요. 90 이상 A, 80 이상 B, 나머지는 C입니다.', R`def grade(avg):
    

scores = {}
`, R`def grade(avg):
    if avg >= 90:
        return "A"
    if avg >= 80:
        return "B"
    return "C"

scores = {}
while True:
    line = input()
    if line == "끝":
        break
    name, score = line.split()
    if name not in scores:
        scores[name] = []
    scores[name].append(int(score))

result = [(name, sum(s) / len(s)) for name, s in scores.items()]
for name, avg in sorted(result, key=lambda p: p[1], reverse=True):
    print(f"{name}: {avg:.1f} ({grade(avg)})")`, {cases: ['민수 80\n가영 95\n민수 90\n다은 70\n끝', '가영 79\n가영 80\n민수 90\n끝'], hint: '딕셔너리의 값으로 **리스트**를 담으세요. 이름마다 점수를 모은 뒤 평균을 계산하고, 마지막에 정렬합니다.'}),
],
};

// 단원별 실력 점검의 코딩 문제 2개씩. l: 관련 강의
const EXAMS = [
[
  K('~item~, ~price~, ~count~를 사용해 ~노트 3권: 7,500원~을 출력하세요.', R`item = "노트"
price = 2500
count = 3
`, R`item = "노트"
price = 2500
count = 3
print(f"{item} {count}권: {price * count:,}원")`, {l: ['fstring', 'print'], need: [has('price\\s*\\*\\s*count|count\\s*\\*\\s*price', '금액은 변수로 계산해야 합니다.')]}),
  K('문자열로 된 두 값을 실수로 바꿔 더하고, 결과를 소수 첫째 자리까지 출력하세요.', R`a = "1.25"
b = "3.5"
`, R`a = "1.25"
b = "3.5"
print(f"{float(a) + float(b):.1f}")`, {l: ['types', 'fstring'], need: [has('float\\(', 'float()로 바꿔야 합니다.')]}),
],
[
  K('초를 입력받아 ~2분 5초~ 형식으로 출력하세요.', R`sec = input()
`, R`sec = int(input())
print(f"{sec // 60}분 {sec % 60}초")`, {l: ['ops', 'input'], cases: ['125', '59', '600']}),
  K('~홍길동 010-1234-5678~처럼 이름과 전화번호를 한 줄로 입력받아, 이름과 번호 뒤 네 자리를 ~홍길동(5678)~ 형식으로 출력하세요.', R`line = input()
`, R`line = input()
name = line.split()[0]
print(f"{name}({line[-4:]})")`, {l: ['strings', 'input'], cases: ['홍길동 010-1234-5678', '이가영 010-9876-0001']}),
],
[
  K('기온을 입력받아 28 이상이면 ~더움~, 10 이하이면 ~추움~, 그 사이면 ~적당~을 출력하세요.', R`t = int(input())
`, R`t = int(input())
if t >= 28:
    print("더움")
elif t <= 10:
    print("추움")
else:
    print("적당")`, {l: ['if', 'compare'], cases: ['28', '27', '10', '11', '-3']}),
  K('아이디와 나이를 한 줄씩 입력받습니다. 아이디가 비어 있지 않은 4글자 이상이고 ~@~가 없으며, 나이가 14 이상이면 ~가입~, 아니면 ~거절~을 출력하세요.', R`user = input()
age = int(input())
`, R`user = input()
age = int(input())
if len(user) >= 4 and "@" not in user and age >= 14:
    print("가입")
else:
    print("거절")`, {l: ['if2', 'compare'], cases: ['minsu\n14', 'kim\n30', 'min@su\n30', 'minsu\n13']}),
],
[
  K('정수 두 개를 한 줄씩 입력받아, 작은 수부터 큰 수까지(둘 다 포함) 모두 더한 값을 출력하세요. 첫 수가 항상 더 작거나 같습니다.', R`a = int(input())
b = int(input())
`, R`a = int(input())
b = int(input())
total = 0
for i in range(a, b + 1):
    total += i
print(total)`, {l: ['for'], cases: ['1\n10', '5\n7', '4\n4']}),
  K('정수를 ~0~이 나올 때까지 한 줄씩 입력받아, 그중 **양수의 개수**를 출력하세요. 0은 세지 않습니다.', R`count = 0
`, R`count = 0
while True:
    n = int(input())
    if n == 0:
        break
    if n > 0:
        count += 1
print(count)`, {l: ['while', 'loops2'], cases: ['3\n-1\n5\n0', '0', '-2\n-3\n0']}),
],
[
  K('공백으로 구분된 정수들을 입력받아, 중복을 없애고 **큰 수부터** 정렬한 리스트를 출력하세요.', R`nums = input().split()
`, R`nums = set()
for x in input().split():
    nums.add(int(x))
result = sorted(nums)
print(result[::-1])`, {l: ['list', 'list2', 'tupleset'], cases: ['3 1 10 3 2', '5 5']}),
  K('~사과 3~처럼 이름과 수량을 ~끝~까지 한 줄씩 입력받아 같은 이름은 합치고, ~total~ 딕셔너리를 출력하세요.', R`total = {}
`, R`total = {}
while True:
    line = input()
    if line == "끝":
        break
    name, n = line.split()
    total[name] = total.get(name, 0) + int(n)
print(total)`, {l: ['dict'], cases: ['사과 3\n배 1\n사과 2\n끝', '감 5\n끝']}),
],
[
  K('함수 ~clamp(n, low=0, high=100)~을 만드세요. ~n~이 ~low~보다 작으면 ~low~를, ~high~보다 크면 ~high~를, 아니면 ~n~을 돌려줍니다.', R``, R`def clamp(n, low=0, high=100):
    if n < low:
        return low
    if n > high:
        return high
    return n`, {l: ['func', 'func2'], add: '\nprint(clamp(50), clamp(-5), clamp(130))\nprint(clamp(7, high=5), clamp(1, 3, 9))'}),
  K('이름과 점수가 든 튜플 리스트를 받아, 60점 이상인 사람의 이름을 **점수가 높은 순서**로 담은 리스트를 돌려주는 함수 ~passed(people)~을 만드세요.', R`def passed(people):
    `, R`def passed(people):
    ok = sorted([p for p in people if p[1] >= 60], key=lambda p: p[1], reverse=True)
    return [p[0] for p in ok]`, {l: ['comp', 'func'], add: '\nprint(passed([("민수", 60), ("가영", 95), ("다은", 59)]))\nprint(passed([]))'}),
],
[
  K('~data.txt~에서 숫자로 된 줄만 더해 합계를 출력하세요. 숫자가 아닌 줄은 건너뜁니다.', R`with open("data.txt", "w") as f:
    f.write("10\nabc\n25\n\n-5\n")

`, R`with open("data.txt", "w") as f:
    f.write("10\nabc\n25\n\n-5\n")

total = 0
with open("data.txt") as f:
    for line in f:
        try:
            total += int(line)
        except ValueError:
            pass
print(total)`, {l: ['files', 'errors'], need: [has('open\\([\\s\\S]*open\\(', '파일을 다시 열어 읽어야 합니다.')]}),
  K('~2027-03-01~ 형식의 날짜 두 개를 한 줄씩 입력받아 며칠 차이인지 출력하세요. 두 번째 날짜가 항상 더 늦습니다.', R`from datetime import date

`, R`from datetime import date

def read():
    y, m, d = input().split("-")
    return date(int(y), int(m), int(d))

a = read()
b = read()
print((b - a).days)`, {l: ['modules'], cases: ['2027-03-01\n2027-03-31', '2027-12-25\n2028-03-01']}),
],
[
  K('~Cart~ 클래스를 만드세요. ~add(name, price)~는 상품을 담고, ~total()~은 합계를, ~count()~는 담은 개수를 돌려줍니다.', R`class Cart:
    `, R`class Cart:
    def __init__(self):
        self.items = []

    def add(self, name, price):
        self.items.append((name, price))

    def total(self):
        return sum([p for n, p in self.items])

    def count(self):
        return len(self.items)`, {l: ['class'], add: '\n_c = Cart()\nprint(_c.total(), _c.count())\n_c.add("펜", 1500)\n_c.add("펜", 1500)\n_c.add("자", 800)\nprint(_c.total(), _c.count())\nprint(Cart().count())'}),
  K('재고 관리 프로그램입니다. ~입고 펜 10~, ~출고 펜 3~ 같은 명령을 ~끝~까지 입력받습니다. 재고보다 많이 출고하려 하면 ~재고 부족: 펜~을 출력하고 그 명령은 무시합니다. 끝나면 남은 재고를 ~펜 7~ 형식으로 이름의 가나다순으로 출력하세요.', R`stock = {}
`, R`stock = {}
while True:
    line = input()
    if line == "끝":
        break
    cmd, name, n = line.split()
    n = int(n)
    if cmd == "입고":
        stock[name] = stock.get(name, 0) + n
    elif stock.get(name, 0) < n:
        print(f"재고 부족: {name}")
    else:
        stock[name] -= n
for name in sorted(stock):
    print(name, stock[name])`, {l: ['project'], cases: ['입고 펜 10\n출고 펜 3\n끝', '입고 펜 2\n입고 가위 5\n출고 펜 3\n출고 자 1\n입고 펜 4\n끝']}),
],
];
