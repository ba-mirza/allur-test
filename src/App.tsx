import CustomTable from "./components/custom-table";
import RegisterForm from "./components/register-form";

function App() {
  return (
    <section className="container">
      <div className="mt-4">
        <h1 className="md:text-sm text-center font-semibold">
          Кабинет менеджера
        </h1>
        <div className="w-1/3 mt-2">
          <h2 className="title">Форма регистрации</h2>
          <RegisterForm />
        </div>
        <h2 className="mt-3 title">Список клиентов</h2>
        <div className="mt-4 p-3 border border-dashed border-gray-400 rounded-lg">
          <CustomTable />
        </div>
      </div>
    </section>
  );
}

export default App;
