import type { registerTypeForm } from "@/lib/schema";

export const CAR_BRANDS = [
  { id: 1, make: "Chevrolet" },
  { id: 2, make: "JAC" },
  { id: 3, make: "Jetour" },
  { id: 4, make: "Kia" },
];

export const formLabels = {
  username: "Имя пользователя",
  phone: "Номер телефона",
  carBrand: "Марка автомобиля",
  testDriveTime: "Дата тест-драйва",
};

export const InitDriveList: registerTypeForm[] = [
  {
    id: 1,
    username: "John Doe",
    phone: "1234567890",
    carBrand: ["Kia"],
    testDriveTime: "24.01.25",
  },
];
