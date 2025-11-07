import type { RegisterTypeForm } from "@/lib/schema";
import { useCallback, useState } from "react";

export const useSessionStorage = <T extends RegisterTypeForm>(
  key: string,
): UseSessionStorageReturn<T> => {
  const getAllCustomers = useCallback((): T[] => {
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(
        `Произошла ошибка при получении значений из sessionStorage: ${error}`,
      );
      return [];
    }
  }, [key]);

  const [users, setUsers] = useState<T[]>(getAllCustomers);

  const add = useCallback(
    (item: T) => {
      try {
        const items = getAllCustomers();
        const updatedItems = [item, ...items];
        setUsers(updatedItems);
        sessionStorage.setItem(key, JSON.stringify(updatedItems));
      } catch (error) {
        console.error(
          `Произошла ошибка при добавлении значения в sessionStorage: ${error}`,
        );
      }
    },
    [key, getAllCustomers],
  );

  const remove = useCallback(
    (username: string) => {
      try {
        const items = getAllCustomers();
        const filteredItems = items.filter(
          (item) => item.username !== username,
        );
        setUsers(filteredItems);
        sessionStorage.setItem(key, JSON.stringify(filteredItems));
      } catch (error) {
        console.error(
          `Произошла ошибка при удалении значения из sessionStorage: ${error}`,
        );
      }
    },
    [key, getAllCustomers],
  );

  return {
    users,
    add,
    remove,
  };
};
