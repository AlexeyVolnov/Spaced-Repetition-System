import {FC, SVGProps} from 'react';

export interface ICategoryTasks{
  id: string;
  countTasks: number;
  icon: FC<SVGProps<SVGSVGElement>> | string;
  tasks: ITask[];
  name: string;
  description: string;
  createdDate: Date;
  completed: boolean;
}

export interface ITask{
  id: string;
  icon: FC<SVGProps<SVGSVGElement>> | null;
  name: string;
  description: string;
  tags: string[];
  createdDate: Date;
  endDate: Date | null;
  completed: boolean;
}