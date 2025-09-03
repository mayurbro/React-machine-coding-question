import UseFetchHook from "./UseFetchHook";

export default function FetchCustomHook() {
  const { data, pending, errorMsg } = UseFetchHook(
    "https://dummyjson.com/products"
  );
  console.log(data);
  if (pending) {
    return <div>Please wait data is loading</div>;
  }
  return (
    <div>
      {data && data.length
        ? data.map((item, index) => <p key={index}>{item.title}</p>)
        : null}
    </div>
  );
}
