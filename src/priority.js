export const priorityLabels = ['덜중요', '중요', '긴급'];

export function getPriority(todo) {
  return Number.isInteger(todo.priority) && priorityLabels[todo.priority]
    ? todo.priority
    : 0;
}
