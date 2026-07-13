export const HOOK_DESCRIPTIONS: Record<string, string> = {
  useEffect: 'Side effects, subscriptions, and the lifecycle trap',
  useState: 'State updates, batching, and the object reference pitfall',
  useRef: 'Mutable references and the stale value problem',
  useMemo: 'Premature optimization and dependency array mistakes',
  useCallback: 'When memoization makes things worse',
  useContext: 'Context changes and unnecessary re-renders',
  useReducer: 'Action dispatching and state shape anti-patterns',
  useLayoutEffect: 'When to use it and why useEffect is usually right',
}
