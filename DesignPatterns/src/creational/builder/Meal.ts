export class Meal {
  items: string[] = [];

  add(item: string) {
    this.items.push(item);
  }

  describe() {
    return `Meal with: ${this.items.join(', ')}`;
  }
}
