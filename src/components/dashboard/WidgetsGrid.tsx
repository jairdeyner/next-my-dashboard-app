"use client";

import { IoCafeOutline } from "react-icons/io5";
import { SimpleWidget } from "./SimpleWidget";
import { useAppSelector } from "@/store";

export const WidgetsGrid = () => {
  const counter = useAppSelector((state) => state.counter.count);

  return (
    <div className="flex flex-wrap p-2 justify-center">
      <SimpleWidget
        title={counter.toString()}
        label="Contador"
        subtitle="Productos agregados"
        href="/dashboard/counter"
        icon={<IoCafeOutline size={70} className="text-blue-500" />}
      />
    </div>
  );
};
