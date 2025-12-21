import type { ReactNode, Key } from "react";

type ItemListProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  getKey?: (item: T) => Key;
  className?: string;
};

export function ItemList<T>({
  items,
  renderItem,
  getKey,
  className,
}: ItemListProps<T>) {
  return (
    <div className={className}>
      {items.map((item, index) => {
        const key = getKey ? getKey(item) : index;
        return <div key={key}>{renderItem(item)}</div>;
      })}
    </div>
  );
}
