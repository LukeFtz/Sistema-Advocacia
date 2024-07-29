import { inputServerType, inputType } from "@/utilities/types";
import { ChangeEvent } from "react";

export const Input = ({ setValue, value, lenght, name }: inputType) => {
  const onValueChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (lenght >= e.currentTarget.value.length) {
      setValue(e.currentTarget.value);
    }
  };
  return (
    <div className="w-full">
      <input
        type="text"
        name={name}
        className="w-full py-2 rounded-xl border border-custom-orange px-3"
        value={value}
        placeholder="..."
        onChange={(e) => onValueChange(e)}
      />
    </div>
  );
};

export const InputServer = ({ name }: inputServerType) => {
  return (
    <div className="w-full">
      <input
        type="text"
        name={name}
        className="w-full py-2 rounded-xl border border-custom-orange px-3"
        placeholder={name}
      />
    </div>
  );
};

export const InputPasswordServer = ({ name }: inputServerType) => {
  return (
    <div className="w-full">
      <input
        type="password"
        name={name}
        className="w-full py-2 rounded-xl border border-custom-orange px-3"
        placeholder={name}
      />
    </div>
  );
};
