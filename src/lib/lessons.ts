export interface LessonTest {
  input?:      string
  expected:    string
  description: string
}

export interface Lesson {
  id:          string
  title:       string
  description: string
  track:       'coding' | 'english'
  language:    'python' | 'javascript' | 'html' | 'css'
  xp:          number
  theory: {
    blocks: TheoryBlock[]
  }
  starterCode: string
  solution:    string
  tests:       LessonTest[]
  hints:       string[]
}

export interface TheoryBlock {
  type:      'text' | 'code' | 'tip' | 'warning'
  content:   string
  language?: string
}

export const lessons: Record<string, Lesson> = {

  // ─────────────────────────────────────────
  // PYTHON
  // ─────────────────────────────────────────

  'py-01': {
    id: 'py-01', title: 'Переменные и типы данных',
    description: 'Создай переменные разных типов и выведи их',
    track: 'coding', language: 'python', xp: 40,
    theory: {
      blocks: [
        { type: 'text', content: 'Переменная — контейнер для данных. Python определяет тип автоматически.' },
        { type: 'code', language: 'python', content: `name = "Alice"      # str\nage = 25            # int\nheight = 1.75       # float\nis_student = True   # bool\nprint(type(name))   # <class 'str'>` },
        { type: 'tip',  content: 'Имена переменных пишутся в стиле snake_case: my_variable, first_name.' },
        { type: 'warning', content: 'Python чувствителен к регистру: name и Name — разные переменные!' },
      ],
    },
    starterCode: `# Создай переменные и выведи их через print()
name = ""
age = 0
is_developer = False

print(name)
print(age)
print(is_developer)`,
    solution: `name = "Alex"\nage = 20\nis_developer = True\nprint(name)\nprint(age)\nprint(is_developer)`,
    tests: [
      { expected: 'str',          description: 'name — строка (str)'          },
      { expected: 'int',          description: 'age — число (int)'            },
      { expected: 'bool',         description: 'is_developer — булево (bool)' },
      { expected: 'print_called', description: 'Все переменные выведены'      },
    ],
    hints: ['Строки в кавычках: name = "Иван"', 'Числа без кавычек: age = 20', 'Bool с большой буквы: True / False'],
  },

  'py-02': {
    id: 'py-02', title: 'Условия if / else',
    description: 'Напиши функцию классификации числа',
    track: 'coding', language: 'python', xp: 50,
    theory: {
      blocks: [
        { type: 'text', content: 'Оператор if позволяет выполнять разный код в зависимости от условия.' },
        { type: 'code', language: 'python', content: `age = 18\nif age >= 18:\n    print("Совершеннолетний")\nelif age >= 14:\n    print("Подросток")\nelse:\n    print("Ребёнок")` },
        { type: 'tip', content: 'В Python блоки выделяются отступами (4 пробела), а не скобками!' },
      ],
    },
    starterCode: `def classify_number(n):
    # Верни "positive", "negative" или "zero"
    pass

print(classify_number(5))    # positive
print(classify_number(-3))   # negative
print(classify_number(0))    # zero`,
    solution: `def classify_number(n):\n    if n > 0:\n        return "positive"\n    elif n < 0:\n        return "negative"\n    else:\n        return "zero"\nprint(classify_number(5))\nprint(classify_number(-3))\nprint(classify_number(0))`,
    tests: [
      { expected: 'positive', description: 'classify_number(5) → "positive"' },
      { expected: 'negative', description: 'classify_number(-3) → "negative"' },
      { expected: 'zero',     description: 'classify_number(0) → "zero"'     },
    ],
    hints: ['if n > 0: для положительных', 'elif n < 0: для отрицательных', 'else: для нуля'],
  },

  'py-03': {
    id: 'py-03', title: 'Циклы for и while',
    description: 'Напиши функцию суммирования списка',
    track: 'coding', language: 'python', xp: 60,
    theory: {
      blocks: [
        { type: 'text', content: 'Цикл for перебирает элементы последовательности. while выполняется пока условие истинно.' },
        { type: 'code', language: 'python', content: `# for\nfor i in range(5):\n    print(i)  # 0 1 2 3 4\n\n# while\nn = 0\nwhile n < 3:\n    print(n)\n    n += 1` },
        { type: 'tip', content: 'range(n) генерирует числа от 0 до n-1. range(2, 8) — от 2 до 7.' },
      ],
    },
    starterCode: `def sum_list(numbers):
    # Посчитай сумму всех элементов списка
    # Не используй встроенную функцию sum()!
    pass

print(sum_list([1, 2, 3, 4, 5]))   # 15
print(sum_list([10, -5, 3]))        # 8
print(sum_list([]))                 # 0`,
    solution: `def sum_list(numbers):\n    total = 0\n    for num in numbers:\n        total += num\n    return total\nprint(sum_list([1,2,3,4,5]))\nprint(sum_list([10,-5,3]))\nprint(sum_list([]))`,
    tests: [
      { expected: '15', description: 'sum_list([1,2,3,4,5]) → 15' },
      { expected: '8',  description: 'sum_list([10,-5,3]) → 8'    },
      { expected: '0',  description: 'sum_list([]) → 0'           },
    ],
    hints: ['Начни с total = 0', 'for num in numbers: total += num', 'В конце return total'],
  },

  'py-04': {
    id: 'py-04', title: 'Функции',
    description: 'Создай функцию с параметрами и возвратом значения',
    track: 'coding', language: 'python', xp: 70,
    theory: {
      blocks: [
        { type: 'text', content: 'Функция — блок кода с именем. Принимает аргументы, возвращает результат через return.' },
        { type: 'code', language: 'python', content: `def greet(name, greeting="Привет"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Аня"))          # Привет, Аня!\nprint(greet("Боб", "Хай"))  # Хай, Боб!` },
        { type: 'tip', content: 'f-строки позволяют вставлять переменные: f"Меня зовут {name}"' },
      ],
    },
    starterCode: `def calculate_bmi(weight, height):
    # BMI = вес (кг) / рост (м) ** 2
    # Верни строку:
    # "Недостаток веса" если bmi < 18.5
    # "Норма" если 18.5 <= bmi < 25
    # "Избыток веса" если bmi >= 25
    pass

print(calculate_bmi(70, 1.75))   # Норма
print(calculate_bmi(50, 1.75))   # Недостаток веса
print(calculate_bmi(100, 1.75))  # Избыток веса`,
    solution: `def calculate_bmi(weight, height):\n    bmi = weight / height ** 2\n    if bmi < 18.5:\n        return "Недостаток веса"\n    elif bmi < 25:\n        return "Норма"\n    else:\n        return "Избыток веса"`,
    tests: [
      { expected: 'Норма',            description: 'calculate_bmi(70, 1.75) → "Норма"'           },
      { expected: 'Недостаток веса',  description: 'calculate_bmi(50, 1.75) → "Недостаток веса"' },
      { expected: 'Избыток веса',     description: 'calculate_bmi(100, 1.75) → "Избыток веса"'  },
    ],
    hints: ['bmi = weight / height ** 2', 'if bmi < 18.5 → недостаток', '** — оператор возведения в степень'],
  },

  'py-05': {
    id: 'py-05', title: 'Списки',
    description: 'Работай со списками — фильтрация и трансформация',
    track: 'coding', language: 'python', xp: 75,
    theory: {
      blocks: [
        { type: 'text', content: 'Список — упорядоченная коллекция элементов. Поддерживает индексирование, срезы и методы.' },
        { type: 'code', language: 'python', content: `nums = [3, 1, 4, 1, 5, 9]\nnums.append(2)     # добавить\nnums.sort()        # сортировать\nprint(nums[0])     # первый\nprint(nums[-1])    # последний\nprint(nums[1:4])   # срез` },
        { type: 'tip', content: 'List comprehension: [x*2 for x in nums if x > 2] — мощный инструмент!' },
      ],
    },
    starterCode: `def process_grades(grades):
    # grades — список оценок (числа от 0 до 100)
    # Верни словарь:
    # {"average": среднее, "highest": максимум, "passed": кол-во >= 60}
    pass

result = process_grades([85, 42, 91, 58, 76, 60])
print(result["average"])  # 68.67
print(result["highest"])  # 91
print(result["passed"])   # 4`,
    solution: `def process_grades(grades):\n    return {\n        "average": round(sum(grades)/len(grades), 2),\n        "highest": max(grades),\n        "passed": len([g for g in grades if g >= 60])\n    }`,
    tests: [
      { expected: '68.67', description: 'average правильный' },
      { expected: '91',    description: 'highest правильный' },
      { expected: '4',     description: 'passed правильный'  },
    ],
    hints: ['sum(grades)/len(grades) для среднего', 'max(grades) для максимума', '[g for g in grades if g >= 60] для прошедших'],
  },

  'py-06': {
    id: 'py-06', title: 'Словари',
    description: 'Работай со словарями — ключи и значения',
    track: 'coding', language: 'python', xp: 80,
    theory: {
      blocks: [
        { type: 'text', content: 'Словарь хранит пары ключ-значение. Быстрый поиск по ключу за O(1).' },
        { type: 'code', language: 'python', content: `user = {"name": "Alex", "age": 25}\nprint(user["name"])       # Alex\nuser["email"] = "a@b.com" # добавить\nuser.get("phone", "N/A")  # безопасно\nfor key, val in user.items():\n    print(f"{key}: {val}")` },
        { type: 'tip', content: 'Используй .get(key, default) чтобы избежать KeyError.' },
      ],
    },
    starterCode: `def count_words(text):
    # Подсчитай количество каждого слова в тексте
    # Верни словарь {"слово": количество}
    # Регистр не важен: "Hello" == "hello"
    pass

result = count_words("the cat sat on the mat the cat")
print(result["the"])  # 3
print(result["cat"])  # 2
print(result["mat"])  # 1`,
    solution: `def count_words(text):\n    words = text.lower().split()\n    counts = {}\n    for word in words:\n        counts[word] = counts.get(word, 0) + 1\n    return counts`,
    tests: [
      { expected: '3', description: '"the" встречается 3 раза' },
      { expected: '2', description: '"cat" встречается 2 раза' },
      { expected: '1', description: '"mat" встречается 1 раз'  },
    ],
    hints: ['text.lower().split() разбивает на слова', 'counts.get(word, 0) + 1 безопасно считает', 'Перебирай слова циклом for'],
  },

  'py-07': {
    id: 'py-07', title: 'Классы и ООП',
    description: 'Создай класс с методами и атрибутами',
    track: 'coding', language: 'python', xp: 90,
    theory: {
      blocks: [
        { type: 'text', content: 'Класс — шаблон для создания объектов. __init__ — конструктор, self — ссылка на экземпляр.' },
        { type: 'code', language: 'python', content: `class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def bark(self):\n        return f"{self.name} говорит: Гав!"\n\ndog = Dog("Рекс", 3)\nprint(dog.bark())` },
        { type: 'tip', content: 'self нужен в каждом методе — это ссылка на текущий объект.' },
      ],
    },
    starterCode: `class BankAccount:
    def __init__(self, owner, balance=0):
        # Сохрани owner и balance как атрибуты
        pass
    
    def deposit(self, amount):
        # Добавь amount к balance, верни новый balance
        pass
    
    def withdraw(self, amount):
        # Если amount <= balance — вычти и верни True
        # Если денег не хватает — верни False
        pass
    
    def get_balance(self):
        # Верни текущий баланс
        pass

acc = BankAccount("Алекс", 1000)
acc.deposit(500)
print(acc.get_balance())    # 1500
print(acc.withdraw(200))    # True
print(acc.withdraw(5000))   # False`,
    solution: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n    def withdraw(self, amount):\n        if amount <= self.balance:\n            self.balance -= amount\n            return True\n        return False\n    def get_balance(self):\n        return self.balance`,
    tests: [
      { expected: '1500', description: 'После deposit(500) баланс 1500'   },
      { expected: 'True',  description: 'withdraw(200) → True'            },
      { expected: 'False', description: 'withdraw(5000) → False'          },
    ],
    hints: ['self.balance += amount в deposit', 'Проверь if amount <= self.balance', 'get_balance просто возвращает self.balance'],
  },

  'py-08': {
    id: 'py-08', title: 'Обработка ошибок',
    description: 'Используй try/except для безопасного кода',
    track: 'coding', language: 'python', xp: 85,
    theory: {
      blocks: [
        { type: 'text', content: 'try/except перехватывает ошибки и не даёт программе упасть.' },
        { type: 'code', language: 'python', content: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Деление на ноль!")\nexcept ValueError as e:\n    print(f"Ошибка: {e}")\nfinally:\n    print("Выполняется всегда")` },
        { type: 'warning', content: 'Не используй голый except: — он скрывает все ошибки. Указывай конкретный тип.' },
      ],
    },
    starterCode: `def safe_divide(a, b):
    # Раздели a на b
    # Если b == 0 — верни "Ошибка: деление на ноль"
    # Если a или b не числа — верни "Ошибка: некорректный ввод"
    pass

print(safe_divide(10, 2))     # 5.0
print(safe_divide(10, 0))     # Ошибка: деление на ноль
print(safe_divide("a", 2))    # Ошибка: некорректный ввод`,
    solution: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Ошибка: деление на ноль"\n    except TypeError:\n        return "Ошибка: некорректный ввод"`,
    tests: [
      { expected: '5.0',                       description: 'safe_divide(10, 2) → 5.0'                      },
      { expected: 'Ошибка: деление на ноль',   description: 'safe_divide(10, 0) → строка об ошибке'        },
      { expected: 'Ошибка: некорректный ввод', description: 'safe_divide("a", 2) → строка об ошибке'       },
    ],
    hints: ['try: return a / b', 'except ZeroDivisionError для нуля', 'except TypeError для нечисловых значений'],
  },

  // ─────────────────────────────────────────
  // JAVASCRIPT
  // ─────────────────────────────────────────

  'js-01': {
    id: 'js-01', title: 'Переменные и типы JS',
    description: 'Освой let, const и основные типы данных',
    track: 'coding', language: 'javascript', xp: 40,
    theory: {
      blocks: [
        { type: 'text', content: 'В JS три способа объявить переменную: var (устарел), let (изменяемая), const (константа).' },
        { type: 'code', language: 'javascript', content: `const name = "Alice";      // строка\nlet age = 25;              // число\nlet isStudent = true;      // булево\nlet nothing = null;        // null\nlet undef;                 // undefined\n\nconsole.log(typeof name);  // "string"\nconsole.log(typeof age);   // "number"` },
        { type: 'tip', content: 'Используй const по умолчанию. let — только если переменная будет меняться.' },
      ],
    },
    starterCode: `// Создай переменные и выведи их типы

// 1. Константа username — твоё имя
// 2. Переменная score — число 0
// 3. Константа isLoggedIn — true
// 4. Выведи typeof для каждой через console.log

`,
    solution: `const username = "Alex";\nlet score = 0;\nconst isLoggedIn = true;\nconsole.log(typeof username);\nconsole.log(typeof score);\nconsole.log(typeof isLoggedIn);`,
    tests: [
      { expected: 'const',  description: 'username объявлен через const'   },
      { expected: 'string', description: 'typeof username === "string"'    },
      { expected: 'number', description: 'typeof score === "number"'       },
      { expected: 'boolean',description: 'typeof isLoggedIn === "boolean"' },
    ],
    hints: ['const username = "имя"', 'let score = 0', 'console.log(typeof username)'],
  },

  'js-02': {
    id: 'js-02', title: 'Функции и стрелки',
    description: 'Function declaration vs Arrow function',
    track: 'coding', language: 'javascript', xp: 55,
    theory: {
      blocks: [
        { type: 'text', content: 'В JS есть обычные функции и стрелочные (arrow). Arrow — короче и не имеет своего this.' },
        { type: 'code', language: 'javascript', content: `// Обычная\nfunction add(a, b) {\n  return a + b;\n}\n\n// Стрелочная\nconst multiply = (a, b) => a * b;\n\n// С телом\nconst greet = (name) => {\n  const msg = \`Привет, \${name}!\`;\n  return msg;\n};` },
        { type: 'tip', content: 'Если тело функции одна строка — можно убрать {} и return.' },
      ],
    },
    starterCode: `// Напиши три функции:

// 1. Обычная функция square(n) — возвращает n в квадрате
function square(n) {
  // твой код
}

// 2. Стрелочная функция isEven — возвращает true если чётное
const isEven = (n) => {
  // твой код
}

// 3. Однострочная стрелочная getInitials(first, last)
// Возвращает первые буквы: "John Doe" -> "J.D."
const getInitials = (first, last) => /* твой код */;

console.log(square(5));           // 25
console.log(isEven(4));           // true
console.log(getInitials("John", "Doe")); // J.D.`,
    solution: `function square(n) { return n * n; }\nconst isEven = (n) => n % 2 === 0;\nconst getInitials = (first, last) => \`\${first[0]}.\${last[0]}.\`;\nconsole.log(square(5));\nconsole.log(isEven(4));\nconsole.log(getInitials("John","Doe"));`,
    tests: [
      { expected: '25',    description: 'square(5) → 25'             },
      { expected: 'true',  description: 'isEven(4) → true'           },
      { expected: 'J.D.',  description: 'getInitials("John","Doe") → J.D.' },
    ],
    hints: ['square: return n * n', 'isEven: n % 2 === 0', 'getInitials: шаблонная строка с first[0] и last[0]'],
  },

  'js-03': {
    id: 'js-03', title: 'Массивы и методы',
    description: 'map, filter, reduce — функциональный стиль',
    track: 'coding', language: 'javascript', xp: 70,
    theory: {
      blocks: [
        { type: 'text', content: 'Три главных метода массивов: map (трансформация), filter (фильтрация), reduce (свёртка).' },
        { type: 'code', language: 'javascript', content: `const nums = [1, 2, 3, 4, 5];\n\n// map — новый массив\nconst doubled = nums.map(n => n * 2); // [2,4,6,8,10]\n\n// filter — только подходящие\nconst evens = nums.filter(n => n % 2 === 0); // [2,4]\n\n// reduce — одно значение\nconst sum = nums.reduce((acc, n) => acc + n, 0); // 15` },
        { type: 'tip', content: 'Методы можно цепочкой: nums.filter(...).map(...).reduce(...)' },
      ],
    },
    starterCode: `const products = [
  { name: "Laptop",  price: 999,  inStock: true  },
  { name: "Phone",   price: 699,  inStock: false },
  { name: "Tablet",  price: 499,  inStock: true  },
  { name: "Watch",   price: 299,  inStock: true  },
  { name: "Monitor", price: 399,  inStock: false },
];

// 1. names — массив названий ТОЛЬКО товаров в наличии
const names = /* твой код */;

// 2. totalInStock — сумма цен товаров в наличии  
const totalInStock = /* твой код */;

// 3. expensive — товары дороже 500 и в наличии (только name)
const expensive = /* твой код */;

console.log(names);        // ["Laptop", "Tablet", "Watch"]
console.log(totalInStock); // 1797
console.log(expensive);    // ["Laptop"]`,
    solution: `const names = products.filter(p => p.inStock).map(p => p.name);\nconst totalInStock = products.filter(p => p.inStock).reduce((acc, p) => acc + p.price, 0);\nconst expensive = products.filter(p => p.inStock && p.price > 500).map(p => p.name);\nconsole.log(names);\nconsole.log(totalInStock);\nconsole.log(expensive);`,
    tests: [
      { expected: 'Laptop,Tablet,Watch', description: 'names содержит 3 товара в наличии' },
      { expected: '1797',                description: 'totalInStock = 1797'               },
      { expected: 'Laptop',             description: 'expensive содержит только Laptop'   },
    ],
    hints: ['.filter(p => p.inStock) для фильтрации', '.map(p => p.name) для имён', '.reduce((acc, p) => acc + p.price, 0) для суммы'],
  },

  'js-04': {
    id: 'js-04', title: 'Промисы и async/await',
    description: 'Асинхронный код — промисы и ожидание',
    track: 'coding', language: 'javascript', xp: 90,
    theory: {
      blocks: [
        { type: 'text', content: 'Промис — объект результата будущей операции. async/await делает асинхронный код похожим на синхронный.' },
        { type: 'code', language: 'javascript', content: `// Промис\nconst fetchData = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("данные"), 1000);\n});\n\n// async/await\nasync function getData() {\n  try {\n    const data = await fetchData;\n    console.log(data);\n  } catch (err) {\n    console.error(err);\n  }\n}` },
        { type: 'tip', content: 'await работает только внутри async функции. Всегда оборачивай в try/catch.' },
      ],
    },
    starterCode: `// Функция симулирует запрос к API
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "User " + id, role: "student" });
      } else {
        reject(new Error("Неверный ID"));
      }
    }, 100);
  });
}

// Напиши async функцию getUsername(id):
// - Получи пользователя через fetchUser(id)
// - Верни строку "Имя: {name}, Роль: {role}"
// - При ошибке верни "Ошибка: {message}"

async function getUsername(id) {
  // твой код
}

// Тест
getUsername(1).then(console.log);   // Имя: User 1, Роль: student
getUsername(-1).then(console.log);  // Ошибка: Неверный ID`,
    solution: `async function getUsername(id) {\n  try {\n    const user = await fetchUser(id);\n    return \`Имя: \${user.name}, Роль: \${user.role}\`;\n  } catch (err) {\n    return \`Ошибка: \${err.message}\`;\n  }\n}`,
    tests: [
      { expected: 'Имя: User 1, Роль: student', description: 'getUsername(1) возвращает правильную строку' },
      { expected: 'Ошибка: Неверный ID',         description: 'getUsername(-1) обрабатывает ошибку'       },
    ],
    hints: ['try { const user = await fetchUser(id) }', 'Шаблонная строка: `Имя: ${user.name}, Роль: ${user.role}`', 'catch(err) { return `Ошибка: ${err.message}` }'],
  },

  'js-05': {
    id: 'js-05', title: 'Объекты и деструктуризация',
    description: 'Работай с объектами по-современному',
    track: 'coding', language: 'javascript', xp: 65,
    theory: {
      blocks: [
        { type: 'text', content: 'Деструктуризация позволяет извлекать значения из объектов и массивов в переменные.' },
        { type: 'code', language: 'javascript', content: `const user = { name: "Alex", age: 25, city: "Moscow" };\n\n// Деструктуризация\nconst { name, age } = user;\n\n// С переименованием и дефолтом\nconst { city, country = "Russia" } = user;\n\n// Spread оператор\nconst updated = { ...user, age: 26 };` },
        { type: 'tip', content: 'Spread {...obj} создаёт копию. Полезно для иммутабельного обновления.' },
      ],
    },
    starterCode: `const employees = [
  { id: 1, name: "Anna",  department: "Engineering", salary: 95000 },
  { id: 2, name: "Boris", department: "Marketing",   salary: 72000 },
  { id: 3, name: "Clara", department: "Engineering", salary: 88000 },
  { id: 4, name: "David", department: "HR",          salary: 65000 },
];

// Используй деструктуризацию в каждой функции:

// 1. Верни массив строк "name (department)"
function formatEmployees(employees) {
  return employees.map(/* деструктурируй { name, department } */);
}

// 2. Верни сотрудников Engineering с зарплатой > 90000
function getTopEngineers(employees) {
  return employees.filter(/* деструктурируй */);
}

// 3. Добавь поле bonus = salary * 0.1 к каждому
function addBonus(employees) {
  return employees.map(/* spread + bonus */);
}

console.log(formatEmployees(employees));
console.log(getTopEngineers(employees).map(e => e.name));
console.log(addBonus(employees)[0].bonus);`,
    solution: `function formatEmployees(employees) {\n  return employees.map(({ name, department }) => \`\${name} (\${department})\`);\n}\nfunction getTopEngineers(employees) {\n  return employees.filter(({ department, salary }) => department === "Engineering" && salary > 90000);\n}\nfunction addBonus(employees) {\n  return employees.map(emp => ({ ...emp, bonus: emp.salary * 0.1 }));\n}`,
    tests: [
      { expected: 'Anna (Engineering)', description: 'formatEmployees форматирует правильно' },
      { expected: 'Anna',              description: 'getTopEngineers находит Анну'           },
      { expected: '9500',              description: 'addBonus добавляет правильный бонус'    },
    ],
    hints: ['map(({ name, department }) => ...)', 'filter(({ department, salary }) => ...)', 'map(emp => ({ ...emp, bonus: emp.salary * 0.1 }))'],
  },

  // ─────────────────────────────────────────
  // HTML / CSS
  // ─────────────────────────────────────────

  'fe-01': {
    id: 'fe-01', title: 'HTML — структура страницы',
    description: 'Создай базовую разметку с семантическими тегами',
    track: 'coding', language: 'html', xp: 40,
    theory: {
      blocks: [
        { type: 'text', content: 'HTML описывает структуру страницы с помощью тегов. Семантические теги описывают смысл контента.' },
        { type: 'code', language: 'html', content: `<!DOCTYPE html>\n<html lang="ru">\n  <head>\n    <title>Страница</title>\n  </head>\n  <body>\n    <header>Шапка</header>\n    <main>\n      <h1>Заголовок</h1>\n      <p>Абзац</p>\n    </main>\n    <footer>Подвал</footer>\n  </body>\n</html>` },
        { type: 'tip', content: 'Используй header, main, footer, nav, section, article — это семантика.' },
      ],
    },
    starterCode: `<!DOCTYPE html>
<html lang="ru">
  <head>
    <title>Моя визитка</title>
  </head>
  <body>
    <!-- Добавь:
      1. header с nav внутри (3 ссылки: О себе, Проекты, Контакты)
      2. main с h1 (имя), p (описание), ul со списком навыков
      3. footer с копирайтом
    -->
  </body>
</html>`,
    solution: `<!DOCTYPE html>\n<html lang="ru">\n  <head><title>Моя визитка</title></head>\n  <body>\n    <header><nav><a href="#">О себе</a><a href="#">Проекты</a><a href="#">Контакты</a></nav></header>\n    <main><h1>Алекс</h1><p>Frontend разработчик</p><ul><li>HTML</li><li>CSS</li><li>JS</li></ul></main>\n    <footer><p>© 2025</p></footer>\n  </body>\n</html>`,
    tests: [
      { expected: 'header', description: 'Есть тег header'         },
      { expected: 'nav',    description: 'Есть тег nav'            },
      { expected: 'h1',     description: 'Есть заголовок h1'       },
      { expected: 'ul',     description: 'Есть список ul'          },
      { expected: 'footer', description: 'Есть тег footer'         },
    ],
    hints: ['<header><nav>...</nav></header>', '<main><h1>...</h1><ul><li>...</li></ul></main>', '<footer>© 2025</footer>'],
  },

  'fe-02': {
    id: 'fe-02', title: 'HTML — Формы',
    description: 'Создай форму регистрации с валидацией',
    track: 'coding', language: 'html', xp: 55,
    theory: {
      blocks: [
        { type: 'text', content: 'Формы собирают данные пользователя. Каждое поле имеет type, name, и может иметь required, placeholder.' },
        { type: 'code', language: 'html', content: `<form action="/submit" method="POST">\n  <label for="email">Email:</label>\n  <input type="email" id="email" name="email" required />\n  \n  <select name="role">\n    <option value="student">Студент</option>\n    <option value="teacher">Учитель</option>\n  </select>\n  \n  <button type="submit">Отправить</button>\n</form>` },
        { type: 'tip', content: 'Всегда используй label с for, который совпадает с id поля — это доступность.' },
      ],
    },
    starterCode: `<!DOCTYPE html>
<html lang="ru">
<body>
  <!-- Создай форму регистрации со следующими полями:
    1. input type="text" — имя (required)
    2. input type="email" — email (required)  
    3. input type="password" — пароль (minlength="8")
    4. select — роль: "Студент" или "Разработчик"
    5. input type="checkbox" — согласие с условиями
    6. button type="submit" — "Зарегистрироваться"
    
    У каждого поля должен быть label!
  -->
</body>
</html>`,
    solution: `<!DOCTYPE html>\n<html lang="ru">\n<body>\n  <form>\n    <label for="name">Имя</label>\n    <input type="text" id="name" required />\n    <label for="email">Email</label>\n    <input type="email" id="email" required />\n    <label for="pass">Пароль</label>\n    <input type="password" id="pass" minlength="8" />\n    <select name="role"><option>Студент</option><option>Разработчик</option></select>\n    <input type="checkbox" id="agree" />\n    <label for="agree">Согласен</label>\n    <button type="submit">Зарегистрироваться</button>\n  </form>\n</body>\n</html>`,
    tests: [
      { expected: 'type="text"',     description: 'Есть текстовое поле'      },
      { expected: 'type="email"',    description: 'Есть поле email'          },
      { expected: 'type="password"', description: 'Есть поле пароля'         },
      { expected: 'select',          description: 'Есть выпадающий список'   },
      { expected: 'type="checkbox"', description: 'Есть чекбокс'            },
      { expected: 'type="submit"',   description: 'Есть кнопка отправки'    },
    ],
    hints: ['<input type="text" required>', '<select><option>...</option></select>', '<input type="checkbox">'],
  },

  'fe-03': {
    id: 'fe-03', title: 'CSS — Flexbox',
    description: 'Выстрой макет с помощью Flexbox',
    track: 'coding', language: 'html', xp: 65,
    theory: {
      blocks: [
        { type: 'text', content: 'Flexbox — одномерная система раскладки. display:flex на контейнере активирует flex для дочерних элементов.' },
        { type: 'code', language: 'html', content: `<style>\n.container {\n  display: flex;\n  justify-content: space-between; /* по горизонтали */\n  align-items: center;            /* по вертикали */\n  gap: 16px;                      /* отступы */\n  flex-wrap: wrap;                /* перенос */\n}\n.item { flex: 1; }  /* равные ширины */\n</style>` },
        { type: 'tip', content: 'justify-content: центрирует по главной оси. align-items: по поперечной.' },
      ],
    },
    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: sans-serif; padding: 20px; }
  
  /* Задание 1: навигация в одну строку, пункты слева, кнопка справа */
  .navbar {
    /* display: flex + justify-content */
  }
  
  /* Задание 2: три карточки в ряд с равными отступами */
  .cards {
    /* display: flex + gap */
  }
  
  .card {
    background: #f0f0f0;
    padding: 20px;
    border-radius: 8px;
    /* flex: 1 */
  }
  
  /* Задание 3: по центру экрана вертикально и горизонтально */
  .hero {
    height: 200px;
    background: #e8e8ff;
    /* display: flex + justify-content + align-items */
  }
