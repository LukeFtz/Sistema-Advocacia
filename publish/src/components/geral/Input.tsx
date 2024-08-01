import {
  checkboxType,
  inputClientType,
  inputServerType,
  inputType,
} from "@/utilities/types";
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

export const Checkbox = ({ setValue, value }: checkboxType) => {
  const changeValue = () => {
    setValue(!value);
  };
  return (
    <div
      onClick={changeValue}
      className="w-6 h-6 hover:cursor-pointer flex items-center justify-center rounded-full border border-custom-orange"
    >
      <div
        className={
          value
            ? "w-4 h-4 rounded-full bg-custom-orange transition-colors"
            : "w-4 h-4 rounded-full transition-colors"
        }
      />
    </div>
  );
};

export const InputClient = ({ name, handleChange, value }: inputClientType) => {
  return (
    <div className="w-full">
      <input
        type="text"
        name={name}
        className="w-full py-2 rounded-xl border border-custom-orange px-3"
        placeholder={name}
        value={value}
        onChange={handleChange}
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

export const InputPasswordClient = ({
  name,
  handleChange,
  value,
}: inputClientType) => {
  return (
    <div className="w-full">
      <input
        type="password"
        name={name}
        className="w-full py-2 rounded-xl border border-custom-orange px-3"
        placeholder={name}
        value={value}
        onChange={handleChange}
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
