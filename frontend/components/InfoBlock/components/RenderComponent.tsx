import React from "react";
import { Input } from "../../common/Input/Input";

import { useRenderComponents } from "../hooks/useRenderComponents";
import { IRresponseInfo } from "../InfoBlock.types";

export function RenderComponent({ type, value }: IRresponseInfo) {
  const { Component, componentValue } = useRenderComponents(type, value);
  return <Component {...componentValue} />;
}
