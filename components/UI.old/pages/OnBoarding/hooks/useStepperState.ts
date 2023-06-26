// временное решение, чтобы работала демонстрация

import { useState } from 'react';

interface Value {
  name: string;
  value: string | number | boolean | null | undefined;
  subValues: {
    name: string;
    value: string | number | boolean | null | undefined;
  }[];
}

export function useStepperState(defaultState: Value[] = []) {
  const [state, setState] = useState<Value[]>(defaultState);

  function getValue(
    index: number,
    subValueName?: string,
  ): string | number | boolean | null | undefined {
    if (subValueName) {
      return state[index].subValues.find((item) => item.name === subValueName)
        ?.value;
    }
    return state[index].value;
  }

  function setValue(
    newValue: string | number | boolean | undefined,
    index: number,
    subValueName?: string,
  ): void {
    setState((prevState) => {
      const newData = [...prevState];
      if (!subValueName) {
        newData[index].value = newValue;
        return newData;
      }
      const subIndex = newData[index].subValues.findIndex(
        (item) => item.name === subValueName,
      );
      if (subIndex !== -1) {
        newData[index].subValues[subIndex].value = newValue;
      } else {
        newData[index].subValues.push({
          name: subValueName,
          value: newValue,
        });
      }
      return newData;
    });
  }

  function isFilled(index: number): boolean {
    if (state[index].value === undefined || state[index].value === null) {
      return false;
    }
    if (index === 0) {
      switch (state[index].value) {
        case 'alone':
          return true;
        case 'notAlone':
          return (
            getValue(0, 'spouse') !== null &&
            getValue(0, 'spouse') !== undefined
          );
        case 'withCompany':
          return true;
        case 'anotherCase':
          return Boolean(getValue(0, 'caseDescription'));
        default:
          return false;
      }
    }
    if (index === 1) {
      return true;
    }
    return false;
  }

  return { getValue, setValue, isFilled };
}
