import { TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";
import { Dropdown, DropdownItem } from "flowbite-react";

export default function FilterComp({updateSearchValue, sortProduct}) {
    return(
        <div className="flex mx-10">
        <div className="w-4xl">
          <TextInput
            id="email4"
            type="email"
            icon={IoIosSearch}
            placeholder="Cari berdasarkan nama produk ..."
            onKeyUp={(e) => updateSearchValue(e.target.value)}
          />
        </div>
        <Dropdown
          label="Urutkan Data"
          color="alternative"
          className="ms-3 w-sm"
          dismissOnClick={false}
        >
          <DropdownItem onClick={() => sortProduct("harga termurah")}>Harga Termurah</DropdownItem>
          <DropdownItem onClick={() => sortProduct("harga termahal")}>Harga Termahal</DropdownItem>
          <DropdownItem onClick={() => sortProduct("alfabet a-z")}>Alfabet A-Z</DropdownItem>
          <DropdownItem onClick={() => sortProduct("alfabet z-a")}>Alfabaet Z-A</DropdownItem>
        </Dropdown>
      </div>
    );
}