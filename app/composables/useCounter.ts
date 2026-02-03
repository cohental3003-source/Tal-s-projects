export function useCounter(initialValue: number = 0) {
  const count = useState<number>('counter', () => initialValue)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = initialValue
  }

  return {
    count: readonly(count),
    increment,
    decrement,
    reset,
  }
}
