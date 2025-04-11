import { Text } from "./Input";

function Searchbar({placeholder="placeholder", className}){
  
  return (
    <Text
      type="search"
      placeholder={placeholder}
      className={`${className} navbar-search`}
      id="searchbar"
    />
  );
}

export default Searchbar