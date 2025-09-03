import MenuList from "./MenuList";
import "./Sstyle.css";
export default function TreeView({ menus = [] }) {
  return (
    <div className="menu-list-container">
      <MenuList list={menus} />
    </div>
  );
}
