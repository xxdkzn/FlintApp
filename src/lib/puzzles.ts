export interface CodePuzzle {
  id:          string
  title:       string
  description: string
  language:    string
  xp:          number
  blocks:      string[]
  solution:    number[]
  hint:        string
}

export interface DebugCase {
  id:          string
  title:       string
  narrative:   string        // детективная история
  language:    string
  xp:          number
  buggyCode:   string        // код с багами
  bugs:        Bug[]
  hint:        string
}

export interface Bug {
  line:        number
  description: string
  fix:         string
}

export const codePuzzles: CodePuzzle[] = [
  {
    id:          'puzzle-01',
    title:       'Факториал',
    description: 'Собери функцию вычисления факториала из перемешанных блоков',
    language:    'python',
    xp:          60,
    blocks: [
      'def factorial(n):',
      '    if n == 0:',
      '        return 1',
      '    return n * factorial(n - 1)',
      'print(factorial(5))',
    ],
    solution: [0, 1, 2, 3, 4],
    hint: 'Функция начинается с def. Базовый случай — n == 0.',
  },
  {
    id:          'puzzle-02',
    title:       'Поиск максимума',
    description: 'Собери функцию которая находит максимальный элемент списка',
    language:    'python',
    xp:          70,
    blocks: [
      'def find_max(numbers):',
      '    max_val = numbers[0]',
      '    for num in numbers[1:]:',
      '        if num > max_val:',
      '            max_val = num',
      '    return max_val',
      'print(find_max([3, 7, 1, 9, 4]))',
    ],
    solution: [0, 1, 2, 3, 4, 5, 6],
    hint: 'Начни с первого элемента как максимума, затем сравнивай остальные.',
  },
  {
    id:          'puzzle-03',
    title:       'Разворот строки',
    description: 'Собери однострочную функцию разворота строки',
    language:    'python',
    xp:          50,
    blocks: [
      'def reverse_string(s):',
      '    return s[::-1]',
      'result = reverse_string("hello")',
      'print(result)',
    ],
    solution: [0, 1, 2, 3],
    hint: 'Срез s[::-1] разворачивает строку в Python.',
  },
]

export const debugCases: DebugCase[] = [
  {
    id:       'debug-01',
    title:    'Утечка в платёжной системе',
    narrative: `🔍 Детектив, у нас ЧП.

Стартап потерял деньги клиентов. Система скидок работала неправильно — некоторые покупатели платили полную цену вместо скидочной, другие получали скидку дважды.

Разработчик в панике. Код перед тобой. Найди все баги до конца рабочего дня.

Бюджет компании зависит от тебя. 🕐`,
    language:  'python',
    xp:        80,
    buggyCode: `def apply_discount(price, discount_percent):
    # Применяем скидку к цене
    discount = price * discount_percent  # БАГ 1
    final_price = price + discount       # БАГ 2
    return final_price

def process_order(items, is_member):
    total = 0
    for item in items:
        total = total + item['price']
    
    if is_member = True:              # БАГ 3
        total = apply_discount(total, 0.10)
    
    return total

# Тест
order = [{'price': 100}, {'price': 50}]
print(process_order(order, True))   # Должно быть 135.0`,
    bugs: [
      {
        line:        3,
        description: 'discount_percent должен делиться на 100 — или передавать 0.10 вместо 10',
        fix:         'discount = price * (discount_percent / 100)',
      },
      {
        line:        4,
        description: 'Скидка вычитается, а не прибавляется',
        fix:         'final_price = price - discount',
      },
      {
        line:        11,
        description: 'Присваивание = вместо сравнения ==',
        fix:         'if is_member == True:',
      },
    ],
    hint: 'Проверь математику скидки, знак операции и оператор сравнения.',
  },
  {
    id:       'debug-02',
    title:    'Сломанный счётчик очков',
    narrative: `🎮 Срочный баг-репорт из продакшена.

Игроки жалуются: счётчик очков ведёт себя странно. Кто-то набирает очки даже при проигрыше, у других очки не сбрасываются между играми.

Команда не может найти проблему уже 3 часа. Твой выход, детектив. 🕹`,
    language:  'python',
    xp:        90,
    buggyCode: `class ScoreCounter:
    score = 0              # БАГ 1 — переменная класса, не экземпляра
    
    def __init__(self, player_name):
        self.player_name = player_name
    
    def add_points(self, points):
        if points > 0:
            self.score += points
        if points < 0:           # БАГ 2 — должен быть elif
            self.score += points
    
    def reset(self):
        score = 0              # БАГ 3 — нет self.
    
    def get_score(self):
        return self.score

p1 = ScoreCounter("Alice")
p2 = ScoreCounter("Bob")
p1.add_points(10)
print(p2.get_score())  # Выводит 10 вместо 0 — почему?`,
    bugs: [
      {
        line:        2,
        description: 'score — переменная класса, shared между всеми экземплярами. Нужно перенести в __init__',
        fix:         'def __init__(self): self.score = 0',
      },
      {
        line:        9,
        description: 'if вместо elif — отрицательные очки обрабатываются дважды',
        fix:         'elif points < 0:',
      },
      {
        line:        13,
        description: 'Нет self. — сбрасывается локальная переменная, не атрибут объекта',
        fix:         'self.score = 0',
      },
    ],
    hint: 'Ищи проблемы с областью видимости переменных и логикой условий.',
  },
]