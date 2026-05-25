import { Observer } from './Subject';

export class ConsoleObserver implements Observer {
  private id: string;

  constructor(id: string) {
    this.id = id;
  }

  update(msg: string) {
    return `Observer ${this.id} received: ${msg}`;
  }
}
