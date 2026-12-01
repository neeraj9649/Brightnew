import { ComponentType } from "react";

export interface AppRoute {
  path?: string;
  index?: boolean;
  element: ComponentType;
  children?: AppRoute[];
}
