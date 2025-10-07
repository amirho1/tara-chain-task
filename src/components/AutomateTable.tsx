"use client";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableProps,
  TableRow,
} from "./ui/table";

export interface RenderItemProps<DataType, SortKeys = keyof DataType> {
  item: DataType;
  key: SortKeys;
  index: number;
  sort: SortKeys[];
}

export type RenderItem<DataType, SortKeys = keyof DataType> = (
  param: RenderItemProps<DataType, SortKeys>
) => any;

interface AutomateTableProps<DataType extends Record<string, any>, SortKeys = keyof DataType>
  extends TableProps {
  heads: string[];
  data: DataType[];
  sort: SortKeys[];
  renderItem?: RenderItem<DataType, SortKeys>;
}

export default function AutomateTable<
  DataType extends Record<string, any>,
  SortKeys = keyof DataType
>({ heads, data, sort, renderItem, ...props }: AutomateTableProps<DataType, SortKeys>) {
  const tableHeads = heads.map((name, index) => (
    <TableHead className="text-thead-text" key={index}>
      {name}
    </TableHead>
  ));

  return (
    <Table className="border-spacing-y-2" {...props}>
      <TableHeader>
        <TableRow className="h-[50px]">{tableHeads}</TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((item, index, arr) => {
          return (
            <TableRow key={index}>
              {sort?.map((key, i, sort) => {
                const params = { item, key, index, sort };
                const isFirst = i === 0;
                const isLast = i + 1 === arr.length;

                return (
                  <TableCell key={i}>
                    <div
                      className={cn(
                        "h-[58px] m-auto bg-table-tr-bg flex items-center px-4",
                        isFirst && "rounded-tl-lg rounded-bl-lg",
                        isLast && "rounded-br-lg rounded-tr-xl"
                      )}
                    >
                      {renderItem ? renderItem(params) : item[key as keyof DataType]}
                    </div>
                  </TableCell>
                );
              })}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
