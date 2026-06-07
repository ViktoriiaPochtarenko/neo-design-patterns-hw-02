import { INotifiable } from "../core/interfaces";

export class User implements INotifiable {
  constructor(
    public readonly email: string,
    public readonly phone: string,
    public readonly deviceToken: string
  ) {}
}
