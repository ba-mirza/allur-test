type CarBrand = "Chevrolet" | "JAC" | "Jetour" | "Kia";

type Column = {
  field: string;
  header: string;
}[];

type UseSessionStorageReturn<T> = {
  users: T[];
  add: (item: T) => void;
  remove: (id: string) => void;
};
