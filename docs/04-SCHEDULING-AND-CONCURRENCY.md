# Scheduling and Concurrency

## Urgent versus non-urgent work

Urgent updates directly reflect user input: typing, pressing, dragging, focus. Non-urgent updates include large result lists, analytics panels, and route content that may render slightly later.

## useTransition

Wrap the state update that triggers expensive non-urgent rendering. React can interrupt and restart that work while preserving urgent responsiveness. The computation still exists; transitions alter priority, not complexity.

## useDeferredValue

Keep the source value immediate and pass a deferred copy to a slow subtree. The slow subtree may display stale results while React catches up.

## Chunking long work

For non-React CPU loops, split work into bounded chunks and yield so the browser can paint and respond. Choose among timers, `scheduler.yield()` where available, message channels, idle callbacks, or Workers based on urgency and compatibility.

## Activity

React 19.2 `Activity` can hide a subtree while preserving state. Hidden effects are cleaned up, and React can deprioritize hidden updates. It is useful for tabs and pre-rendering, but retained state and DOM still consume memory.

## Suspense boundaries

Suspense coordinates fallback presentation for lazy code and framework-supported async resources. Place boundaries around independently useful regions; one giant boundary can hide too much, while excessive tiny boundaries can cause visual noise.