</style>
</head>
<body>
  <nav class="navbar">
    <div class="links">
      <a href="#">Главная</a>
      <a href="#">О нас</a>
    </div>
    <button>Войти</button>
  </nav>
  
  <div class="cards" style="margin: 20px 0">
    <div class="card">Карточка 1</div>
    <div class="card">Карточка 2</div>
    <div class="card">Карточка 3</div>
  </div>
  
  <div class="hero">
    <h2>По центру!</h2>
  </div>
</body>
</html>`,
    solution: `<!DOCTYPE html>\n<html>\n<head><style>\n.navbar { display:flex; justify-content:space-between; align-items:center; }\n.cards { display:flex; gap:16px; }\n.card { flex:1; background:#f0f0f0; padding:20px; border-radius:8px; }\n.hero { height:200px; background:#e8e8ff; display:flex; justify-content:center; align-items:center; }\n</style></head>\n<body>\n<nav class="navbar"><div><a href="#">Главная</a><a href="#">О нас</a></div><button>Войти</button></nav>\n<div class="cards" style="margin:20px 0"><div class="card">1</div><div class="card">2</div><div class="card">3</div></div>\n<div class="hero"><h2>По центру!</h2></div>\n</body></html>`,
    tests: [
      { expected: 'display: flex',            description: 'navbar использует flexbox'            },
      { expected: 'justify-content',          description: 'Используется justify-content'         },
      { expected: 'align-items',              description: 'Используется align-items'             },
      { expected: 'gap',                      description: 'Используется gap для отступов'        },
    ],
    hints: ['.navbar { display:flex; justify-content:space-between }', '.cards { display:flex; gap:16px }', '.hero { display:flex; justify-content:center; align-items:center }'],
  },
}