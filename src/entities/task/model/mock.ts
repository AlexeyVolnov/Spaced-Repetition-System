import {IoMdArrowDropright} from 'react-icons/io';
import {ICategoryTasks} from './types';

export const MOCK_tasksCategories: ICategoryTasks[] = [
  {
    id: "all-tasks",
    countTasks: 15,
    icon: '📁',
    name: "Все задачи",
    description: "Все активные задачи",
    createdDate: new Date("2024-01-01"),
    completed: false,
    tasks: [
      {
        id: "task-1",
        icon: null,
        name: "Купить продукты",
        description: "Молоко, хлеб, яйца, сыр",
        tags: ["покупки", "дом"],
        createdDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-20"),
        completed: false
      },
      {
        id: "task-2",
        icon: null,
        name: "Записаться к врачу",
        description: "Терапевт на следующей неделе",
        tags: ["здоровье"],
        createdDate: new Date("2024-01-16"),
        endDate: null,
        completed: false
      },
      {
        id: "task-3",
        icon: null,
        name: "Позвонить родителям",
        description: "",
        tags: ["семья"],
        createdDate: new Date("2024-01-17"),
        endDate: new Date("2024-01-18"),
        completed: true
      }
    ]
  },
  {
    id: "learning",
    countTasks: 8,
    icon: '🧠',
    name: "Обучение",
    description: "Курсы и саморазвитие",
    createdDate: new Date("2024-01-01"),
    completed: false,
    tasks: [
      {
        id: "task-4",
        icon: null,
        name: "TypeScript",
        description: "Закончить главу 5",
        tags: ["программирование", "курс"],
        createdDate: new Date("2024-01-10"),
        endDate: new Date("2024-01-25"),
        completed: false
      },
      {
        id: "task-5",
        icon: null,
        name: "Английский",
        description: "Duolingo, урок 42",
        tags: ["языки"],
        createdDate: new Date("2024-01-11"),
        endDate: null,
        completed: false
      },
      {
        id: "task-6",
        icon: null,
        name: "Книга по архитектуре",
        description: "Clean Architecture, 50 страниц",
        tags: ["чтение"],
        createdDate: new Date("2024-01-12"),
        endDate: new Date("2024-01-30"),
        completed: false
      },
      {
        id: "task-7",
        icon: null,
        name: "Видео лекция",
        description: "Алгоритмы и структуры данных",
        tags: ["программирование"],
        createdDate: new Date("2024-01-13"),
        endDate: new Date("2024-01-19"),
        completed: true
      }
    ]
  },
  {
    id: "work",
    countTasks: 4,
    icon: '💼',
    name: "Работа",
    description: "Рабочие задачи",
    createdDate: new Date("2024-01-01"),
    completed: false,
    tasks: [
      {
        id: "task-8",
        icon: null,
        name: "Созвониться с клиентом",
        description: "Обсудить новый проект",
        tags: ["встреча", "клиент"],
        createdDate: new Date("2024-01-18"),
        endDate: new Date("2024-01-19"),
        completed: false
      },
      {
        id: "task-9",
        icon: null,
        name: "Доделать отчет",
        description: "Квартальный отчет по продажам",
        tags: ["отчет"],
        createdDate: new Date("2024-01-14"),
        endDate: new Date("2024-01-22"),
        completed: false
      },
      {
        id: "task-10",
        icon: null,
        name: "Обновить документацию",
        description: "API методы v2",
        tags: ["документация"],
        createdDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-21"),
        completed: false
      }
    ]
  },
  {
    id: "life",
    countTasks: 3,
    icon: '🏠',
    name: "Жизнь",
    description: "Личные дела",
    createdDate: new Date("2024-01-01"),
    completed: false,
    tasks: [
      {
        id: "task-11",
        icon: null,
        name: "Уборка",
        description: "Пропылесосить, помыть полы",
        tags: ["дом"],
        createdDate: new Date("2024-01-19"),
        endDate: new Date("2024-01-20"),
        completed: false
      },
      {
        id: "task-12",
        icon: null,
        name: "Спортзал",
        description: "Тренировка ног",
        tags: ["спорт"],
        createdDate: new Date("2024-01-16"),
        endDate: new Date("2024-01-19"),
        completed: false
      },
      {
        id: "task-13",
        icon: null,
        name: "Забрать посылку",
        description: "Почта, трек: 12345",
        tags: ["покупки"],
        createdDate: new Date("2024-01-17"),
        endDate: new Date("2024-01-20"),
        completed: true
      }
    ]
  },
  {
    id: "important",
    countTasks: 5,
    icon: '📌',
    name: "Важное",
    description: "Срочные и важные задачи",
    createdDate: new Date("2024-01-01"),
    completed: false,
    tasks: [
      {
        id: "task-14",
        icon: null,
        name: "Подать декларацию",
        description: "Налоговая, срок до пятницы",
        tags: ["финансы", "срочно"],
        createdDate: new Date("2024-01-10"),
        endDate: new Date("2024-01-26"),
        completed: false
      },
      {
        id: "task-15",
        icon: null,
        name: "Договор аренды",
        description: "Продлить на следующий месяц",
        tags: ["документы"],
        createdDate: new Date("2024-01-12"),
        endDate: new Date("2024-01-25"),
        completed: false
      },
      {
        id: "task-16",
        icon: null,
        name: "Зарплата сотрудникам",
        description: "Перевести до 25 числа",
        tags: ["финансы"],
        createdDate: new Date("2024-01-15"),
        endDate: new Date("2024-01-25"),
        completed: false
      },
      {
        id: "task-17",
        icon: null,
        name: "Резервное копирование",
        description: "Сделать бэкап сервера",
        tags: ["техника"],
        createdDate: new Date("2024-01-16"),
        endDate: new Date("2024-01-23"),
        completed: true
      }
    ]
  }
];