import { useAppData } from "./features/app/useAppData";
import Filter from "./features/filters/Filter";
import CardList from "./features/cards/CardList";
import Sidebar from "./features/shared/Sidebar";
import Search from "./features/filters/Search";

function App() {
  const { data, loading, error, filters } = useAppData();

  return (
    <div>
      <Sidebar>
        <Search data={data} />
        <Filter data={data} />
      </Sidebar>

      <CardList data={data} loading={loading} error={error} filters={filters} />
    </div>
  );
}

export default App;
