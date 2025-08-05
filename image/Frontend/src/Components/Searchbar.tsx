import { Input } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

function Searchbar({
  search,
  setSearch,
  onSearch,
}: {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  onSearch: (search: string) => void;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(search);
  };

  return (
    <div className="flex items-center h-[100px] w-full mt-2 justify-center">
      <div className="w-[30%]">
        <form onSubmit={handleSubmit}>
          <Input
            size="xl"
            className="[&_input]:w-full [&_input[type='text']]:bg-mineShaft-100 [&_input]:p-3 [&_input]:rounded-2xl"
            placeholder="Search..."
            value={search}
            onChange={handleChange}
            rightSection={<IconSearch />}
          />
        </form>
      </div>
    </div>
  );
}

export default Searchbar;
