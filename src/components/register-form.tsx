import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel } from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { fieldKeys, registerSchema, type RegisterTypeForm } from "@/lib/schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { CAR_BRANDS, formLabels } from "@/constants";
import { useSessionStorage } from "@/hook/use-session-storage";

import { toast } from "sonner";

const RegisterForm = () => {
  const { add } = useSessionStorage<RegisterTypeForm>("db");

  const form = useForm<RegisterTypeForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      phone: "",
      carBrand: "Chevrolet",
      testDriveTime: "",
    },
  });

  const handleSubmit = (data: RegisterTypeForm) => {
    add(data);
    toast.promise<{ username: string }>(
      () =>
        new Promise((resolve) =>
          setTimeout(() => resolve({ username: data.username }), 2000),
        ),
      {
        loading: "Loading...",
        success: (data) => {
          form.reset();
          window.location.reload();
          return `${data.username} успешно зарегистрирован`;
        },
        error: "Что-то пошло не так",
      },
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        {fieldKeys.map((fieldKey) => {
          switch (fieldKey) {
            case "carBrand":
              return (
                <FormField
                  key={fieldKey}
                  control={form.control}
                  name={fieldKey}
                  render={({ field }) => (
                    <FormItem className="mt-3">
                      <FormLabel>{formLabels[fieldKey]}</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value[0]}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Выберите марку автомобиля" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CAR_BRANDS.map((brand) => (
                            <SelectItem key={brand.id} value={brand.make}>
                              {brand.make}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              );
            case "id":
              return null;
            case "testDriveTime":
              return (
                <FormField
                  key={fieldKey}
                  control={form.control}
                  name={fieldKey}
                  render={({ field }) => (
                    <FormItem className="mt-3">
                      <FormLabel>{formLabels[fieldKey]}</FormLabel>
                      <FormControl>
                        <Input
                          type="datetime-local"
                          placeholder="Выберите время тест-драйва"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              );
            default:
              return (
                <FormField
                  key={fieldKey}
                  control={form.control}
                  name={fieldKey}
                  render={({ field }) => (
                    <FormItem className="mt-3">
                      <FormLabel>{formLabels[fieldKey]}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={
                            field.name === "phone"
                              ? "Введите номер телефона"
                              : ""
                          }
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              );
          }
        })}
        <Button className="w-full mt-3 cursor-pointer" type="submit">
          Зарегистрировать клиента
        </Button>
      </form>
    </Form>
  );
};

export default RegisterForm;
