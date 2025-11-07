import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { RegisterTypeForm } from "@/lib/schema";
import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useSessionStorage } from "@/hook/use-session-storage";
import { formatDate } from "@/lib/utils";

const CustomTable = () => {
  const { users, remove } = useSessionStorage<RegisterTypeForm>("db");
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Имя</TableHead>
          <TableHead className="text-center">Телефон</TableHead>
          <TableHead className="text-center">Бренд</TableHead>
          <TableHead className="text-center">Дата</TableHead>
          <TableHead className="text-right">Действия</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.length === 0 ? (
          <TableRow>
            <TableCell className="text-center">
              <h2 className="title">Нет пользователей</h2>
            </TableCell>
          </TableRow>
        ) : (
          users.map((user: RegisterTypeForm) => (
            <TableRow className="px-4" key={user.id}>
              <TableCell>{user.username}</TableCell>
              <TableCell className="text-center">{user.phone}</TableCell>
              <TableCell className="text-center">{user.carBrand}</TableCell>
              <TableCell className="text-center">
                {formatDate(new Date(user.testDriveTime))}
              </TableCell>
              <TableCell className="flex justify-end">
                <Button
                  onClick={() => remove(user.username)}
                  variant="outline"
                  size="icon"
                >
                  <Trash2 />
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default CustomTable;
