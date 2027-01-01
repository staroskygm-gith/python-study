// 검색용 용어 사전: [이름, 영어 검색어, 다른 말, 뜻, 예제, 조심할 점, 강의, 함께 볼 것]
const G = String.raw;
const TERMS = [
['변수', 'variable assignment', '이름 저장 대입 할당 =', '값에 붙이는 이름표입니다. ~이름 = 값~으로 만들고, 언제든 다른 값으로 옮길 수 있습니다.', G`age = 30
age = age + 1
print(age)`, '만들기 전에 쓰면 ~NameError~가 납니다. 이름은 숫자로 시작할 수 없습니다.', 'print', ['자료형', '지역 변수', 'NameError']],
['print()', 'print function', '출력 화면 표시 프린트 end sep 줄바꿈', '값을 화면에 보여 줍니다. ~end~는 끝에 붙일 글자, ~sep~은 값 사이에 넣을 글자입니다.', G`print("a", "b", sep="-")
print("줄바꿈 없이", end=" ")
print("이어서")`, '~print~는 보여 주기만 합니다. 함수의 결과를 돌려주려면 ~return~을 쓰세요.', 'print', ['f-string', 'return']],
['주석', 'comment', '# 설명 메모 샵 해시', '~#~ 뒤의 글은 실행되지 않습니다. 코드를 읽는 사람을 위한 메모입니다.', G`# 세금을 더한 가격
print(1000 * 1.1)`, '코드를 그대로 번역하기보다 **왜** 그렇게 했는지를 적는 편이 도움이 됩니다.', 'print', ['변수']],
['자료형', 'data types', '타입 type 종류 int float str bool 정수 실수 불리언', '값의 종류입니다. 정수 ~int~, 실수 ~float~, 문자열 ~str~, 참거짓 ~bool~이 기본입니다.', G`print(type(3), type(3.0), type("3"), type(True))`, '~3~과 ~"3"~은 다른 값입니다.', 'types', ['형 변환', 'TypeError']],
['형 변환', 'type conversion', '바꾸기 변환 int() str() float() 문자를 숫자로 숫자를 문자로', '~int()~, ~float()~, ~str()~로 값을 다른 자료형으로 바꿉니다.', G`print(int("42") + 1)
print(str(42) + "번")`, '~int("3.5")~는 오류입니다. ~int(float("3.5"))~로 두 번 바꾸세요.', 'types', ['자료형', 'ValueError', 'input()']],
['f-string', 'f-string formatting', '포맷 문자열 서식 쉼표 소수점 자릿수 반올림 format', '따옴표 앞에 ~f~를 붙이면 ~{ }~ 안의 값이 글자 속에 들어갑니다.', G`price = 12345.678
print(f"{price:,.1f}원")
print(f"{7:03d}")`, '~f~를 빠뜨리면 중괄호가 그대로 출력됩니다.', 'fstring', ['문자열', 'print()']],
['연산자', 'arithmetic operators', '계산 더하기 빼기 곱하기 나누기 거듭제곱 제곱 사칙연산 **', '~+ - * /~ 외에 몫 ~//~, 나머지 ~%~, 거듭제곱 ~**~이 있습니다.', G`print(7 / 2, 7 // 2, 7 % 2, 7 ** 2)`, '~/~의 결과는 항상 실수입니다.', 'ops', ['나머지와 몫', '실수 오차']],
['나머지와 몫', 'modulo floor division', '% // 짝수 홀수 배수 나눗셈', '~//~는 몫, ~%~는 나머지입니다. 짝수 확인, 시간 나누기처럼 쓸 곳이 많습니다.', G`print(200 // 60, "시간", 200 % 60, "분")
print(8 % 2 == 0)`, '음수는 예상과 다를 수 있습니다. ~-7 // 2~는 ~-4~입니다.', 'ops', ['연산자', 'if']],
['실수 오차', 'floating point error', '0.1 0.2 소수 계산 부정확 round decimal', '컴퓨터는 소수를 2진수로 저장해 아주 작은 오차가 생깁니다.', G`print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))`, '소수끼리 ~==~로 비교하지 마세요. 돈 계산은 정수나 ~decimal~ 모듈이 안전합니다.', 'ops', ['연산자', 'f-string']],
['input()', 'input function', '입력 받기 키보드 사용자 인풋', '사용자가 입력한 한 줄을 **문자열**로 돌려줍니다.', G`n = int(input("수: "))
print(n * 2)`, '숫자로 계산하려면 ~int()~나 ~float()~로 감싸야 합니다.', 'input', ['형 변환', 'split()', 'EOFError']],
['문자열', 'string', '글자 텍스트 str 스트링 길이 len 대문자 소문자 upper lower', '따옴표로 감싼 글자입니다. 번호로 꺼내고, 자르고, 이어 붙일 수 있습니다.', G`s = "Python"
print(len(s), s[0], s.lower())`, '문자열은 바뀌지 않습니다. ~s.upper()~의 결과는 다시 담아야 합니다.', 'strings', ['슬라이싱', 'split()', 'replace()', 'f-string']],
['슬라이싱', 'slicing', '자르기 부분 [:] 인덱스 번호 뒤집기 거꾸로 index', '~[시작:끝:간격]~으로 일부를 잘라냅니다. 끝 번호는 포함하지 않습니다.', G`s = "python"
print(s[1:4], s[-2:], s[::-1])`, '번호 하나가 범위를 벗어나면 오류지만, 슬라이싱은 오류 없이 있는 만큼만 줍니다.', 'strings', ['문자열', '리스트', 'IndexError']],
['split()', 'string split', '쪼개기 나누기 분리 공백 쉼표', '문자열을 기준 글자에서 나눠 리스트로 만듭니다. 비워 두면 공백 기준입니다.', G`print("3 8 12".split())
print("a,b,c".split(","))`, '나온 조각은 모두 문자열입니다. 숫자가 필요하면 하나씩 ~int()~로 바꾸세요.', 'strings', ['join()', '형 변환', '리스트']],
['join()', 'string join', '합치기 이어붙이기 연결', '리스트의 문자열들을 하나로 잇습니다. 사이에 넣을 글자가 앞에 옵니다.', G`print(", ".join(["사과", "배", "감"]))`, '문자열만 이을 수 있습니다. 숫자는 먼저 ~str()~로 바꾸세요.', 'strings', ['split()', '컴프리헨션']],
['replace()', 'string replace', '바꾸기 치환 제거 strip 공백 제거', '문자열의 일부를 다른 글자로 바꾼 **새** 문자열을 줍니다. ~strip()~은 앞뒤 공백을 없앱니다.', G`print("1,200원".replace(",", ""))
print("  안녕  ".strip())`, '원래 문자열은 그대로입니다.', 'strings', ['문자열']],
['비교 연산자', 'comparison operators', '== != 같다 다르다 크다 작다 이상 이하', '두 값을 비교해 ~True~나 ~False~를 줍니다.', G`print(3 == 3.0, "3" == 3, 5 != 4)`, '~=~는 대입, ~==~는 비교입니다.', 'compare', ['and, or, not', 'if']],
['and, or, not', 'boolean operators', '그리고 또는 아니다 논리 연산 조건 여러개', '~and~는 둘 다, ~or~는 하나라도 참이면 참입니다. ~not~은 뒤집습니다.', G`age = 25
print(age >= 19 and age < 65)
print(not True)`, '~a == 1 or 2~는 항상 참입니다. ~a == 1 or a == 2~로 쓰세요.', 'compare', ['비교 연산자', 'if', 'in']],
['if', 'if elif else', '조건문 만약 분기 elif else 이프', '조건이 참일 때만 아래 들여쓴 줄을 실행합니다. ~elif~와 ~else~로 갈래를 늘립니다.', G`n = 7
if n % 2 == 0:
    print("짝수")
else:
    print("홀수")`, '처음 참인 갈래 하나만 실행됩니다. 좁은 조건을 먼저 쓰세요.', 'if', ['비교 연산자', '들여쓰기', 'and, or, not']],
['들여쓰기', 'indentation', '공백 탭 스페이스 4칸 인덴트 블록 콜론', '어디까지가 한 묶음인지 나타내는 문법입니다. 공백 4칸을 씁니다.', G`if True:
    print("묶음 안")
print("묶음 밖")`, '공백과 탭을 섞으면 오류가 납니다.', 'if', ['if', 'IndentationError']],
['in', 'in operator membership', '포함 들어있는지 있는지 확인 not in', '문자열, 리스트, 딕셔너리 키 등에 값이 들어 있는지 확인합니다.', G`print("a" in "banana", 5 not in [1, 2])`, '딕셔너리에서는 값이 아니라 **키**를 찾습니다.', 'if2', ['리스트', '딕셔너리']],
['for', 'for loop', '반복문 반복 포문 순회 하나씩 루프', '묶음에서 하나씩 꺼내며 반복합니다.', G`for name in ["민수", "가영"]:
    print(name)`, '반복하는 중에 그 리스트에서 값을 빼면 건너뛰는 값이 생깁니다. 새 리스트를 만드세요.', 'for', ['range()', 'while', 'enumerate()', 'break와 continue']],
['range()', 'range function', '범위 숫자 횟수 레인지 번 반복', '연속된 정수를 만듭니다. ~range(시작, 끝, 간격)~이고 끝은 포함하지 않습니다.', G`print(list(range(5)))
print(list(range(10, 0, -3)))`, '1부터 n까지는 ~range(1, n + 1)~입니다.', 'for', ['for']],
['while', 'while loop', '반복문 반복 동안 무한 반복 와일', '조건이 참인 동안 반복합니다. 횟수를 미리 모를 때 씁니다.', G`n = 3
while n > 0:
    print(n)
    n -= 1`, '조건을 바꾸는 줄이 없으면 끝나지 않습니다.', 'while', ['for', 'break와 continue']],
['break와 continue', 'break continue', '멈추기 건너뛰기 탈출 중단 반복 브레이크', '~break~는 반복을 끝내고, ~continue~는 이번 차례만 건너뜁니다.', G`for i in range(5):
    if i == 1: continue
    if i == 3: break
    print(i)`, '겹친 반복문에서는 가장 안쪽 하나에만 적용됩니다.', 'while', ['for', 'while']],
['리스트', 'list', '배열 목록 append 추가 삭제 remove pop 대괄호 []', '여러 값을 순서대로 담습니다. 번호로 꺼내고 바꾸고 늘릴 수 있습니다.', G`a = [3, 1]
a.append(2)
a.remove(3)
print(a, len(a))`, '~b = a~는 복사가 아닙니다. 따로 쓰려면 ~a.copy()~입니다.', 'list', ['정렬', '슬라이싱', '리스트 복사', '튜플']],
['정렬', 'sort sorted', 'sort sorted 순서 오름차순 내림차순 reverse key 가나다', '~sorted(a)~는 정렬된 새 리스트를 주고, ~a.sort()~는 a 자체를 정렬합니다.', G`a = [3, 1, 2]
print(sorted(a, reverse=True))
a.sort()
print(a)`, '~a = a.sort()~는 a를 ~None~으로 만듭니다.', 'comp', ['리스트', 'lambda']],
['리스트 복사', 'copy list', 'copy 복사 참조 같이 바뀜 얕은 복사 깊은 복사', '~a.copy()~나 ~a[:]~로 별도의 리스트를 만듭니다.', G`a = [1, 2]
b = a.copy()
b.append(3)
print(a, b)`, '리스트 안의 리스트까지 복사하려면 ~copy.deepcopy()~가 필요합니다.', 'list2', ['리스트', '변수']],
['enumerate()', 'enumerate', '번호 순번 몇번째 인덱스와 값', '반복하면서 번호와 값을 함께 줍니다. 두 번째 값은 시작 번호입니다.', G`for i, m in enumerate(["김밥", "라면"], 1):
    print(i, m)`, '시작 번호를 적지 않으면 0부터입니다.', 'list2', ['for', 'zip()']],
['zip()', 'zip function', '짝짓기 두 리스트 동시에 함께 반복', '여러 묶음에서 같은 순서끼리 짝지어 꺼냅니다.', G`for n, s in zip(["민수", "가영"], [80, 95]):
    print(n, s)`, '길이가 다르면 짧은 쪽에서 끝납니다.', 'list2', ['enumerate()', 'for']],
['딕셔너리', 'dictionary', '사전 dict 키 값 key value get items 중괄호', '키와 값을 짝지어 담습니다. 키로 바로 찾습니다.', G`d = {"커피": 4500}
d["차"] = 4000
print(d.get("물", 0))
for k, v in d.items():
    print(k, v)`, '없는 키를 ~[ ]~로 꺼내면 ~KeyError~입니다. ~get()~을 쓰면 기본값을 줍니다.', 'dict', ['KeyError', 'in', 'JSON']],
['튜플', 'tuple', '괄호 바꿀 수 없는 묶음 언패킹 값 교환', '만든 뒤 바꿀 수 없는 묶음입니다. 여러 변수에 나눠 담기 좋습니다.', G`x, y = (3, 5)
x, y = y, x
print(x, y)`, '값이 하나면 쉼표가 필요합니다. ~(3,)~은 튜플, ~(3)~은 그냥 3입니다.', 'tupleset', ['리스트', '세트']],
['세트', 'set', '집합 중복 제거 교집합 합집합 차집합 셋', '중복 없이 담는 묶음입니다. ~&~ 교집합, ~|~ 합집합, ~-~ 차집합입니다.', G`a = {1, 2, 3}
print(a & {3, 4}, a - {3})
print(sorted(set([2, 1, 2])))`, '순서가 없어 번호로 꺼낼 수 없습니다. 빈 세트는 ~{}~가 아니라 ~set()~입니다.', 'tupleset', ['리스트', '튜플']],
['함수', 'function def', 'def 정의 매개변수 인자 기본값 파라미터 호출 부르기', '코드 묶음에 이름을 붙인 것입니다. ~def~로 만들고 ~이름()~으로 부릅니다.', G`def hello(name, mark="!"):
    return f"안녕 {name}{mark}"

print(hello("민수"))
print(hello("가영", mark="?"))`, '만들기만 하면 실행되지 않습니다. 괄호를 붙여 불러야 합니다.', 'func', ['return', '지역 변수', 'lambda']],
['return', 'return statement', '반환 돌려주기 결과 리턴 None', '함수의 결과를 돌려주고 함수를 끝냅니다.', G`def add(a, b):
    return a + b

print(add(1, 2) * 10)`, '~return~이 없으면 ~None~을 돌려줍니다.', 'func', ['함수', 'print()']],
['지역 변수', 'scope local global', '전역 변수 범위 스코프 global 함수 안 밖', '함수 안에서 만든 변수는 그 안에서만 쓸 수 있습니다.', G`x = 1
def f():
    x = 99
f()
print(x)`, '~global~로 밖의 변수를 바꿀 수 있지만, 값을 받고 ~return~으로 돌려주는 편이 찾기 쉬운 코드가 됩니다.', 'func2', ['함수', '변수', 'UnboundLocalError']],
['lambda', 'lambda', '람다 익명 함수 이름 없는 함수 key', '한 줄짜리 이름 없는 함수입니다. 정렬 기준을 줄 때 많이 씁니다.', G`people = [("민수", 30), ("가영", 25)]
print(sorted(people, key=lambda p: p[1]))`, '길어지면 ~def~로 만드는 편이 읽기 쉽습니다.', 'comp', ['정렬', '함수']],
['컴프리헨션', 'list comprehension', '한줄 리스트 내포 축약 필터 골라내기 comprehension', '반복과 조건으로 새 리스트를 한 줄에 만듭니다.', G`print([n * n for n in range(6) if n % 2 == 1])`, '조건과 반복이 여러 겹이면 일반 ~for~가 더 읽기 쉽습니다.', 'comp', ['for', '리스트']],
['예외 처리', 'exception handling try except', 'try except 오류 처리 에러 처리 finally raise', '~try~ 안에서 오류가 나면 멈추지 않고 ~except~를 실행합니다.', G`try:
    print(10 / 0)
except ZeroDivisionError as e:
    print("오류:", e)`, '종류 없이 ~except:~만 쓰면 진짜 실수까지 숨겨집니다.', 'errors', ['ValueError', 'ZeroDivisionError']],
['모듈', 'module import', 'import from 라이브러리 가져오기 패키지 pip 설치', '다른 파일의 기능을 가져다 씁니다. ~math~, ~random~, ~datetime~ 등은 처음부터 들어 있습니다.', G`import math
from random import choice
print(math.ceil(2.1), choice(["가", "가"]))`, '내 파일 이름을 ~random.py~처럼 모듈과 같게 지으면 충돌합니다.', 'modules', ['ModuleNotFoundError', '난수', '날짜와 시간']],
['난수', 'random module', 'random 랜덤 무작위 뽑기 주사위 섞기 shuffle randint choice', '~random~ 모듈로 무작위 값을 만듭니다.', G`import random
print(random.randint(1, 6))
print(random.sample(range(1, 46), 6))`, '~randint(1, 6)~은 ~range~와 달리 끝 번호 6을 포함합니다.', 'modules', ['모듈']],
['날짜와 시간', 'datetime', 'datetime date 오늘 날짜 계산 디데이 며칠 현재 시간', '~datetime~ 모듈로 날짜를 만들고 더하고 뺍니다.', G`from datetime import date, timedelta
d = date(2027, 1, 1)
print(d + timedelta(days=100))
print(d.strftime("%Y년 %m월 %d일"))`, '날짜끼리 빼면 숫자가 아니라 ~timedelta~입니다. 일수는 ~.days~입니다.', 'modules', ['모듈']],
['파일', 'file read write open', 'open 읽기 쓰기 저장 with 텍스트 txt close', '~open()~으로 열고 ~with~로 감싸면 자동으로 닫힙니다.', G`with open("a.txt", "w", encoding="utf-8") as f:
    f.write("안녕\n")
with open("a.txt", encoding="utf-8") as f:
    print(f.read().strip())`, '~"w"~는 여는 순간 기존 내용을 지웁니다. 추가는 ~"a"~입니다.', 'files', ['JSON', 'FileNotFoundError']],
['JSON', 'json module', 'json dumps loads 저장 데이터 제이슨', '딕셔너리와 리스트를 글자로 저장하고 되돌리는 형식입니다.', G`import json
t = json.dumps({"이름": "민수"}, ensure_ascii=False)
print(t, json.loads(t)["이름"])`, '한글을 그대로 보려면 ~ensure_ascii=False~가 필요합니다.', 'files', ['파일', '딕셔너리']],
['클래스', 'class object', '객체 class self __init__ 메서드 인스턴스 상속 객체지향', '데이터와 기능을 묶는 설계도입니다. 설계도로 만든 것이 객체입니다.', G`class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        return f"{self.name}: 멍"

print(Dog("초코").bark())`, '메서드의 첫 매개변수 ~self~를 빠뜨리면 ~TypeError~가 납니다.', 'class', ['함수', 'AttributeError']],
['None', 'None', '없음 빈 값 널 null', '값이 없음을 나타내는 특별한 값입니다.', G`x = None
print(x is None)`, '~None~인지 확인할 때는 ~==~ 대신 ~is~를 씁니다.', 'func', ['return']],
['NameError', 'NameError', 'is not defined 이름 없음 오류 에러', '만든 적 없는 이름을 썼습니다.', G`count = 1
print(count)`, '오타, 대소문자, 따옴표를 빠뜨린 글자, 만들기 전에 쓴 것이 아닌지 확인하세요.', 'errors', ['변수', '문자열']],
['SyntaxError', 'SyntaxError', 'invalid syntax expected never closed unterminated 문법 오류 에러', '문법이 어긋나 실행을 시작하지도 못했습니다.', G`if 3 > 2:
    print("콜론과 괄호를 확인")`, '콜론, 괄호, 따옴표의 짝을 확인하세요. 표시된 줄의 바로 윗줄이 원인일 때도 많습니다.', 'errors', ['들여쓰기', 'IndentationError']],
['IndentationError', 'IndentationError', 'expected an indented block unexpected indent 들여쓰기 오류 에러', '들여쓰기가 맞지 않습니다.', G`for i in range(2):
    print(i)`, '콜론 다음 줄은 공백 4칸, 같은 묶음은 같은 깊이로 맞추세요.', 'if', ['들여쓰기']],
['TypeError', 'TypeError', 'unsupported operand can only concatenate not callable positional argument 자료형 오류 에러', '그 자료형으로는 할 수 없는 일을 했습니다.', G`print("나이: " + str(30))`, '문자열과 숫자를 더했거나, 함수에 넘긴 값의 개수가 다르지 않은지 보세요.', 'types', ['자료형', '형 변환']],
['ValueError', 'ValueError', 'invalid literal for int base 10 not enough values to unpack 값 오류 에러', '자료형은 맞지만 내용이 맞지 않습니다.', G`try:
    int("3개")
except ValueError:
    print("숫자만 넣어 주세요")`, '~int()~에 숫자가 아닌 글자를 넣었거나, 나눠 담을 변수 개수가 맞지 않는 경우입니다.', 'errors', ['형 변환', '예외 처리']],
['IndexError', 'IndexError', 'list index out of range 인덱스 범위 번호 오류 에러', '없는 번호를 꺼냈습니다.', G`a = [10, 20, 30]
print(a[len(a) - 1], a[-1])`, '길이가 3이면 번호는 0, 1, 2까지입니다.', 'list', ['리스트', '슬라이싱']],
['KeyError', 'KeyError', '없는 키 딕셔너리 오류 에러', '딕셔너리에 없는 키를 꺼냈습니다.', G`d = {"a": 1}
print(d.get("b", "없음"))`, '~get()~을 쓰거나 ~in~으로 먼저 확인하세요.', 'dict', ['딕셔너리', 'in']],
['ZeroDivisionError', 'ZeroDivisionError', 'division by zero 0으로 나누기 오류 에러', '0으로 나누었습니다.', G`n = 0
print(10 / n if n else "계산 불가")`, '나누기 전에 0인지 확인하세요. 빈 리스트의 평균에서 자주 납니다.', 'errors', ['예외 처리', '연산자']],
['AttributeError', 'AttributeError', 'object has no attribute 속성 메서드 없음 오류 에러', '그 값에 없는 기능을 불렀습니다.', G`a = [1]
a.append(2)
print(a)`, '~NoneType~이라고 나오면 ~a = a.sort()~처럼 ~None~을 담지 않았는지 보세요.', 'class', ['클래스', 'None']],
['UnboundLocalError', 'UnboundLocalError', 'cannot access local variable 함수 안 변수 오류 에러', '함수 안에서 값을 넣는 변수를, 넣기 전에 먼저 읽었습니다.', G`def up(total):
    total += 1
    return total

print(up(5))`, '밖의 변수를 함수 안에서 바로 고치려 할 때 납니다. 매개변수로 받고 ~return~하세요.', 'func2', ['지역 변수']],
['ModuleNotFoundError', 'ModuleNotFoundError', 'no module named 모듈 없음 설치 pip 오류 에러', '그 이름의 모듈을 찾지 못했습니다.', G`import math
print(math.pi)`, '이름이 맞는지 보고, 외부 모듈이면 컴퓨터에서 ~pip install 이름~으로 설치합니다. 이 앱에서는 기본 모듈만 쓸 수 있습니다.', 'modules', ['모듈']],
['FileNotFoundError', 'FileNotFoundError', 'no such file or directory 파일 없음 경로 오류 에러', '열려는 파일이 그 위치에 없습니다.', G`import os
print(os.path.exists("없는파일.txt"))`, '파일 이름과 실행 중인 폴더를 확인하세요.', 'files', ['파일', '예외 처리']],
['EOFError', 'EOFError', 'eof when reading a line 입력값 부족 오류 에러', '~input()~이 읽을 내용이 더 없습니다.', G`print("입력값 칸에 줄을 더 적어 주세요")`, '이 앱에서는 입력값 칸의 줄 수가 ~input()~ 횟수보다 적을 때 납니다.', 'input', ['input()']],
];
