export interface Word {
  id: string
  word: string
  translation: string
  transcription: string
  example: string
  exampleTranslation: string
  level: 'A1' | 'A2' | 'B1' | 'B2'
  category: string
}

export const vocabularyWords: Word[] = [
  // A1 — базовый
  { id: 'w001', word: 'achieve', translation: 'достигать', transcription: '/əˈtʃiːv/', example: 'I want to achieve my goals.', exampleTranslation: 'Я хочу достичь своих целей.', level: 'A1', category: 'verbs' },
  { id: 'w002', word: 'improve', translation: 'улучшать', transcription: '/ɪmˈpruːv/', example: 'Practice helps you improve.', exampleTranslation: 'Практика помогает тебе улучшаться.', level: 'A1', category: 'verbs' },
  { id: 'w003', word: 'require', translation: 'требовать', transcription: '/rɪˈkwaɪər/', example: 'This task requires focus.', exampleTranslation: 'Эта задача требует концентрации.', level: 'A1', category: 'verbs' },
  { id: 'w004', word: 'suggest', translation: 'предлагать', transcription: '/səˈdʒest/', example: 'I suggest a different approach.', exampleTranslation: 'Я предлагаю другой подход.', level: 'A1', category: 'verbs' },
  { id: 'w005', word: 'describe', translation: 'описывать', transcription: '/dɪˈskraɪb/', example: 'Can you describe the problem?', exampleTranslation: 'Можешь описать проблему?', level: 'A1', category: 'verbs' },
  // A2
  { id: 'w006', word: 'efficient', translation: 'эффективный', transcription: '/ɪˈfɪʃənt/', example: 'This is an efficient solution.', exampleTranslation: 'Это эффективное решение.', level: 'A2', category: 'adjectives' },
  { id: 'w007', word: 'outcome', translation: 'результат', transcription: '/ˈaʊtkʌm/', example: 'The outcome was positive.', exampleTranslation: 'Результат был положительным.', level: 'A2', category: 'nouns' },
  { id: 'w008', word: 'implement', translation: 'реализовывать', transcription: '/ˈɪmplɪment/', example: 'Let\'s implement the feature.', exampleTranslation: 'Давайте реализуем эту функцию.', level: 'A2', category: 'verbs' },
  { id: 'w009', word: 'challenge', translation: 'вызов / сложная задача', transcription: '/ˈtʃælɪndʒ/', example: 'Every bug is a challenge.', exampleTranslation: 'Каждый баг — это вызов.', level: 'A2', category: 'nouns' },
  { id: 'w010', word: 'approach', translation: 'подход', transcription: '/əˈprəʊtʃ/', example: 'Try a different approach.', exampleTranslation: 'Попробуй другой подход.', level: 'A2', category: 'nouns' },
  // B1
  { id: 'w011', word: 'ambiguous', translation: 'неоднозначный', transcription: '/æmˈbɪɡjuəs/', example: 'The requirements were ambiguous.', exampleTranslation: 'Требования были неоднозначными.', level: 'B1', category: 'adjectives' },
  { id: 'w012', word: 'collaborate', translation: 'сотрудничать', transcription: '/kəˈlæbəreɪt/', example: 'We collaborate on open source.', exampleTranslation: 'Мы сотрудничаем в open source.', level: 'B1', category: 'verbs' },
  { id: 'w013', word: 'substantial', translation: 'существенный', transcription: '/səbˈstænʃəl/', example: 'There was a substantial improvement.', exampleTranslation: 'Было существенное улучшение.', level: 'B1', category: 'adjectives' },
  { id: 'w014', word: 'iterate', translation: 'итерировать', transcription: '/ˈɪtəreɪt/', example: 'We iterate over the array.', exampleTranslation: 'Мы итерируем по массиву.', level: 'B1', category: 'verbs' },
  { id: 'w015', word: 'constraint', translation: 'ограничение', transcription: '/kənˈstreɪnt/', example: 'Memory is a constraint here.', exampleTranslation: 'Память — это ограничение здесь.', level: 'B1', category: 'nouns' },
  // B2
  { id: 'w016', word: 'paradigm', translation: 'парадигма', transcription: '/ˈpærədaɪm/', example: 'Functional is a programming paradigm.', exampleTranslation: 'Функциональное — это парадигма программирования.', level: 'B2', category: 'nouns' },
  { id: 'w017', word: 'concurrency', translation: 'параллелизм', transcription: '/kənˈkʌrənsi/', example: 'Concurrency is hard to debug.', exampleTranslation: 'Параллелизм сложно отлаживать.', level: 'B2', category: 'nouns' },
  { id: 'w018', word: 'abstraction', translation: 'абстракция', transcription: '/æbˈstrækʃən/', example: 'Good code uses abstraction.', exampleTranslation: 'Хороший код использует абстракцию.', level: 'B2', category: 'nouns' },
  { id: 'w019', word: 'resilient', translation: 'устойчивый', transcription: '/rɪˈzɪliənt/', example: 'Build resilient systems.', exampleTranslation: 'Строй устойчивые системы.', level: 'B2', category: 'adjectives' },
  { id: 'w020', word: 'leverage', translation: 'использовать с выгодой', transcription: '/ˈlevərɪdʒ/', example: 'We can leverage this library.', exampleTranslation: 'Мы можем использовать эту библиотеку.', level: 'B2', category: 'verbs' },
]