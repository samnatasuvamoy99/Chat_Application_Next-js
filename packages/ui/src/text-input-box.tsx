
interface proType {
  placeholder: string;
  size: "big" | "small",
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}

export function TextInput({
  placeholder,
  size,
  onChange
}: proType) {
  return <input
    placeholder={placeholder} style={{
      padding: size === "big" ? 20 : 10,
      margin: size == "big" ? 20 : 10,
      borderColor: "black",
    }}
    onChange={onChange}>
  </input>
}