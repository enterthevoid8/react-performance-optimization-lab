import { createContext, memo, useContext, useMemo, useState, useSyncExternalStore } from 'react';
import { RenderCounter } from '../../core/RenderCounter.jsx';

const AppContext = createContext(null);
const ThemeContext = createContext('light');
const UserContext = createContext(null);

const store = (() => {
  let state = { count: 0, label: 'Selector store' };
  const listeners = new Set();
  return {
    getSnapshot: () => state,
    subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
    increment: () => { state = { ...state, count: state.count + 1 }; listeners.forEach((listener) => listener()); },
    rename: () => { state = { ...state, label: `${state.label}!` }; listeners.forEach((listener) => listener()); },
  };
})();

function useStoreSelector(selector) {
  return useSyncExternalStore(store.subscribe, () => selector(store.getSnapshot()), () => selector(store.getSnapshot()));
}

function MonolithicTheme() {
  const value = useContext(AppContext);
  return <article className="demo-card"><RenderCounter label="theme consumer" compact /><p>Theme: {value.theme}</p></article>;
}
function MonolithicUser() {
  const value = useContext(AppContext);
  return <article className="demo-card"><RenderCounter label="user consumer" compact /><p>User: {value.user.name}</p></article>;
}
const SplitTheme = memo(function SplitTheme() {
  const theme = useContext(ThemeContext);
  return <article className="demo-card"><RenderCounter label="theme consumer" compact /><p>Theme: {theme}</p></article>;
});
const SplitUser = memo(function SplitUser() {
  const user = useContext(UserContext);
  return <article className="demo-card"><RenderCounter label="user consumer" compact /><p>User: {user.name}</p></article>;
});

function CountSlice() {
  const count = useStoreSelector((state) => state.count);
  return <article className="demo-card"><RenderCounter label="count slice" compact /><p>Count: {count}</p></article>;
}
function LabelSlice() {
  const label = useStoreSelector((state) => state.label);
  return <article className="demo-card"><RenderCounter label="label slice" compact /><p>Label: {label}</p></article>;
}

export default function ContextOptimizationDemo() {
  const [theme, setTheme] = useState('light');
  const [user] = useState({ name: 'Lalit' });
  const monolithicValue = { theme, user };
  const stableUser = useMemo(() => user, [user]);

  return (
    <div className="stack">
      <section className="toolbar panel">
        <button onClick={() => setTheme((value) => (value === 'light' ? 'dark' : 'light'))}>Toggle theme</button>
        <button onClick={store.increment}>Increment store count</button>
        <button onClick={store.rename}>Change store label</button>
      </section>
      <section className="comparison-grid">
        <AppContext value={monolithicValue}>
          <div className="panel bad-example"><h2>Before: monolithic context</h2><MonolithicTheme /><MonolithicUser /></div>
        </AppContext>
        <ThemeContext value={theme}>
          <UserContext value={stableUser}>
            <div className="panel good-example"><h2>After: split by update frequency</h2><SplitTheme /><SplitUser /></div>
          </UserContext>
        </ThemeContext>
      </section>
      <section className="panel">
        <h2>External store with selectors</h2>
        <p>Each consumer subscribes to a primitive slice; unchanged snapshots prevent re-rendering.</p>
        <div className="comparison-grid"><CountSlice /><LabelSlice /></div>
      </section>
    </div>
  );
}
