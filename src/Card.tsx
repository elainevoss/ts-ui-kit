/**
 * Card + List (2018). Card: header, body, footer.
 * List: simple rows with an optional title line.
 */
import * as React from "react";

export interface CardProps {
  title?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function Card({ title, actions, children }: CardProps) {
  return (
    <div className="ui-card">
      {(title || actions) && (
        <div className="ui-card__head">
          {title ? (
            <h3 className="ui-card__title">{title}</h3>
          ) : null}
          {actions ? (
            <div className="ui-card__actions">{actions}</div>
          ) : null}
        </div>
      )}
      <div className="ui-card__body">{children}</div>
    </div>
  );
}

export interface ListRow {
  id: string;
  label: string;
  meta?: string;
}

export function List({ rows, onRowClick }: {
  rows: ListRow[];
  onRowClick?: (id: string) => void;
}) {
  return (
    <div className="ui-list">
      {rows.map((r) => (
        <div
          key={r.id}
          className="ui-list__row"
          onClick={
            onRowClick ? () => onRowClick(r.id) : undefined
          }
        >
          <span className="ui-list__label">{r.label}</span>
          {r.meta ? (
            <span className="ui-list__meta">{r.meta}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
