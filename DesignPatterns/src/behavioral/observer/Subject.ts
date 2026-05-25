export type Observer = { update: (msg: string) => string };

export class Subject {
  private observers: Observer[] = [];

  subscribe(o: Observer) {
    this.observers.push(o);
  }

  unsubscribe(o: Observer) {
    this.observers = this.observers.filter(obs => obs !== o);
  }

  notify(message: string) {
    return this.observers.map(o => o.update(message));
  }
}
