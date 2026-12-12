import React, { createContext, useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

// Drop-in replacement for the abandoned `react-breadcrumbs-dynamic`.
const BreadcrumbsContext = createContext(null);

export const BreadcrumbsProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const add = item =>
    setItems(prev => [...prev.filter(i => i.id !== item.id), item]);
  const remove = id => setItems(prev => prev.filter(i => i.id !== id));
  return (
    <BreadcrumbsContext.Provider value={{ items, add, remove }}>
      {children}
    </BreadcrumbsContext.Provider>
  );
};

export const BreadcrumbsItem = ({ to, children }) => {
  const ctx = useContext(BreadcrumbsContext);
  const title = children;
  useEffect(() => {
    if (!ctx) return undefined;
    const id = `${to}:${title}`;
    ctx.add({ id, to, title });
    return () => ctx.remove(id);
  }, [to, title]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
};

export const Breadcrumbs = ({ separator = <span>/</span> }) => {
  const ctx = useContext(BreadcrumbsContext);
  const items = ctx ? ctx.items : [];
  if (!items.length) return null;
  return (
    <ul>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={item.id}>
            {i > 0 ? <li>{separator}</li> : null}
            <li>
              {last ? (
                <span>{item.title}</span>
              ) : (
                <NavLink to={item.to || "/"}>{item.title}</NavLink>
              )}
            </li>
          </React.Fragment>
        );
      })}
    </ul>
  );
};
