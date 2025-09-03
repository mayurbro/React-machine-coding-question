import MenuItem from "./MenuItem";

export default function MenuList({ list = [] }) {
  return (
    <ul style={{ margin: "0" }}>
      {list && list.length
        ? list.map((listItem, index) => (
            <MenuItem menuItem={listItem} key={index} />
          ))
        : null}
    </ul>
  );
}
