import { Notification } from './Notification';

export class EmailNotification implements Notification {
  send(recipient: string, message: string) {
    return `Email sent to ${recipient}: ${message}`;
  }
}
